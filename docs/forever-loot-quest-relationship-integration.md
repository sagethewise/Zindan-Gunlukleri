# Shared reverse loot and quest links — 2026-12-20

The two shared Supabase read RPCs deployed in Everpath migration 20261220162201 are accessed through server-only repository methods. The item and quest APIs use an explicit links=1 opt-in and reject invalid combinations. Results are loaded only when the corresponding details panel opens.

Both panels use exact IDs, preserve evidence, and show TR/EN/DE text. A wing-scoped boss row links directly to the existing localized Dungeon Guide using the reviewed wing slug. Unassigned parent loot and notable references are not copied to any wing. Choice rewards are labeled separately; all existing 73 quest-instance records are editorial references, not necessarily prerequisites. Other instance/item links use Everpath's shared journal/catalogue as appropriate.

Database audit: 49 full instance payloads, 3,742 exact item-to-quest reward reference rows, 73 quest-instance records covering 72 quests and 13 instance slugs. Direct quest reward fields are currently unpopulated, so item rewardFrom supplies evidence without inferring quantities. No extra provider requests, preview, build, deployment or push.
