-- Applied to Supabase on 2026-12-17. Public guides use d4_homepage_builds.
grant select on public.builds to service_role;
revoke select on public.builds from public, anon, authenticated;
revoke all privileges on public.v_builds from anon, authenticated;
revoke select on public.d4_my_builds from anon, authenticated;
-- Rollback only if public release is explicitly approved.
-- grant select on public.builds to public;
-- revoke select on public.builds from service_role;
-- grant all privileges on public.v_builds to anon, authenticated;
-- grant select on public.d4_my_builds to anon, authenticated;
