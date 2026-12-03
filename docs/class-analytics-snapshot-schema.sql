-- PROPOSAL ONLY. Apply to an isolated preview database after approval/verification.
-- One row per source, scope, window and UTC collection day; arrays contain only validated public aggregates.
create table public.class_analytics_snapshots (
 id bigint generated always as identity primary key,
 source text not null check (source in ('everloot','aotc')),
 scope text not null,
 window_id text not null,
 snapshot_date date not null,
 data_as_of timestamptz not null,
 fetched_at timestamptz not null default now(),
 window_from timestamptz,
 window_to timestamptz,
 sample_size bigint check(sample_size >= 0),
 installs integer check(installs >= 0),
 licence text,
 credit text not null,
 aggregates jsonb not null check(jsonb_typeof(aggregates)='object'),
 unique(source,scope,window_id,snapshot_date),
 check(window_from is null or window_to is null or window_from <= window_to)
);
alter table public.class_analytics_snapshots enable row level security;
revoke all on public.class_analytics_snapshots from anon, authenticated;
grant select,insert,update on public.class_analytics_snapshots to service_role;
-- No browser write access. Server read endpoint must select only validated public fields.
-- Store separate windows; never infer suppressed cells or class-by-level counts from marginals.
