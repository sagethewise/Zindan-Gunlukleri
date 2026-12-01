-- Internal read-only audit. Exact version and build only; no promotion or mutation.
with matches as (
 select candidate_id,'skill' family,source_commit,game_build,upstream_key from build_forge.skill_identity_candidates
 union all select candidate_id,'aspect',source_commit,game_build,aspect_id::text from build_forge.aspect_identity_candidates
 union all select candidate_id,'item',source_commit,game_build,upstream_key from build_forge.item_identity_candidates
), dedup as (
 select distinct candidate_id,family,source_commit,game_build,upstream_key from matches where upstream_key is not null
), tally as (
 select q.id,count(d.upstream_key) as match_count from build_forge.reconciliation_queue q
 join build_forge.game_versions g on g.id=q.target_version_id
 left join dedup d on d.candidate_id=q.id and d.game_build='3.2.4.74043' and g.season=15 and g.patch='3.2.4' and g.channel='live'
 group by q.id
)
select g.season,g.patch,g.channel,q.kind,count(*) as candidates,
 count(*) filter(where t.match_count=0) as unmatched,
 count(*) filter(where t.match_count=1) as single_reference,
 count(*) filter(where t.match_count>1) as ambiguous
from build_forge.reconciliation_queue q join build_forge.game_versions g on g.id=q.target_version_id
join tally t on t.id=q.id group by 1,2,3,4 order by 1,4;
-- Conflicting historical Boots labels by source observation.
with links as (
 select distinct q.id,i.source_commit,i.game_build,i.upstream_key
 from build_forge.reconciliation_queue q join build_forge.game_versions g on g.id=q.target_version_id
 join build_forge.item_identity_candidates i on i.candidate_id=q.id
 where q.kind='unique' and g.season=15 and g.patch='3.2.4' and g.channel='live' and i.game_build='3.2.4.74043'
), single_links as (
 select id from links group by id having count(*)=1
), compared as (
 select distinct q.id,old.type as recorded_type,u.facts->>'item_type' as reference_type
 from single_links s join links l on l.id=s.id join build_forge.reconciliation_queue q on q.id=s.id
 cross join lateral jsonb_array_elements(q.legacy_refs) r
 join public.d4_uniques old on old.id::text=r->>'id' and r->>'table'='d4_uniques'
 join build_forge.upstream_reference_index u on u.upstream_key=l.upstream_key and u.source_commit=l.source_commit and u.game_build=l.game_build and u.category='file:Item'
)
select reference_type,count(*) as candidates from compared where lower(recorded_type)='boots' group by 1 order by 2 desc,1;
-- Row-level review queue: preserve stable queue and source keys, never overwrite existing rows.
with links as (
 select distinct q.id,i.source_commit,i.game_build,i.upstream_key
 from build_forge.reconciliation_queue q join build_forge.game_versions g on g.id=q.target_version_id
 join build_forge.item_identity_candidates i on i.candidate_id=q.id
 where q.kind='unique' and g.season=15 and g.patch='3.2.4' and g.channel='live' and i.game_build='3.2.4.74043'
), single_links as (
 select id from links group by id having count(*)=1
), compared as (
 select distinct q.id,old.type as recorded_type,u.facts->>'item_type' as reference_type
 from single_links s join links l on l.id=s.id join build_forge.reconciliation_queue q on q.id=s.id
 cross join lateral jsonb_array_elements(q.legacy_refs) r
 join public.d4_uniques old on old.id::text=r->>'id' and r->>'table'='d4_uniques'
 join build_forge.upstream_reference_index u on u.upstream_key=l.upstream_key and u.source_commit=l.source_commit and u.game_build=l.game_build and u.category='file:Item'
)
select id,recorded_type,reference_type from compared where lower(recorded_type)='boots' and reference_type is not null and lower(reference_type)<>'boots' order by id;
