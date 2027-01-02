import type {Locale} from "./i18n";

/** Search titles for articles whose display title is too long for a result page. */
const articles:Record<string,Partial<Record<Locale,string>>>={
 "blizzcon-2028-dates-blizzard-showcase-2027":{tr:"BlizzCon 2028 tarihleri ve 2027 Blizzard Showcase",en:"BlizzCon 2028 dates and Blizzard Showcase 2027",de:"BlizzCon 2028: Termin und Blizzard Showcase 2027"},
 "wow-trading-post-january-2027":{tr:"WoW Trading Post Ocak 2027: Binekler ve fiyatlar",en:"WoW Trading Post January 2027: Mounts and prices",de:"WoW Handelsposten Januar 2027: Reittiere und Preise"},
 "diablo-ii-resurrected-22-nights-of-terror-december-2026":{tr:"Diablo II Resurrected: 22 Nights of Terror bonusları",en:"Diablo II Resurrected: 22 Nights of Terror bonuses",de:"Diablo II Resurrected: 22 Schreckensnächte, alle Boni"},
 "diablo-iv-hotfix-december-8-2026":{de:"Diablo IV 3.3.0 Hotfix 1: Horadrische Gegenstände"},
 "diablo-iv-patch-3-3-1-december-2026":{de:"Diablo IV Patch 3.3.1: Korrekturen für Saison 16"},
 "diablo-iv-season-16-three-uniques-blocklisted":{tr:"Diablo IV Sezon 16: Üç Unique geçici olarak kapatıldı",en:"Diablo IV Season 16: Three Uniques temporarily blocked",de:"Diablo IV Saison 16: Drei Unikate vorerst gesperrt"},
 "divinity-elemental-combat-character-creation-december-2026":{tr:"Divinity: Elemental savaş ve karakter yaratma",en:"Divinity: Elemental combat and character creation",de:"Divinity: Elementarkämpfe und Charaktererstellung"},
 "dnd-hero-forge-acquisition-december-2026":{tr:"Wizards of the Coast, Hero Forge’u satın alıyor"},
 "dnd-treasures-baldurs-gate-december-2026":{en:"D&D Beyond: Treasures of Baldur’s Gate in December",de:"D&D Beyond: Treasures of Baldur’s Gate im Dezember"},
 "eso-official-forums-retirement-december-2026":{de:"ESO schließt das offizielle Forum: Was wird aus Guides?"},
 "poe2-1-0-release-duelist-december-2026":{tr:"Path of Exile 2 1.0: Ücretsiz sürüm, Duelist ve Shadow",en:"Path of Exile 2 1.0: Free release, Duelist and Shadow",de:"Path of Exile 2 1.0: Kostenlos mit Duellant und Schatten"},
 "poe2-active-pause-hotswapping-december-2026":{tr:"Path of Exile 2: Active Pause ve kontrolcü geçişi"},
 "the-game-awards-2026-winners-rpg-announcements":{tr:"The Game Awards 2026: Kazananlar ve RPG duyuruları",en:"The Game Awards 2026: Winners and RPG announcements",de:"The Game Awards 2026: Gewinner und RPG-Ankündigungen"},
 "wow-forever-class-population-december-2026":{tr:"WoW Forever class istatistikleri: En çok oynananlar",en:"WoW Forever Class Population: Most played classes",de:"WoW Forever Klassenverteilung: Beliebteste Klassen"},
 "wow-forever-dungeon-overview-guide":{tr:"WoW Forever Dungeon Rehberi: Tüm zindanlar, 13–60",en:"WoW Forever Dungeon Guide: All dungeons, levels 13–60",de:"WoW Forever Dungeon-Guide: Alle Dungeons, Stufe 13–60"},
 "wow-forever-endgame-class-outlook":{tr:"WoW Forever endgame: Tank, healer ve DPS görünümü",de:"WoW Forever Endgame: Tanks, Heiler und DPS im Überblick"},
 "wow-forever-hotfixes-december-3-4-2026":{tr:"WoW Forever 3–4 Aralık hotfix: Talent ve pet",de:"WoW Forever Hotfixes vom 3.–4. Dezember"},
 "wow-forever-hotfixes-december-9-11-2026":{en:"WoW Forever December 9–11 hotfixes and raid prep",de:"WoW Forever Hotfixes vom 9.–11. Dezember"},
 "wow-forever-hybrid-class-comparison":{tr:"WoW Forever hybrid: Paladin, Druid mi Shaman mı?",en:"Best WoW Forever hybrid: Paladin, Druid or Shaman?",de:"WoW Forever: Paladin, Druide oder Schamane?"},
 "wow-forever-hunter-level-60-paradox":{tr:"WoW Forever Hunter: En popüler class neden geride?",en:"WoW Forever Hunter: Most popular, fewest at level 60"},
 "wow-forever-leveling-class-analysis":{en:"WoW Forever: Best classes for leveling 1–60",de:"WoW Forever: Die besten Klassen zum Leveln 1–60"},
 "wow-forever-lockpicking-guide":{tr:"WoW Forever Lockpicking rehberi: 1–300 rota",en:"WoW Forever Lockpicking Guide: 1–300 route",de:"WoW Forever Schlossknacken Guide: Route 1–300"},
 "wow-forever-professions-starter-guide":{tr:"WoW Forever Meslek Rehberi: Hangi ikiliyi seçmeli?",en:"WoW Forever Professions Guide: All 12 and how to choose",de:"WoW Forever Berufe-Guide: Welche passen zu dir?"},
 "wow-forever-raid-hotfix-december-16-2026":{en:"WoW Forever raid hotfixes, December 16–18",de:"WoW Forever: Raid-Hotfixes vom 16.–18. Dezember"},
 "wow-forever-raid-loot-december-14-2026":{de:"WoW Forever: Änderungen an der Raid-Beute, 14. Dezember"},
 "wow-forever-raid-night-one-december-2026":{tr:"WoW Forever ilk raid gecesi: Zorluk ve loot",en:"WoW Forever Raid Night One: Difficulty and loot",de:"WoW Forever: Erste Raid-Nacht, Schwierigkeit und Beute"},
 "wow-forever-raid-podcast-9-reset-december-2026":{en:"WoW Forever raid podcast #9: Launch and lockouts"},
 "wow-forever-raid-tuning-december-10-2026":{de:"WoW Forever: Nerfs für Tiefengrabhügel und Hyjalgipfel"},
 "wow-forever-reputation-starter-guide":{tr:"WoW Forever Reputation: İtibar seviyeleri ve puanlar"},
 "wow-forever-road-to-eternity-blackthorne-december-2026":{tr:"WoW Forever: The Road to Eternity ve Blackthorne",en:"WoW Forever: The Road to Eternity and Blackthorne",de:"WoW Forever: Der Weg zur Ewigkeit und Blackthorne"},
 "wow-forever-rogue-mage-warlock-analysis":{tr:"WoW Forever: Rogue, Mage ve Warlock gözden mi düştü?"},
 "wow-forever-warrior-paladin-hotfix-december-2026":{tr:"WoW Forever 15–18 Aralık hotfix: Warrior, Mage ve healer",en:"WoW Forever December 15–18 hotfixes: Warrior and Mage",de:"WoW Forever Hotfixes 15.–18. Dezember: Krieger, Magier"},
 "wow-midnight-hotfixes-december-7-2026":{tr:"WoW Midnight 7 Aralık hotfix: Hunter ve Mythic raid",en:"WoW Midnight December 7 hotfix: Hunter and Mythic raid",de:"WoW Midnight Hotfix vom 7. Dezember: Jäger und Raids"},
 "wow-midnight-hotfixes-december-21-2026":{tr:"WoW Midnight 21 Aralık hotfix: Voidcache ve Catalyst",en:"WoW Midnight December 21 hotfix: Voidcache and Catalyst",de:"WoW Midnight Hotfixes vom 21. Dezember: Leerenvorräte"},
 "wow-midnight-season-3-fabled-rewards-december-2026":{tr:"WoW Midnight Sezon 3 PTR: Fabled eşyalar ve zindanlar",en:"WoW Midnight Season 3 PTR: Fabled items and dungeons",de:"WoW Midnight Saison 3 PTR: Sagenumwobene Gegenstände"},
 "wow-midnight-talebound-known-issues-december-2026":{tr:"WoW Midnight Talebound: Bilinen sorunlar",de:"WoW Midnight: Bekannte Fehler bei Ruf der Legenden"},
};

