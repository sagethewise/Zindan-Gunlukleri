-- Exact editorial instance links only. No parent/wing inference, no private candidate data.
create or replace function public.everpath_instance_quests(p_slug text)
returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('source','supabase-archive','slug',p_slug,'rows',coalesce(jsonb_agg(jsonb_build_object('id',q.quest_id,'name',q.name,'zone',q.zone,'side',q.faction,'level',q.quest_level,'requiredLevel',q.required_level,'status',q.status,'evidence',i.evidence) order by q.quest_id),'[]'::jsonb))
 from forever.quest_instances i join forever.quests q on q.quest_id=i.quest_id
 where i.instance_slug=p_slug and length(p_slug)<=80 and q.status in ('indexed','detailed') and coalesce(q.detail->>'notImplemented','false')<>'true'
$$;
revoke all on function public.everpath_instance_quests(text) from public,anon,authenticated;
grant execute on function public.everpath_instance_quests(text) to service_role;
