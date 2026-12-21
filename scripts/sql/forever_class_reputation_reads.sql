-- Class training source references: Efficient Games CC BY 4.0, imported from the reviewed Everpath dataset.
create table if not exists forever.class_trainer_references (
 npc_id bigint primary key check(npc_id>0),
 contacts jsonb not null check(jsonb_typeof(contacts)='array'),
 lessons jsonb not null check(jsonb_typeof(lessons)='array'),
 source text not null default 'https://github.com/JIVESCORP/eg-link-output-wowf',
 license text not null default 'CC BY 4.0'
);
alter table forever.class_trainer_references enable row level security;
revoke all on forever.class_trainer_references from public,anon,authenticated;
grant select on forever.class_trainer_references to service_role;
create table if not exists forever.class_quest_references (
 class_slug text not null,quest_id bigint not null,source text not null,primary key(class_slug,quest_id)
);
alter table forever.class_quest_references enable row level security;
revoke all on forever.class_quest_references from public,anon,authenticated;
grant select on forever.class_quest_references to service_role;
-- Already curated in Everpath Class Journey; not a claim of spell reward.
insert into forever.class_quest_references(class_slug,quest_id,source)
select 'druid',id,'Everpath Class Journey curated reference' from unnest(array[26,6121,98393,5061,6125,98397,29,272]) id
on conflict do nothing;

create or replace function public.everpath_class_journal(p_class text)
returns jsonb language sql stable security invoker set search_path='' as $$
with members as materialized (
 select * from forever.class_spell_catalogue where class_slug=p_class and p_class in ('druid','hunter','mage','paladin','priest','rogue','shaman','warlock','warrior')
), methods as (
 select spell_id,case when count(distinct learned)=1 then min(learned) end learned,
 case when count(distinct ability_line)=1 then min(ability_line) end tree
 from forever.class_ability_ranks where endpoint='classes/'||p_class and review_status='verified' group by spell_id
), rows as (
 select m.spell_id id,coalesce(m.relation_name,m.catalog_name) name,m.relation_kind kind,m.required_level level,m.detail_status status,
 case when m.relation_kind='ability' then a.learned end learned,case when m.relation_kind='ability' then a.tree end tree
 from members m left join methods a using(spell_id)
), trainers as (
 select t.npc_id id,t.contacts,t.source,t.license,
 (select jsonb_agg(distinct (e->>'id')::bigint order by (e->>'id')::bigint) from jsonb_array_elements(t.lessons)e
 join members m on m.spell_id::text=e->>'id' and m.relation_kind='ability' join methods a on a.spell_id=m.spell_id and a.learned='trainer') as spells
 from forever.class_trainer_references t
), quest_refs as (
 select q.quest_id id,q.name,q.faction,q.required_level level,r.source
 from forever.class_quest_references r join forever.quests q using(quest_id) where r.class_slug=p_class and q.status in ('indexed','detailed')
)
select jsonb_build_object('source','supabase-archive','class',p_class,
 'rows',coalesce((select jsonb_agg(to_jsonb(rows) order by kind,level nulls last,id) from rows),'[]'::jsonb),
 'trainers',coalesce((select jsonb_agg(to_jsonb(trainers) order by id) from trainers where spells is not null),'[]'::jsonb),
 'quests',coalesce((select jsonb_agg(to_jsonb(quest_refs) order by level,id) from quest_refs),'[]'::jsonb))
$$;

