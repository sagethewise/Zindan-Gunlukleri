-- Restricted, read-only catalogue. This is indexed archive coverage, not a complete NPC census.
create or replace function public.everpath_npc_catalogue_page(p_after bigint default 0,p_limit integer default 30,p_search text default null)
returns jsonb language sql stable security invoker set search_path='' as $$
with indexed as (
 select i.entity_key::bigint id, coalesce(nullif(r->>'name',''),nullif(i.name,'')) name, i.domain role
 from forever.provider_entity_index i join forever.provider_payloads p on p.job_id=i.list_job_id
 cross join lateral (select case when jsonb_typeof(p.payload)='array' then p.payload->i.list_ordinal else p.payload->i.domain->i.list_ordinal end r) a
 where i.domain in ('creatures','vendors') and p.review_status='source-record' and i.entity_key ~ '^[0-9]{1,9}$' and r->>'id'=i.entity_key
), contacts as (
 select (c.contact->>'id')::bigint id,c.contact->>'name' name,'quest' role from forever.quest_contacts c
 join forever.quests q using(quest_id) where c.contact->>'type'='npc' and c.contact->>'id' ~ '^[0-9]{1,9}$' and q.status in ('detailed','indexed')
), combined as (
 select * from indexed union all select * from contacts
), grouped as (
 select id,coalesce(min(name) filter(where role='vendors'),min(name) filter(where role='creatures'),min(name)) name,array_agg(distinct role order by role) roles
 from combined where id>greatest(0,coalesce(p_after,0)) and nullif(name,'') is not null group by id
), page as (
 select * from grouped where nullif(btrim(p_search),'') is null or id::text=btrim(p_search) or strpos(lower(name),lower(left(btrim(p_search),100)))>0
 order by id limit greatest(1,least(coalesce(p_limit,30),100))
)
select jsonb_build_object('source','supabase-archive','rows',coalesce((select jsonb_agg(to_jsonb(page) order by id) from page),'[]'::jsonb),'nextAfter',(select case when count(*)=greatest(1,least(coalesce(p_limit,30),100)) then max(id) end from page))
$$;

