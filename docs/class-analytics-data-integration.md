# WoW Forever Class Analytics — data integration, phase 1

## Source contract

The current dashboard uses the December 2, 2026 AOTC historical snapshot. Never relabel it live or combine it with other census populations.

Everloot documents a public GET at https://everloot.app/api/tools/population and structuredContent with connected, dataAsOf and a page when a corpus was read. See https://everloot.app/docs/mcp and https://everloot.app/docs/api . The first step is confirming the actual response structure from the preview server, not guessing field names. The diagnostic route /api/class-analytics/source-probe exists only in Vercel preview; it returns field types and source metadata, not raw data. It has a fixed upstream URL, a timeout and no API key requirement. The request is cached for one hour where supported by the Next.js data cache.

Everloot census data is licensed CC BY-SA 4.0, credited to Everloot contributors: https://everloot.app/methodology and https://creativecommons.org/licenses/by-sa/4.0/ . Counts are rounded and suppressed in small cohorts. Missing counts must stay missing; do not reconstruct suppressed cells from totals. Launch and 7-day windows differ. The sample is not all players.

## Acceptance gates for phase 2
- Capture and validate real structured JSON, including source timestamps, window, class counts, and available level-60 cross-tab counts.
- If class-by-level figures are absent, show unavailable; do not use marginal totals to estimate them.
- Keep AOTC, Everloot and later verified sources in separate source/window series.
- Record source, dataAsOf, fetchedAt, window, methodology, sample size, license and credit per snapshot. Only validated aggregates may enter a daily snapshot table; no character records.
- A daily scheduled collector will be configured only after choosing a verified preview database and confirming the schema. No database migration or cron in this phase.
- Retain last valid snapshot and visibly distinguish historical, stale and unavailable data.
- Existing articles remain historical; editorial drafts require review.

## Preview verification — 2026-12-03

Upstream HTTP 200 confirmed, with CC BY-SA 4.0 and Everloot credit headers. REST envelope is `answer` rather than MCP `structuredContent`; answer.page has scope, window, characters, installs, rule and cells (slice, faction, label, count, share). The second probe exposes these aggregate cells to review their semantics and check for a class-by-level cross-tab. Missing values stay null. No source data is promoted to the dashboard yet. Existing Supabase project is active, but an isolated preview database has not been identified; do not change the shared project until the preview boundary is verified.
