import data from "./character-sheet-index.json";
import translated from "./character-sheet-translated-summaries.json";
import type {Locale} from "./i18n";
import {portraitFor} from "./universe-media";
import {isSpoiler} from "./spoilers";
export type SheetProfile={n:number;slug:string;title:string;summary:string;spoiler:boolean;existing?:boolean};
export type CharacterCardData={slug:string;title:string;summary:string;href:string;image?:string;spoiler:boolean};
const index:Record<string,SheetProfile[]>=data;
export const sheetProfiles=(world:string)=>index[world]??[];
export const sheetProfile=(world:string,slug:string)=>sheetProfiles(world).find(p=>p.slug===slug);
// Only complete, reviewed localized detail records are listed here. Existing legacy routes stay available.
const translatedSummaries:Record<string,Record<string,Partial<Record<Locale,string>>>>=translated;
export const hasSheetDetails=(world:string,slug:string,locale:Locale)=>!!sheetProfile(world,slug)&&(locale==="tr"||!!translatedSummaries[world]?.[slug]?.[locale]);
export const sheetProfilesForLocale=(world:string,locale:Locale)=>sheetProfiles(world).filter(p=>hasSheetDetails(world,p.slug,locale));
export const sheetLanguages=(world:string,slug:string):Locale[]=>{const p=sheetProfile(world,slug);return (["tr","en","de"] as Locale[]).filter(l=>p&&(hasSheetDetails(world,slug,l)||p.existing))};
const legacyGroups=new Set(["character-ucuncu-goz","character-hien-ve-benichidori","character-fleki-ve-ekibi","character-zon-ve-leed"]);
const localized:Record<string,[string,string]>={
 "character-harry":["A young wizard discovering the wizarding world at Hogwarts.","Ein junger Zauberer, der in Hogwarts die magische Welt entdeckt."],
 "character-hermione":["A talented, studious Hogwarts pupil.","Eine begabte und fleißige Hogwarts-Schülerin."],
 "character-ron":["A loyal Weasley with a love of wizard chess.","Ein treuer Weasley mit einer Vorliebe für Zauberschach."],
 "character-dumbledore":["The respected headmaster of Hogwarts.","Der angesehene Schulleiter von Hogwarts."],
 "character-snape":["The stern Potions professor at Hogwarts.","Der strenge Zaubertranklehrer von Hogwarts."],
 "character-draco":["A competitive pupil from the Malfoy family.","Ein ehrgeiziger Schüler aus der Familie Malfoy."],
 "character-luna":["A Ravenclaw pupil with an unconventional outlook.","Eine Ravenclaw-Schülerin mit einer ungewöhnlichen Weltsicht."],
 "character-neville":["A shy Gryffindor with an interest in Herbology.","Ein schüchterner Gryffindor mit Interesse an Kräuterkunde."],
 "character-ginny":["The strong-willed youngest Weasley.","Das willensstarke jüngste Kind der Weasleys."],
 "character-frodo":["A curious, kind-hearted hobbit from the Shire.","Ein neugieriger, gutherziger Hobbit aus dem Auenland."],
 "character-sam":["A loyal hobbit who loves his garden and friends.","Ein treuer Hobbit, der seinen Garten und seine Freunde liebt."],
 "character-gandalf":["A wandering wizard known for his wisdom and grey cloak.","Ein wandernder Zauberer, bekannt für Weisheit und grauen Mantel."],
 "character-aragorn":["An experienced, mysterious Ranger of the North.","Ein erfahrener, geheimnisvoller Waldläufer des Nordens."],
 "character-legolas":["An agile Elven archer from Mirkwood.","Ein wendiger Elbenbogenschütze aus dem Düsterwald."],
 "character-gimli":["A proud Dwarf warrior skilled with an axe.","Ein stolzer Zwergenkrieger, geschickt mit der Axt."],
 "character-boromir":["A brave warrior devoted to Gondor.","Ein tapferer Krieger, der Gondor die Treue hält."],
 "character-galadriel":["The wise Elven lady of Lothlórien.","Die weise Elbenherrin von Lothlórien."],
 "character-bilbo":["An adventurous hobbit from the Shire.","Ein abenteuerlustiger Hobbit aus dem Auenland."],
 "character-merry":["A cheerful and curious Shire hobbit.","Ein fröhlicher und neugieriger Hobbit aus dem Auenland."],
 "character-pippin":["An energetic young hobbit from the Shire.","Ein lebhafter junger Hobbit aus dem Auenland."],
 "paul-atreides":["The young heir of House Atreides.","Der junge Erbe des Hauses Atreides."],
 "jessica":["A woman of House Atreides trained by the Bene Gesserit.","Eine Frau des Hauses Atreides mit Bene-Gesserit-Ausbildung."],
 "leto-atreides":["The respected Duke of House Atreides.","Der angesehene Herzog des Hauses Atreides."],
 "gurney-halleck":["A veteran fighter and musician of House Atreides.","Ein erfahrener Kämpfer und Musiker des Hauses Atreides."],
 "duncan-idaho":["A skilled swordmaster loyal to House Atreides.","Ein fähiger Schwertmeister im Dienst des Hauses Atreides."],
 "thufir-hawat":["A veteran Mentat serving House Atreides.","Ein erfahrener Mentat im Dienst des Hauses Atreides."],
 "chani":["A young Fremen warrior of Arrakis.","Eine junge Fremen-Kriegerin von Arrakis."],
 "stilgar":["An experienced Fremen community leader.","Ein erfahrener Anführer der Fremen."],
 "vladimir-harkonnen":["The influential Baron of House Harkonnen.","Der einflussreiche Baron des Hauses Harkonnen."],
 "feyd-rautha":["An ambitious young warrior of House Harkonnen.","Ein ehrgeiziger junger Krieger des Hauses Harkonnen."],
 "liet-kynes":["An imperial planetologist working on Arrakis.","Ein imperialer Planetologe auf Arrakis."],
 "mapes":["A Fremen servant of House Atreides on Arrakis.","Eine Fremen-Dienerin des Hauses Atreides auf Arrakis."],
 "shaddam-iv":["The Corrino ruler of the Imperium.","Der Corrino-Herrscher des Imperiums."],
 "irulan":["An educated princess of House Corrino.","Eine gebildete Prinzessin des Hauses Corrino."],
 "leto-ii":["A young member of the Atreides lineage.","Ein junges Mitglied des Geschlechts Atreides."],
 "character-frieren":["A long-lived elven mage who collects spells.","Eine langlebige Elfenmagierin, die Zauber sammelt."],
 "character-fern":["A talented and disciplined young mage.","Eine begabte und disziplinierte junge Magierin."],
 "character-stark":["A young axe-wielding warrior growing in courage.","Ein junger Axtkämpfer, der seinen Mut entwickelt."],
 "character-himmel":["A human hero known for his kindness and courage.","Ein menschlicher Held, bekannt für Güte und Mut."],
 "character-heiter":["The cheerful priest of the hero's party.","Der fröhliche Priester der Heldengruppe."],
 "character-eisen":["The experienced dwarf warrior of the hero's party.","Der erfahrene Zwergenkrieger der Heldengruppe."],
 "character-sein":["A wandering priest who values his friends.","Ein wandernder Priester, dem seine Freunde wichtig sind."],
 "character-flamme":["A renowned master of human magic.","Eine angesehene Meisterin menschlicher Magie."],
 "character-serie":["An ancient and powerful elven mage.","Eine uralte und mächtige Elfenmagierin."],
 "character-asta":["A determined young fighter who dreams of becoming Wizard King.","Ein entschlossener junger Kämpfer, der König der Magier werden will."],
 "character-yuno":["A gifted and determined mage from Hage.","Ein begabter und entschlossener Magier aus Hage."],
 "character-noelle":["A determined young mage of House Silva.","Eine entschlossene junge Magierin des Hauses Silva."],
 "character-yami":["The experienced captain of the Black Bulls.","Der erfahrene Hauptmann der Schwarzen Stiere."],
 "character-nacht":["A mysterious mage with a reserved manner.","Ein geheimnisvoller Magier mit zurückhaltender Art."],
 "character-laios":["An adventurer fascinated by monsters and dungeon ecology.","Ein Abenteurer, fasziniert von Monstern und der Ökologie des Dungeons."],
 "character-marcille":["A talented mage known for knowledge and determination.","Eine begabte Magierin, bekannt für Wissen und Entschlossenheit."],
 "character-chilchuck":["An experienced specialist in locks and traps.","Ein erfahrener Spezialist für Schlösser und Fallen."],
 "character-senshi":["A seasoned dwarf skilled in dungeon cooking.","Ein erfahrener Zwerg, der die Küche des Dungeons beherrscht."],
 "character-falin":["A compassionate, talented young mage.","Eine mitfühlende, begabte junge Magierin."],
 "character-izutsumi":["An agile and independent young fighter.","Eine wendige und unabhängige junge Kämpferin."],
};
const fallback:Record<Locale,string>={tr:"Karakterin dünyadaki yeri ve hikâyesine dair profil.",en:"Explore the character's background and place in the story.",de:"Entdecke den Hintergrund und die Rolle der Figur in der Geschichte."};
export function shortCharacterSummary(world:string,slug:string,locale:Locale){const p=sheetProfile(world,slug);return locale==="tr"?p?.summary??fallback.tr:translatedSummaries[world]?.[slug]?.[locale]??localized[slug]?.[locale==="en"?0:1]??fallback[locale]}

