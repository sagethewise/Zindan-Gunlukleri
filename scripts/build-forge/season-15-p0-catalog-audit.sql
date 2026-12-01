-- Season 15 P0 catalog coverage. Read only, exact source commit and build.
-- Counts represent reference files, not verified playable items.
with x as (
  select * from build_forge.upstream_reference_index
  where source_key='diablotools'
    and source_commit='75e619f0d90a0951945747f45feef59c076a5db0'
    and game_build='3.2.4.74043'
), links as (
  select * from build_forge.item_affix_reference_links
  where source_key='diablotools'
    and source_commit='75e619f0d90a0951945747f45feef59c076a5db0'
    and game_build='3.2.4.74043'
), coverage as (
  select category,count(*) total,count(numeric_id) identified,
    count(*)-count(numeric_id) metadata_only
  from x where category in ('file:Item','file:ItemType','file:Affix','file:Aspect')
  group by category
), relationships as (
  select count(*) as links,count(distinct item_key) as linked_items,
    count(distinct affix_id) as linked_affixes,
    count(*) filter(where exists(select 1 from x where category='file:Affix' and numeric_id=links.affix_id)) as resolved_links
  from links
)
select jsonb_build_object(
  'build','3.2.4.74043',
  'catalog',coalesce((select jsonb_agg(to_jsonb(coverage) order by category) from coverage),'[]'::jsonb),
  'relationships',(select to_jsonb(relationships) from relationships),
  'aspect_affix_matches',(select count(*) from x a where a.category='file:Aspect' and exists(select 1 from x f where f.category='file:Affix' and f.numeric_id::text=a.facts->>'affix_id')),
  'item_types_with_body_slots',(select count(*) from x where category='file:ItemType' and case when jsonb_typeof(facts->'body_slots')='array' then jsonb_array_length(facts->'body_slots')>0 else false end),
  'may_store',(select may_store from build_forge.sources where source_key='diablotools'),
  'may_publish',(select may_publish from build_forge.sources where source_key='diablotools')
) as audit;
