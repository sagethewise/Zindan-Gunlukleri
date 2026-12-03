# Preview archive

The first snapshot was captured from the verified preview endpoint on 3 December 2026 (data as of 09:31:28 UTC). Original data from Everloot contributors, https://everloot.app, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Normalized aggregates only, no character identities. The archive is a rolling weekly all-region sample and does not measure class-specific level-60 completion.

Run `node scripts/collect-everloot.cjs` from an installed checkout to append a daily source snapshot, then commit the changed JSON on the preview branch. One latest snapshot per UTC source day; an older or invalid response cannot overwrite a newer record. No schedule is enabled yet. The UI displays archived data when the API request fails and labels it accordingly. Never call archived data live.

Vercel lists the same environment variable definitions for development, preview and production; Supabase has no development branch. No shared database change, paid branch or scheduler has been enabled. For an isolated database, apply the reviewed proposed SQL only to a verified separate development target. Once release is approved, configure a daily collector and test idempotency and freshness; do not use the public read endpoint to write records. The archive can be backfilled into the future database without loss of source timestamps. At least two distinct days are necessary before computing changes. Do not mix sources, windows or scopes.

## Historical trend preview

The UI uses real daily archive records only, with 7/30/90-day windows ending at the latest archive date, class and metric selectors, observed coverage, and missing-day gaps. No fabricated interpolation. Tests cover duplicate days, missing observations and scope isolation. `docs/everloot-daily-workflow.yml` is an intentionally inactive GitHub Actions template: scheduled workflows execute only from the default branch. Activation requires release approval and verification of GitHub Actions permissions, Vercel preview build behavior and the target branch. Proposed schedule: 06:17 UTC (09:17 Istanbul). No scheduler is active yet.

## Production preparation
Supabase public.class_analytics_snapshots now stores public aggregates only, with game_version/source/scope/window/date as primary key, RLS read-only for anon/authenticated, and private collector. Supabase cron dd-forever-everloot-daily runs 06:17 UTC. Initial direct collector execution succeeded after a transient timeout. The archive endpoint reads Forever-only rows; charts use the database with bundled fallback. GitHub workflow template is not active. No service credentials are required by the public read endpoint.