/** Profession guides share one display title pattern: "WoW Forever NAME: 1–300 …". */
export function articleSearchTitle(slug:string,locale:Locale,title:string):string|undefined{
 const own=articles[slug]?.[locale];
 if(own)return own;
 const profession=title.match(/^WoW Forever (.+): 1–300 (?:meslek planı|skill plan|Fertigkeitsplan)/)?.[1];
 if(profession)return {tr:`WoW Forever ${profession} rehberi: 1–300 rota ve tarifler`,en:`WoW Forever ${profession} Guide: 1–300 and recipes`,de:`WoW Forever ${profession} Guide: 1–300 und Rezepte`}[locale];
}

const hubs:Record<string,Record<Locale,string>>={
 "world-of-warcraft-forever":{tr:"WoW Forever Rehberleri: Class, meslek, dungeon ve raid",en:"WoW Forever Guides: Classes, professions, raids",de:"WoW Forever Guides: Klassen, Berufe, Dungeons und Raids"},
 "diablo-iv":{tr:"Diablo 4 Build Rehberleri: Sezon 16 leveling ve endgame",en:"Diablo 4 Builds: Season 16 leveling and endgame",de:"Diablo 4 Builds: Saison 16 Leveling und Endgame"},
};
export const hubSearchTitle=(id:string,name:string,locale:Locale)=>hubs[id]?.[locale]??name;
