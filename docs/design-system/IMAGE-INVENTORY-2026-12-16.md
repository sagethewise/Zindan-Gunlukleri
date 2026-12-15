# Image inventory — 2026-12-16
Baseline 8f72e5b537ff9d920ed7e897f02c8169f086d87f; Vercel commit status success. Read-only inventory of Git tree and Storage object metadata; no asset pixels, dimensions, licensing or actual transferred bytes verified.

## Repository
557 files, 116702533 bytes. Formats: png 326, svg 10, jpg 30, jpeg 6, webp 185. 46 files above 450 KiB; threshold is screening only, not a universal failure. 23 identical-blob groups (70 additional paths); shared icons may be deliberate, do not delete by hash alone.
Dune: 27 WebP, 723372 bytes. Star Wars: 12 WebP, 573518 bytes. Shared universes: 21 WebP, 2 SVG, 1639126 bytes. No file in these three folders exceeds 450 KiB. Small file size does not establish resolution or fidelity.

Largest repository assets:
| Path | Bytes |
|---|---:|
| public/images/wow.jpg | 4047085 |
| public/images/default.jpg | 3702662 |
| public/images/dungeon-dairies.png | 3594726 |
| public/images/renee.png | 2944518 |
| public/images/Gülçüyow.png | 2932945 |
| public/images/sabyricon.png | 2790839 |
| public/images/ROP.jpg | 2554031 |
| public/images/builds/spiritborn/spiritborn-rake.png | 2468779 |
| public/images/sorcerer.png | 2466024 |
| public/images/builds/barbarian-chaos-perk.png | 2465521 |
| public/images/builds/spiritborn/spiritborn-evade.png | 2461903 |
| public/images/builds/druid/chaos-perk-companion-raven.png | 2459689 |
| public/images/builds/druid/chaos-perk-pulverize.png | 2458103 |
| public/images/builds/barbarian/barbarian_dual_basic_chaos_perk.png | 2452864 |
| public/images/builds/spiritborn/spiritborn-payback.png | 2446623 |
| public/images/d4-s11.png | 2438675 |
| public/images/d4-season11.png | 2420377 |
| public/images/builds/sorcerer/sorcerer-hydra.png | 2410165 |
| public/images/builds/sorcerer/sorcerer-ball-lightning.png | 2407253 |
| public/images/builds/necromancer/chaos-perk-minion.png | 2356618 |

## Storage universes bucket
| Folder | WebP | Bytes | Above 450 KiB |
|---|---:|---:|---:|
| anime | 15 | 79790 | 0 |
| dune | 17 | 157432 | 0 |
| harry-potter | 15 | 28480574 | 15 |
| lord-of-the-rings | 21 | 420298 | 0 |
| star-wars | 44 | 166474 | 0 |
Total 112 WebP objects, 29304568 bytes. Hogwarts originals account for most source bytes; preserve as masters, optimize delivery rather than overwrite. Other folders' very small objects need dimension and sharpness checks before approving as masters. No storage writes made.

## Responsive implementation
HogwartsHouseGrid, RealmOverview and RealmGuidePreview already use Next Image with explicit sizes. Dune/StarDiscover planet cards use CSS backgrounds with direct source URLs. Do not infer bytes delivered from source size. Next step: responsive planet cards via Next Image and preserve fallback art/overlay; add local metadata audit script; review image optimizer cache/actual network waterfall. No watercolor assets replaced.

## Exact duplicate groups
1. public/images/builds/barbarian/chaos-barbarian.webp | public/images/builds/chaos_barbarian.webp
2. public/images/builds/defensive (1).png | public/images/builds/defensive.png | public/images/items/barbarian/defensive.png | public/images/items/rogue/defensive.png
3. public/images/builds/necromancer/mendelin-summon.png | public/images/builds/necromancer/raise_skeleton.png
4. public/images/builds/offensive.png | public/images/items/barbarian/earthquakes-ring.png | public/images/items/barbarian/moonrise-mace.png | public/images/items/barbarian/offensive.png | public/images/items/rogue/offensive.png
5. public/images/builds/resource.png | public/images/items/barbarian/adaptability_amulet.png | public/images/items/barbarian/resource.png
6. public/images/builds/rogue/poison_trap-dok.png | public/images/builds/rogue/poison_trap.png
7. public/images/builds/sorcerer/hydra (1).png | public/images/builds/sorcerer/hydra.png
8. public/images/builds/spiritborn/apex.webp | public/images/builds/spiritborn/focal-point.webp
9. public/images/builds/spiritborn/balanced-exertion.webp | public/images/builds/spiritborn/vigorous.webp
10. public/images/builds/spiritborn/crushing-hand.png | public/images/builds/spiritborn/thorns.png
11. public/images/builds/spiritborn/evade.png | public/images/builds/spiritborn/thunderspike.png
12. public/images/builds/spiritborn/follow-through.webp | public/images/builds/spiritborn/vehemens.webp
13. public/images/builds/spiritborn/spiritual-attunement.webp | public/images/builds/spiritborn/supremacy.webp
14. public/images/builds/utility.png | public/images/items/barbarian/utility.png
15. public/images/gear/dual_wield_weapon_1.png | public/images/gear/dual_wield_weapon_2.png | public/images/items/rogue/dual-wield_weapon_1.png
16. public/images/gear/ring_1.png | public/images/gear/ring_2.png
17. public/images/gear/slashing_weapon.png | public/images/items/barbarian/slashing_weapon.png
18. public/images/paragon/ambidextrous.png | public/images/paragon/marshall.png
19. public/images/paragon/challanger.png | public/images/paragon/revenge.png
20. public/images/paragon/fulminate.png | public/images/paragon/spirit.png | public/images/paragon/wrath.png
21. public/images/paragon/jagged-plume.png | public/images/paragon/talon.png
22. public/images/runes/ahu.png | public/images/runes/bac.png | public/images/runes/cem.png | public/images/runes/cir.png | public/images/runes/feo.png | public/images/runes/igni.png | public/images/runes/lith.png | public/images/runes/moni.png | public/images/runes/nagu.png | public/images/runes/neo.png | public/images/runes/noc.png | public/images/runes/poc.png | public/images/runes/tam.png | public/images/runes/xol.png | public/images/runes/yul.png | public/images/runes/zan.png
23. public/images/runes/ceh.png | public/images/runes/chac.png | public/images/runes/eom.png | public/images/runes/gar.png | public/images/runes/jah.png | public/images/runes/kry.png | public/images/runes/lac.png | public/images/runes/lum.png | public/images/runes/mot.png | public/images/runes/ner.png | public/images/runes/ohm.png | public/images/runes/qax.png | public/images/runes/qua.png | public/images/runes/que.png | public/images/runes/tal.png | public/images/runes/teb.png | public/images/runes/tec.png | public/images/runes/thul.png | public/images/runes/ton.png | public/images/runes/tun.png | public/images/runes/tzic.png | public/images/runes/vex.png | public/images/runes/wat.png | public/images/runes/xal.png | public/images/runes/xan.png | public/images/runes/yom.png | public/images/runes/zec.png
