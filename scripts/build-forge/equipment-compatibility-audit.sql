-- Read-only candidate inventory, not authoritative compatibility.
select type as recorded_type,count(*) from public.d4_uniques group by type order by count(*) desc;
select link_type,count(*) as links,count(distinct item_id) as items,count(distinct affix_id) as affixes from build_forge.item_affix_reference_links group by link_type;
select count(*) as candidate_links,count(distinct aspect_id) as aspects,count(distinct item_type_id) as item_types from build_forge.aspect_item_type_candidates;