create or replace function public.everpath_npc_catalogue_detail(p_id bigint)
returns jsonb language sql stable security invoker set search_path='' as $$
with records as (
 select i.domain,coalesce(d.payload,case when jsonb_typeof(l.payload)='array' then l.payload->i.list_ordinal else l.payload->i.domain->i.list_ordinal end) r,
 d.job_id is not null detailed
 from forever.provider_entity_index i
 left join forever.provider_payloads l on l.job_id=i.list_job_id and l.review_status='source-record'
 left join forever.provider_payloads d on d.job_id=i.detail_job_id and d.review_status='source-record' and d.payload->>'id'=p_id::text
 where i.domain in ('creatures','vendors') and i.entity_key=p_id::text
), exact_records as (select * from records where r->>'id'=p_id::text),
contacts as (
 select q.quest_id,q.name,c.kind,c.contact from forever.quest_contacts c join forever.quests q using(quest_id)
 where c.contact->>'type'='npc' and c.contact->>'id'=p_id::text and q.status in ('detailed','indexed')
), identity as (
 select coalesce((select r->>'name' from exact_records where domain='vendors'),(select r->>'name' from exact_records where domain='creatures'),(select min(contact->>'name') from contacts)) name
), locs as (
 select jsonb_build_object('zone',e->>'zone','x',e->'x','y',e->'y','seenInForever',e->'seenInForever','instance',e->>'instance') location
 from exact_records r cross join lateral jsonb_array_elements(case when jsonb_typeof(r.r->'locations')='array' then r.r->'locations' else '[]'::jsonb end)e
 union select jsonb_build_object('zone',r->>'zone','x',r->'x','y',r->'y','seenInForever',r->'seenInForever','instance',null) from exact_records where domain='vendors'
 union select jsonb_build_object('zone',contact->>'zone','x',contact#>'{coordinates,x}','y',contact#>'{coordinates,y}','seenInForever',contact->'seenInForever','instance',contact->>'instance') from contacts
)
select jsonb_build_object('source','supabase-archive','npc',(select case when name is null then null else jsonb_build_object(
 'id',p_id,'name',name,'title',(select r->>'title' from exact_records order by domain desc limit 1),
 'faction',(select r->>'side' from exact_records where domain='vendors'),
 'minLevel',(select r->'minLevel' from exact_records where domain='creatures'),'maxLevel',(select r->'maxLevel' from exact_records where domain='creatures'),
 'vendor',exists(select 1 from exact_records where domain='vendors'),
 'locations',coalesce((select jsonb_agg(location) from (select distinct location from locs where nullif(location->>'zone','') is not null limit 100)x),'[]'::jsonb),
 'quests',coalesce((select jsonb_agg(to_jsonb(x) order by x.id,x.kind) from (select distinct quest_id id,name,kind from contacts order by quest_id,kind limit 100)x),'[]'::jsonb),
 'drops',coalesce((select jsonb_agg(jsonb_build_object('id',e->'itemId','name',e->>'name','source',e->>'source')) from exact_records r cross join lateral (select value e from jsonb_array_elements(case when jsonb_typeof(r.r->'drops')='array' then r.r->'drops' else '[]'::jsonb end) limit 100) a where domain='creatures' and detailed),'[]'::jsonb)
 ) end from identity))
$$;

create or replace function public.everpath_vendor_inventory(p_id bigint,p_offset integer default 0,p_limit integer default 30)
returns jsonb language sql stable security invoker set search_path='' as $$
with vendor as (
 select d.payload r,d.fetched_at from forever.provider_entity_index i join forever.provider_payloads d on d.job_id=i.detail_job_id
 where i.domain='vendors' and i.entity_key=p_id::text and d.review_status='source-record' and d.payload->>'id'=p_id::text
), stock as (
 select e,ordinality from vendor cross join lateral jsonb_array_elements(case when jsonb_typeof(r->'sells')='array' then r->'sells' else '[]'::jsonb end) with ordinality a(e,ordinality)
), page as (
 select * from stock order by ordinality offset greatest(0,least(coalesce(p_offset,0),10000)) limit greatest(1,least(coalesce(p_limit,30),100))
)
select jsonb_build_object('source','supabase-archive','vendor',(select jsonb_build_object('id',p_id,'name',r->>'name','faction',r->>'side','zone',r->>'zone','checkedAt',fetched_at,'reputationFaction',r#>>'{reputationFaction,name}',
 'inventoryAvailable',jsonb_typeof(r->'sells')='array','total',(select count(*) from stock),'items',coalesce((select jsonb_agg(jsonb_build_object('id',e->'itemId','name',e->>'name','price',e->'price','pricePerItem',e->'pricePerItem','stack',e->'stack','limited',e->'limited','seenInForever',e->'seenInForever','costs',coalesce((select jsonb_agg(jsonb_build_object('id',c->'id','name',c->>'name','amount',c->'amount')) from jsonb_array_elements(case when jsonb_typeof(e->'costs')='array' then e->'costs' else '[]'::jsonb end)c),'[]'::jsonb)) order by ordinality) from page),'[]'::jsonb)) from vendor))
$$;

create or replace function public.everpath_trainer_recipes(p_id bigint)
returns jsonb language sql stable security invoker set search_path='' as $$
with catalog as materialized (
 select * from forever.profession_recipe_catalogue_resolved where identity_status<>'owner_conflict'
), payload_matches as materialized (
 select q.job_id,(r.ordinality-1)::integer ordinal,r.value->>'spellId' recipe_id,r.value->>'name' recipe_name,
 bool_or(t->'seenInForever'='true'::jsonb and coalesce(t->'inferred','false'::jsonb)<>'true'::jsonb) observed
 from forever.provider_sync_queue q join forever.provider_payloads p using(job_id)
 cross join lateral jsonb_array_elements(case when jsonb_typeof(p.payload->'recipes')='array' then p.payload->'recipes' else '[]'::jsonb end) with ordinality r
 cross join lateral jsonb_path_query(r.value,'$.learnedFrom.sources.trainers.*[*]') t
 where q.family='professions/{slug}' and q.state='saved' and p.review_status='source-record' and t->>'npcId'=p_id::text
 group by 1,2,3,4
), provider as (
 select c.profession,c.recipe_id,c.recipe_name,c.learn_at_skill,c.skill_source,c.spell_detail_status,bool_or(m.observed) observed
 from payload_matches m join forever.provider_entity_index i on i.domain='recipes' and i.list_job_id=m.job_id and i.list_ordinal=m.ordinal
 join catalog c on c.entity_key=i.entity_key and c.recipe_id=m.recipe_id and lower(c.recipe_name)=lower(m.recipe_name)
 group by 1,2,3,4,5,6
), exact_evidence as (
 select distinct c.profession,c.recipe_id,c.recipe_name,c.learn_at_skill,c.skill_source,c.spell_detail_status
 from forever.profession_recipe_trainer_skill t join catalog c on c.profession=t.profession and c.recipe_id=t.recipe_id and lower(c.recipe_name)=lower(t.recipe_name)
 cross join lateral jsonb_array_elements(t.trainer_evidence) e where e->>'trainer'=p_id::text
), combined as (
 select *,true evidence from exact_evidence left join lateral (select false observed) a on true
 union all select *,false evidence from provider
), grouped as (
 select profession,recipe_id,recipe_name,learn_at_skill,skill_source,spell_detail_status,bool_or(observed) observed,bool_or(evidence) evidence
 from combined group by 1,2,3,4,5,6
)
select jsonb_build_object('source','supabase-archive','id',p_id,'total',(select count(*) from grouped),'recipes',coalesce((select jsonb_agg(jsonb_build_object('id',recipe_id::bigint,'name',recipe_name,'profession',profession,'skill',learn_at_skill,'skillSource',skill_source,'spellStatus',spell_detail_status,'seenInForever',observed,'trainerEvidence',evidence) order by profession,learn_at_skill nulls last,recipe_name) from (select * from grouped order by profession,learn_at_skill nulls last,recipe_name limit 500)x),'[]'::jsonb))
$$;
revoke all on function public.everpath_npc_catalogue_page(bigint,integer,text),public.everpath_npc_catalogue_detail(bigint),public.everpath_vendor_inventory(bigint,integer,integer),public.everpath_trainer_recipes(bigint) from public,anon,authenticated;
grant execute on function public.everpath_npc_catalogue_page(bigint,integer,text),public.everpath_npc_catalogue_detail(bigint),public.everpath_vendor_inventory(bigint,integer,integer),public.everpath_trainer_recipes(bigint) to service_role;
