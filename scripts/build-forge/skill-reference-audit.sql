-- Read-only inventory. The source counts and relationships are candidates, never verified skill tree edges.
select class_key,count(*) as total,count(nullif(description_en,'')) as english_descriptions,count(nullif(description_tr,'')) as turkish_descriptions from public.d4_skills_tr group by class_key order by class_key;
select * from build_forge.skill_reference_coverage order by class_key;
select relation_kind,count(*) as links,count(distinct active_id) as active_skills,count(distinct numeric_id) as rewards from build_forge.skill_reward_relationships group by relation_kind order by relation_kind;