// Editorial display titles only; canonical slugs and source metadata remain unchanged.
const localizedDisplayTitles:Record<string,Record<string,[string,string,string]>>={
  "dune": {
    "leto-atreides": ["Dük Leto Atreides","Duke Leto Atreides","Herzog Leto Atreides"],
    "vladimir-harkonnen": ["Baron Vladimir Harkonnen","Baron Vladimir Harkonnen","Baron Vladimir Harkonnen"]
  },
  "black-clover": {
    "character-sister-lily": [
      "Rahibe Lily",
      "Sister Lily",
      "Schwester Lily"
    ],
    "character-cadi-kralicesi": [
      "Cadı Kraliçesi",
      "Witch Queen",
      "Hexenkönigin"
    ],
    "character-father-orsi": [
      "Peder Orsi",
      "Father Orsi",
      "Pater Orsi"
    ]
  },
  "frieren": {
    "character-aura": [
      "Giyotin Aura",
      "Aura the Guillotine",
      "Aura die Guillotine"
    ],
    "character-count-granat": [
      "Kont Granat",
      "Count Granat",
      "Graf Granat"
    ],
    "character-gorilla-warrior": [
      "Goril Savaşçı",
      "Gorilla Warrior",
      "Gorilla-Krieger"
    ],
    "character-guneyin-kahramani": [
      "Güney'in Kahramanı",
      "Hero of the South",
      "Held des Südens"
    ],
    "character-sword-village-chief": [
      "Kılıç Köyü Muhtarı",
      "Sword Village Chief",
      "Vorsteherin des Schwertdorfs"
    ],
    "character-lord-orden": [
      "Lord Orden",
      "Lord Orden",
      "Lord Orden"
    ],
    "character-mimic": [
      "Mimik",
      "Mimic",
      "Mimic"
    ]
  },
  "delicious-in-dungeon": {
    "character-mithrun": [
      "Kaptan Mithrun",
      "Captain Mithrun",
      "Hauptmann Mithrun"
    ],
    "character-winged-lion": [
      "Kanatlı Aslan",
      "Winged Lion",
      "Geflügelter Löwe"
    ],
    "character-delgal": [
      "Kral Delgal",
      "King Delgal",
      "König Delgal"
    ],
    "character-queen-of-the-elves": [
      "Elf Kraliçesi",
      "Queen of the Elves",
      "Elfenkönigin"
    ],
    "character-red-dragon": [
      "Kızıl Ejderha",
      "Red Dragon",
      "Roter Drache"
    ],
    "character-walking-mushroom": [
      "Yürüyen Mantar",
      "Walking Mushroom",
      "Laufender Pilz"
    ],
    "character-living-armor": [
      "Canlı Zırh",
      "Living Armor",
      "Lebende Rüstung"
    ],
    "character-dryad": [
      "Dryad",
      "Dryad",
      "Dryade"
    ],
    "character-siren": [
      "Siren",
      "Siren",
      "Sirene"
    ]
  }
};
export function characterDisplayTitle(world:string,slug:string,locale:Locale){return localizedDisplayTitles[world]?.[slug]?.[locale==="tr"?0:locale==="en"?1:2]??sheetProfile(world,slug)?.title;}

export function characterCardsFor(world:string,locale:Locale,hub:string,legacy:{slug:string;title:string}[]):CharacterCardData[]{
 const sheets=sheetProfilesForLocale(world,locale);
 const source=sheets.length?[...sheets,...legacy.filter(p=>!sheets.some(s=>s.slug===p.slug)&&!legacyGroups.has(p.slug))]:legacy;
 return source.map(p=>{
 const sheet=sheetProfile(world,p.slug);const href=hub+"/"+p.slug;
 return {slug:p.slug,title:characterDisplayTitle(world,p.slug,locale)??p.title,summary:shortCharacterSummary(world,p.slug,locale),href,image:portraitFor(world,p.slug),spoiler:sheet?.spoiler??isSpoiler(href)};
 });
}
