# Database-first material relationships

The item service now retains recipe output/reagent links, related spell IDs even without detailed stats, and creature drop references from the shared item catalogue RPC. Existing exact-identity stats verification remains separate.

The lazy acquisition panel reads `everpath_recipe_item_sources` through the server repository on demand, matching the item ID and filtering source kind/evidence pairs. The endpoint uses the existing shared Supabase archive, not direct external provider requests. Vendor stock, spawn coordinates and acquisition certainty are not inferred. Links use explicit item/recipe spell/NPC/quest IDs; recipe links include the profession and recipe name for Everpath's archive panel.

Shared archive check (2026-12-20): 2,497 recipe rows, 2,494 with non-empty reagents, 2,311 output item IDs. Mageroyal 785: 12 recipe links, 21 acquisition references (9 vendor, 8 gathering and 4 addon), plus a quest reward reference. Unknown materials remain unknown. Three locales supported. No changes to 14 wing identities or encounter-scoped loot, no database writes or deployment.