create or replace function public.everpath_quest_reputation(p_id bigint)
returns jsonb language sql stable security invoker set search_path='' as $$
select jsonb_build_object('source','supabase-archive','id',p_id,
 'available',exists(select 1 from forever.quest_reputation where quest_id=p_id),
 'requirements',coalesce((select jsonb_agg(jsonb_build_object('id',e->'id','name',e->>'name','standing',e->'standing','source',e->>'source')) from forever.quest_reputation r cross join lateral jsonb_array_elements(case when jsonb_typeof(r.requirements)='array' then r.requirements else '[]'::jsonb end)e where r.quest_id=p_id),'[]'::jsonb),
 'rewards',coalesce((select jsonb_agg(jsonb_build_object('id',e->'id','name',e->>'name','amount',e->'amount','source',e->>'source')) from forever.quest_reputation r cross join lateral jsonb_array_elements(case when jsonb_typeof(r.rewards)='array' then r.rewards else '[]'::jsonb end)e where r.quest_id=p_id),'[]'::jsonb))
$$;

create or replace function public.everpath_reputation_catalogue(p_after bigint default 0,p_limit integer default 30,p_search text default null)
returns jsonb language sql stable security invoker set search_path='' as $$
with req as (
 select (e->>'id')::bigint id,e->>'name' name,r.quest_id from forever.quest_reputation r
 cross join lateral jsonb_array_elements(case when jsonb_typeof(r.requirements)='array' then r.requirements else '[]'::jsonb end)e
 where e->>'id' ~ '^[1-9][0-9]{0,8}$' and nullif(e->>'name','') is not null
), groups as (
 select id,min(name) name,count(distinct quest_id) quests from req group by id
), page as (
 select * from groups where id>greatest(0,coalesce(p_after,0)) and (nullif(btrim(p_search),'') is null or id::text=btrim(p_search) or strpos(lower(name),lower(left(btrim(p_search),100)))>0)
 order by id limit greatest(1,least(coalesce(p_limit,30),100))
)
select jsonb_build_object('source','supabase-archive','rows',coalesce((select jsonb_agg(to_jsonb(page) order by id) from page),'[]'::jsonb),'nextAfter',(select case when count(*)=greatest(1,least(coalesce(p_limit,30),100)) then max(id) end from page))
$$;

create or replace function public.everpath_reputation_detail(p_id bigint)
returns jsonb language sql stable security invoker set search_path='' as $$
with req as (
 select distinct q.quest_id id,q.name,q.zone,q.faction,e->'standing' standing,e->>'name' rep_name
 from forever.quest_reputation r join forever.quests q using(quest_id)
 cross join lateral jsonb_array_elements(case when jsonb_typeof(r.requirements)='array' then r.requirements else '[]'::jsonb end)e
 where e->>'id'=p_id::text and q.status in ('indexed','detailed')
), vendors as (
 select (i.entity_key)::bigint id,d.payload->>'name' name,d.payload->>'zone' zone,d.payload#>>'{reputationFaction,name}' rep_name
 from forever.provider_entity_index i join forever.provider_payloads d on d.job_id=i.detail_job_id
 where i.domain='vendors' and i.entity_key ~ '^[1-9][0-9]{0,8}$' and d.review_status='source-record' and d.payload->>'id'=i.entity_key and d.payload#>>'{reputationFaction,id}'=p_id::text
), identity as (select coalesce((select min(rep_name) from req),(select min(rep_name) from vendors)) name)
select jsonb_build_object('source','supabase-archive','faction',(select case when name is null then null else jsonb_build_object('id',p_id,'name',name,
 'quests',coalesce((select jsonb_agg(to_jsonb(x)-'rep_name' order by id) from (select * from req order by id limit 500)x),'[]'::jsonb),
 'vendors',coalesce((select jsonb_agg(to_jsonb(x)-'rep_name' order by id) from (select * from vendors order by id limit 500)x),'[]'::jsonb)) end from identity))
$$;
revoke all on function public.everpath_class_journal(text),public.everpath_quest_reputation(bigint),public.everpath_reputation_catalogue(bigint,integer,text),public.everpath_reputation_detail(bigint) from public,anon,authenticated;
grant execute on function public.everpath_class_journal(text),public.everpath_quest_reputation(bigint),public.everpath_reputation_catalogue(bigint,integer,text),public.everpath_reputation_detail(bigint) to service_role;
