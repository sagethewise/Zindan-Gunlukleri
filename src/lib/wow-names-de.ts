import type {Locale} from "./i18n";
// Official German names for dungeons, raids and zones shown from shared data.
// Names without an official German source stay in English (docs/localization-standard.md).
const names:Record<string,string>={
 "Hall of Thanes":"Halle der Thanen","Ragefire Chasm":"Flammenschlund","Ruins of Lordaeron":"Ruinen von Lordaeron","The Deadmines":"Die Todesminen","Wailing Caverns":"Höhlen des Wehklagens",
 "Shadowfang Keep":"Burg Schattenfang","Blackfathom Deeps":"Tiefschwarze Grotte","The Stockade":"Das Verlies","Excavation Site: Wetlands":"Ausgrabungsstätte: Sumpfland","City of Dalaran":"Stadt Dalaran",
 "Scarlet Monastery":"Das Scharlachrote Kloster","Scarlet Monastery: Graveyard":"Das Scharlachrote Kloster: Friedhof","Scarlet Monastery: Library":"Das Scharlachrote Kloster: Bibliothek","Scarlet Monastery: Armory":"Das Scharlachrote Kloster: Waffenkammer","Scarlet Monastery: Cathedral":"Das Scharlachrote Kloster: Kathedrale",
 "Razorfen Kraul":"Kral der Klingenhauer","Razorfen Downs":"Hügel der Klingenhauer","The Drowned City":"Die Versunkene Stadt","Krol'dok Stronghold":"Festung Krol’dok","Alcaz Prison":"Alcaz-Gefängnis",
 "Temple of Atal'Hakkar":"Tempel von Atal’Hakkar","Blackrock Depths":"Schwarzfelstiefen","Dire Maul":"Düsterbruch","Blackmaw Hold":"Schwarzschlundfeste","Lower Blackrock Spire":"Untere Schwarzfelsspitze","Upper Blackrock Spire":"Obere Schwarzfelsspitze","Shaper's Terrace":"Terrasse des Formers",
 "Barrow Deeps":"Tiefengrabhügel","Hyjal Summit":"Hyjalgipfel","Onyxia's Lair":"Onyxias Hort",
 "Alterac Mountains":"Alteracgebirge","Silverpine Forest":"Silberwald","Ashenvale":"Eschental","Badlands":"Ödland","Blackrock Mountain":"Schwarzfels","Dustwallow Marsh":"Düstermarschen","Eastern Plaguelands":"Östliche Pestländer","Western Plaguelands":"Westliche Pestländer",
 "Ironforge":"Eisenschmiede","Riverglades":"Flusslande","Stormwind City":"Sturmwind","Stormwind":"Sturmwind","Stranglethorn Vale":"Schlingendorntal","Swamp of Sorrows":"Sümpfe des Elends","The Barrens":"Brachland","Tirisfal Glades":"Tirisfal","Un'Goro Crater":"Krater von Un’Goro","Wetlands":"Sumpfland","Whelgar's Excavation":"Whelgars Ausgrabungsstätte","Mount Hyjal":"Hyjal","Undercity":"Unterstadt",
 "Elwynn Forest":"Wald von Elwynn","Redridge Mountains":"Rotkammgebirge","Hillsbrad Foothills":"Vorgebirge von Hillsbrad","Arathi Highlands":"Arathihochland","Thunder Bluff":"Donnerfels","Thousand Needles":"Tausend Nadeln","Stonetalon Mountains":"Steinkrallengebirge","Darkshore":"Dunkelküste","The Hinterlands":"Hinterland","Blasted Lands":"Verwüstete Lande","Searing Gorge":"Sengende Schlucht","Burning Steppes":"Brennende Steppe","Blackrock Spire":"Schwarzfelsspitze","Winterspring":"Winterquell","Moonglade":"Mondlichtung","Felwood":"Teufelswald","Duskwood":"Dämmerwald","Westfall":"Westfall","Zephras Isle":"Insel Zephras","Deadwind Pass":"Gebirgspass der Totenwinde","Booty Bay":"Beutebucht","Ratchet":"Ratschet",
 "Alliance":"Allianz",
 // Legacy perks, challenges and rewards.
 "Working Overtime":"Überstunden machen","Bountiful Harvest":"Reiche Ernte","Master Chef":"Meisterkoch","Bartering":"Tauschhandel","Performance Bonus":"Leistungszulage","Luremaster":"Ködermeister","Dedicated Study":"Konzentriertes Lernen","Well Rested":"Ausgeruht","Thrill of Adventure":"Nervenkitzel des Abenteuers","High Alert":"Aufmerksamkeit","Talented":"Talentiert","Field Guide":"Feldkompendium","Field Medicine":"Feldmedizin","Frequent Flier":"Vielflieger","Gourmand":"Feinschmecker","The Quick and the Dead":"Schneller als der Tod","Reinforce":"Verstärken","For Great Honor":"Große Ehre","Permanence":"Permanenz","Reagent Economy":"Reagenzienwirtschaft",
 "Holstered Replica Ironforge Air Rifle":"Nachbildung: Luftgewehr von Eisenschmiede","Spectral Bear Cub":"Spektralbärenjunges","Spectral Bear Tabard":"Spektralbären-Wappenrock","Reins of the Spectral Bear":"Zügel des Spektralbären",
 "Master Spelunker":"Meister: Dungeonerforscher","Explore Azeroth":"Azeroth erkunden","Dungeon Set 2":"Dungeon-Set 2","Alterac Valley":"Alteractal","Arathi Basin":"Arathibecken","Warsong Gulch":"Kriegshymnenschlucht","Darkspear Islands":"Darkspear-Inseln","Field of Honor":"Feld der Ehre","Exalted":"Ehrfürchtig",
 "Honor Rank 3":"Ehrenrang 3","Honor Rank 7":"Ehrenrang 7","Honor Rank 10":"Ehrenrang 10","Honor Rank 13":"Ehrenrang 13","Honor Rank 14":"Ehrenrang 14","Week 4":"Woche 4","Week 7":"Woche 7","Week 10":"Woche 10",
 "Druid":"Druide","Hunter":"Jäger","Mage":"Magier","Priest":"Priester","Rogue":"Schurke","Shaman":"Schamane","Warlock":"Hexenmeister","Warrior":"Krieger",
 "Alchemy":"Alchemie","Blacksmithing":"Schmiedekunst","Enchanting":"Verzauberkunst","Engineering":"Ingenieurskunst","Leatherworking":"Lederverarbeitung","Tailoring":"Schneiderei",
};
const find=(name:string)=>names[name.replaceAll("’","'")];
const wingsDe:Record<string,string>={"Graveyard":"Friedhof","Library":"Bibliothek","Armory":"Waffenkammer","Cathedral":"Kathedrale","North":"Nord","East":"Ost","West":"West","Living":"Lebende","Undead":"Untote","Orange":"Orange","Purple":"Violett","Main":"Hauptbereich","Shared":"Alle Flügel","Lower ring":"Unterer Ring","Upper ring":"Oberer Ring"};
/** Shows a shared English game name in German; the other languages keep the English name. */
export function wowName(name:string,locale:Locale):string{
 if(locale!=="de")return name;
 const wing=name.split(": ");
 return find(name)??(wing.length===2&&wing[1] in wingsDe?wowName(wing[0],locale)+": "+wingsDe[wing[1]]:name.split(/( \/ | · )/).map(part=>find(part)??part).join(""));
}
/** Part of a dungeon as shown beside a boss. */
export const wingName=(wing:string,locale:Locale)=>locale==="de"?wingsDe[wing]??wowName(wing,locale):wing;
