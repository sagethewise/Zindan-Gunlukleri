import type {Locale} from "./i18n";
const labels:Record<string,[string,string]>={
 "Guide": [
  "Rehber",
  "Leitfaden"
 ],
 "Guides": [
  "Rehberler",
  "Leitfäden"
 ],
 "News": [
  "Haber",
  "Nachrichten"
 ],
 "Lore": [
  "Evrenin hikâyesi",
  "Hintergrundgeschichte"
 ],
 "Gossip": [
  "Söylenti",
  "Gerücht"
 ],
 "Camping": [
  "Kamp",
  "Lagersystem"
 ],
 "Camp": [
  "Kamp",
  "Lager"
 ],
 "Legacy": [
  "Miras",
  "Vermächtnis"
 ],
 "Legacy System": [
  "Miras sistemi",
  "Vermächtnissystem"
 ],
 "Professions": [
  "Meslekler",
  "Berufe"
 ],
 "Crafting": [
  "Üretim",
  "Handwerk"
 ],
 "Class": [
  "Sınıf",
  "Klasse"
 ],
 "Classes": [
  "Sınıflar",
  "Klassen"
 ],
 "Class Insights": [
  "Sınıf analizleri",
  "Klassenanalysen"
 ],
 "Class Analysis": [
  "Sınıf analizi",
  "Klassenanalyse"
 ],
 "Population": [
  "Popülasyon",
  "Bevölkerungsstatistik"
 ],
 "Census": [
  "Karakter sayımı",
  "Charakterstatistik"
 ],
 "Leveling": [
  "Seviye kasma",
  "Stufenaufstieg"
 ],
 "Level 60": [
  "Seviye 60",
  "Stufe 60"
 ],
 "Endgame": [
  "Oyun sonu",
  "Endspiel"
 ],
 "Hunter": [
  "Avcı",
  "Jäger"
 ],
 "Warrior": [
  "Savaşçı",
  "Krieger"
 ],
 "Rogue": [
  "Haydut",
  "Schurke"
 ],
 "Mage": [
  "Büyücü",
  "Magier"
 ],
 "Warlock": [
  "Kara büyücü",
  "Hexenmeister"
 ],
 "Priest": [
  "Rahip",
  "Priester"
 ],
 "Paladin": [
  "Paladin",
  "Paladin"
 ],
 "Druid": [
  "Druid",
  "Druide"
 ],
 "Shaman": [
  "Şaman",
  "Schamane"
 ],
 "Barbarian": [
  "Barbar",
  "Barbar"
 ],
 "Sorcerer": [
  "Büyücü",
  "Zauberer"
 ],
 "Necromancer": [
  "Nekromansır",
  "Totenbeschwörer"
 ],
 "Spiritborn": [
  "Spiritborn",
  "Geistgeborener"
 ],
 "Faction": [
  "Fraksiyon",
  "Fraktion"
 ],
 "Alliance": [
  "İttifak",
  "Allianz"
 ],
 "Horde": [
  "Horde",
  "Horde"
 ],
 "Raid": [
  "Raid",
  "Schlachtzug"
 ],
 "Raids": [
  "Raidler",
  "Schlachtzüge"
 ],
 "Raid Gear": [
  "Raid ekipmanı",
  "Schlachtzugsausrüstung"
 ],
 "Dungeon": [
  "Zindan",
  "Dungeon"
 ],
 "Dungeons": [
  "Zindanlar",
  "Dungeons"
 ],
 "Gameplay": [
  "Oynanış",
  "Spielmechanik"
 ],
 "Exploration": [
  "Keşif",
  "Erkundung"
 ],
 "Roleplay": [
  "Rol yapma",
  "Rollenspiel"
 ],
 "RP": [
  "RP",
  "RP"
 ],
 "PvP": [
  "PvP",
  "PvP"
 ],
 "PvE": [
  "PvE",
  "PvE"
 ],
 "Build": [
  "Build",
  "Charakteraufbau"
 ],
 "Builds": [
  "Build'ler",
  "Charakteraufbauten"
 ],
 "Talent": [
  "Yetenek",
  "Talent"
 ],
 "Talents": [
  "Yetenekler",
  "Talente"
 ],
 "Talent Tree": [
  "Yetenek ağacı",
  "Talentbaum"
 ],
 "Specialization": [
  "Uzmanlaşma",
  "Spezialisierung"
 ],
 "Pets": [
  "Evcil hayvanlar",
  "Haustiere"
 ],
 "Mounts": [
  "Binekler",
  "Reittiere"
 ],
 "Collectibles": [
  "Koleksiyonlar",
  "Sammlungsobjekte"
 ],
 "Events": [
  "Etkinlikler",
  "Ereignisse"
 ],
 "Event": [
  "Etkinlik",
  "Ereignis"
 ],
 "Calendar": [
  "Takvim",
  "Kalender"
 ],
 "Hotfix": [
  "Düzeltme",
  "Hotfix"
 ],
 "Hotfixes": [
  "Düzeltmeler",
  "Hotfixes"
 ],
 "Update": [
  "Güncelleme",
  "Update"
 ],
 "Announcement": [
  "Duyuru",
  "Ankündigung"
 ],
 "Patch Notes": [
  "Yama notları",
  "Patchnotes"
 ],
 "PTR": [
  "PTR",
  "ÖTR"
 ],
 "Beta": [
  "Beta",
  "Beta"
 ],
 "Housing": [
  "Ev sistemi",
  "Behausungen"
 ],
 "Twitch Drop": [
  "Twitch Drop",
  "Twitch-Drop"
 ],
 "Twitch Drops": [
  "Twitch Drops",
  "Twitch-Drops"
 ],
 "Winter Veil": [
  "Kış Bayramı",
  "Winterhauchfest"
 ],
 "Darkmoon Faire": [
  "Darkmoon Panayırı",
  "Dunkelmond-Jahrmarkt"
 ],
 "Season 16": [
  "Sezon 16",
  "Saison 16"
 ],
 "Season Two": [
  "İkinci sezon",
  "Zweite Saison"
 ],
 "S Tier": [
  "S seviyesi",
  "S-Rang"
 ],
 "RPG": [
  "RPG",
  "Rollenspiel"
 ],
 "Formats": [
  "Formatlar",
  "Formate"
 ],
 "Ranked": [
  "Dereceli",
  "Rangliste"
 ],
 "Upcoming": [
  "Yakında",
  "Demnächst"
 ],
 "Video Game": [
  "Video oyunu",
  "Videospiel"
 ],
 "Comics": [
  "Çizgi romanlar",
  "Comics"
 ],
 "Sourcebooks": [
  "Kaynak kitaplar",
  "Quellenbücher"
 ],
 "Review": [
  "İnceleme",
  "Rezension"
 ],
 "Beginner": [
  "Başlangıç",
  "Einsteiger"
 ],
 "Casual": [
  "Rahat oyun",
  "Gelegenheitsspiel"
 ],
 "Casual Gaming": [
  "Rahat oyun",
  "Gelegenheitsspiel"
 ],
 "Hybrid": [
  "Hibrit",
  "Hybrid"
 ],
 "Tank": [
  "Tank",
  "Tank"
 ],
 "Healer": [
  "Şifacı",
  "Heiler"
 ],
 "DPS": [
  "DPS",
  "Schadensausteiler"
 ],
 "Endgame Preview": [
  "Oyun sonu ön izlemesi",
  "Endspiel-Ausblick"
 ],
 "Level 60 Census": [
  "Seviye 60 sayımı",
  "Stufe-60-Statistik"
 ],
 "World of Warcraft": [
  "World of Warcraft",
  "World of Warcraft"
 ],
 "Forever": [
  "Forever",
  "Forever"
 ],
 "WoW": [
  "WoW",
  "WoW"
 ],
 "Midnight": [
  "Midnight",
  "Midnight"
 ],
 "Classic": [
  "Classic",
  "Classic"
 ],
 "Diablo IV": [
  "Diablo IV",
  "Diablo IV"
 ],
 "Diablo V": [
  "Diablo V",
  "Diablo V"
 ],
 "MTG Arena": [
  "MTG Arena",
  "MTG Arena"
 ],
 "Making Magic": [
  "Making Magic",
  "Making Magic"
 ]
};
/** Translate display labels only; canonical tag IDs remain unchanged. */
export function tagLabel(tag:string,locale:Locale):string{if(locale==="en")return tag;const label=labels[tag];if(label)return label[locale==="tr"?0:1];const season=/^Season (\d+)$/.exec(tag);if(season)return (locale==="de"?"Saison ":"Sezon ")+season[1];return tag;}
export function tagSearchText(tags:readonly string[],locale:Locale){return tags.map(tag=>tag+" "+tagLabel(tag,locale)).join(" ");}
