-- Shared canonical spell and recipe read contracts. Only server role can execute.
create or replace function public.everpath_spell_catalogue_detail(p_id bigint)
returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('source','supabase-archive','spell',(
 select jsonb_build_object('id',c.spell_id,'name',coalesce(c.catalog_name,c.detail->>'name'),'status',c.detail_status,'build',c.detail_build,
 'rank',case when c.detail_status='matched' then c.detail->>'rank' end,
 'school',case when c.detail_status='matched' then c.detail->>'school' end,
 'requiredLevel',case when c.detail_status='matched' then c.detail->'requiredLevel' end,
 'castTimeMs',case when c.detail_status='matched' then c.detail->'castTimeMs' end,
 'cooldownMs',case when c.detail_status='matched' then c.detail->'cooldownMs' end,
 'range',case when c.detail_status='matched' then c.detail->'rangeYards' end,
 'costs',case when c.detail_status='matched' then (select coalesce(jsonb_agg(jsonb_build_object('resource',e->>'resource','amount',e->'amount','percentOfBase',e->'percentOfBase')),'[]'::jsonb) from jsonb_array_elements(case when jsonb_typeof(c.detail->'costs')='array' then c.detail->'costs' else '[]'::jsonb end)e) else '[]'::jsonb end)
 from forever.spell_catalogue c where c.spell_id=p_id),
 'classes',coalesce((select jsonb_agg(jsonb_build_object('class',class_slug,'kind',relation_kind,'requiredLevel',required_level) order by class_slug,relation_kind) from (select distinct class_slug,relation_kind,required_level from forever.class_spell_catalogue where spell_id=p_id)x),'[]'::jsonb),
 'recipes',coalesce((select jsonb_agg(jsonb_build_object('profession',profession,'id',recipe_id::bigint,'name',recipe_name,'skill',learn_at_skill,'skillSource',skill_source) order by profession) from forever.profession_recipe_catalogue_resolved where recipe_id=p_id::text and identity_status<>'owner_conflict' and spell_detail_status='matched'),'[]'::jsonb),
 'attribution','Data from ForeverDB.net; Everpath addon observations')
$$;
create or replace function public.everpath_recipe_finder(p_profession text default null,p_query text default null,p_faction text default null,p_source text default null,p_offset integer default 0,p_limit integer default 20)
returns jsonb language sql stable security invoker set search_path='' as $$
with base as materialized (
 select c.* from forever.profession_recipe_catalogue_resolved c where c.identity_status<>'owner_conflict' and (nullif(p_profession,'') is null or c.profession=p_profession)
), payload_rows as materialized (
 select j.job_id,(r.ordinality-1)::integer as ordinal,r.value as recipe,p.fetched_at
 from forever.provider_sync_queue j join forever.provider_payloads p using(job_id)
 cross join lateral jsonb_array_elements(case when jsonb_typeof(p.payload->'recipes')='array' then p.payload->'recipes' else '[]'::jsonb end) with ordinality r
 where j.family='professions/{slug}' and j.state='saved' and p.review_status='source-record' and (nullif(p_profession,'') is null or j.path='professions/'||p_profession)
), catalog as materialized (
 select c.*,r.recipe,r.fetched_at from base c left join forever.provider_entity_index i on i.domain='recipes' and i.entity_key=c.entity_key
 left join payload_rows r on r.job_id=i.list_job_id and r.ordinal=i.list_ordinal and r.recipe->>'spellId'=c.recipe_id and lower(r.recipe->>'name')=lower(c.recipe_name)
), vendors as materialized (
 select c.entity_key, coalesce(jsonb_agg(distinct jsonb_build_object(
 'npc',v->>'name','npcId',v->'npcId','zone',v->>'zone','x',v->'x','y',v->'y','faction',v->>'faction',
 'price',case when jsonb_typeof(v->'price')='number' then v->'price' end,
 'currency',case when exists(select 1 from jsonb_array_elements(case when jsonb_typeof(v->'costs')='array' then v->'costs' else '[]'::jsonb end) e where lower(e->>'name') like '%merchant%favor%') then 'favor' when jsonb_array_length(case when jsonb_typeof(v->'costs')='array' then v->'costs' else '[]'::jsonb end)>0 then 'other' when jsonb_typeof(v->'price')='number' then 'copper' else 'unknown' end,
 'costs',coalesce((select jsonb_agg(jsonb_build_object('name',e->>'name','amount',e->'amount','id',e->'id')) from jsonb_array_elements(case when jsonb_typeof(v->'costs')='array' then v->'costs' else '[]'::jsonb end)e),'[]'::jsonb),
 'rep',v#>>'{reputationFaction,name}','seenInForever',v->'seenInForever'='true'::jsonb,'checkedAt',c.fetched_at,
 'source','https://foreverdb.net/spell/'||c.recipe_id)) filter(where v->>'name' is not null),'[]'::jsonb) sources
 from catalog c left join lateral jsonb_path_query(c.recipe,'$.learnedFrom.sources.vendors.*[*]') v on true group by c.entity_key
), entries as materialized (
 select c.*,v.sources from catalog c join vendors v using(entity_key)
), filtered as materialized (
 select e.* from entries e where
 (nullif(trim(p_query),'') is null or e.recipe_id=trim(p_query) or position(lower(trim(left(p_query,100))) in lower(e.recipe_name))>0 or exists(select 1 from jsonb_array_elements(case when jsonb_typeof(e.reagents)='array' then e.reagents else '[]'::jsonb end) a where position(lower(trim(left(p_query,100))) in lower(a->>'name'))>0) or exists(select 1 from jsonb_array_elements(e.sources) a where position(lower(trim(left(p_query,100))) in lower(concat_ws(' ',a->>'npc',a->>'zone')))>0))
 and (nullif(p_faction,'') is null or exists(select 1 from jsonb_array_elements(e.sources) a where a->>'faction'=p_faction or (p_faction in ('Alliance','Horde') and a->>'faction' in ('Both','Neutral'))))
 and (nullif(p_source,'') is null or (p_source='known' and jsonb_array_length(e.sources)>0) or (p_source='unknown' and jsonb_array_length(e.sources)=0) or exists(select 1 from jsonb_array_elements(e.sources) a where a->>'currency'=p_source))
), page as (
 select * from filtered order by recipe_name,profession,recipe_id::bigint offset greatest(0,least(coalesce(p_offset,0),10000)) limit greatest(1,least(coalesce(p_limit,20),100))
)
select jsonb_build_object('source','supabase-archive','catalogCount',(select count(*) from entries),'sourceCount',(select count(*) from entries where jsonb_array_length(sources)>0),'total',(select count(*) from filtered),'recipes',coalesce((select jsonb_agg(jsonb_build_object('id',recipe_id::bigint,'name',recipe_name,'profession',profession,'skill',learn_at_skill,'skillSource',skill_source,'thresholds',skill_thresholds,'spellStatus',spell_detail_status,'makes',makes,'reagents',reagents,'sources',sources) order by recipe_name,profession,recipe_id::bigint) from page),'[]'::jsonb))
$$;
revoke all on function public.everpath_spell_catalogue_detail(bigint),public.everpath_recipe_finder(text,text,text,text,integer,integer) from public,anon,authenticated;
grant execute on function public.everpath_spell_catalogue_detail(bigint),public.everpath_recipe_finder(text,text,text,text,integer,integer) to service_role;
