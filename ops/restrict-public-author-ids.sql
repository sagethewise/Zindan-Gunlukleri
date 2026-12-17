-- Apply only AFTER deploying explicit projections in games and lists handlers.
begin;
revoke select on public.games, public.tier_lists from anon, authenticated;
grant select(id,created_at,name,"imageUrl") on public.games to anon, authenticated;
grant select(id,created_at,list_name,list_data) on public.tier_lists to anon, authenticated;
notify pgrst,'reload schema';
commit;
-- Rollback: grant select on public.games, public.tier_lists to anon, authenticated;
