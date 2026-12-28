import druid from "./forever/guides/class-data/druid.json";
import hunter from "./forever/guides/class-data/hunter.json";
import mage from "./forever/guides/class-data/mage.json";
import paladin from "./forever/guides/class-data/paladin.json";
import priest from "./forever/guides/class-data/priest.json";
import rogue from "./forever/guides/class-data/rogue.json";
import shaman from "./forever/guides/class-data/shaman.json";
import warlock from "./forever/guides/class-data/warlock.json";
import warrior from "./forever/guides/class-data/warrior.json";
import type {LocalText} from "./forever/guides/classes/types";

/** `text` holds one entry when the ranks differ only in numbers ("2/4/6%"), otherwise one entry per rank. */
export type ClassTalent={name:string;tier:number;column:number;ranks:number;id:number;text:string[];requires?:[string,number][];new?:1};
/** `ranks` lists [level, spell id]; the text, cost and times belong to the highest rank. */
export type ClassAbility={name:string;tree:string;learned:"trainer"|"quest";ranks:[number,number][];text?:string;cost?:string;cast?:number;cooldown?:number;new?:1};
/** `side` is empty when both factions can use the trainer; `basic` ones teach only up to level 6; `atlas` marks those Everpath's atlas can show. */
export type ClassTrainer={name:string;side:"A"|"H"|"";zone:string;place:string;x:number;y:number;kind?:"portal"|"pet"|"demon";basic?:1;atlas?:1};
/** [id, name, level (0 = not recorded), side, zone it starts in, quest giver ("*" = starts from an item), chain, 1 when it follows a quest of the same name]; quests of a chain stand in play order */
export type ClassQuest=[number,string,number,string,string,string,number,number];
export type ClassChange={id:number;name:string;kind:string;date:string;build:string;rank?:string;about?:string;text?:string;fields?:[string,string,string|null,string|null,1?][];more?:number;dataOnly?:1};
export type ClassData={
 trees:Record<string,ClassTalent[]>;abilities:ClassAbility[];
 /** [name, line, spell id]: Season of Discovery leftovers and entries without a known way to learn them. */
 discovery:[string,string,number][];other:[string,string,number][];
 quests:ClassQuest[];trainers:ClassTrainer[];changes:ClassChange[];
};
/** Everything saved about each class. Server only: the files are too large for the browser bundle. */
export const classData={druid,hunter,mage,paladin,priest,rogue,shaman,warlock,warrior} as unknown as Record<string,ClassData>;

export type Race={id:string;name:LocalText;side:"A"|"H";zone:string;classes:string[];racials?:[string,"active"|"passive"][]};
export const races:Race[]=[
 {id:"human",name:["Human","Human","Mensch"],side:"A",zone:"Elwynn Forest",classes:["hunter","mage","paladin","priest","rogue","warlock","warrior"]},
 {id:"dwarf",name:["Dwarf","Dwarf","Zwerg"],side:"A",zone:"Dun Morogh",classes:["hunter","paladin","priest","rogue","shaman","warrior"]},
 {id:"night-elf",name:["Night Elf","Night Elf","Nachtelf"],side:"A",zone:"Teldrassil",classes:["druid","hunter","priest","rogue","warrior"],racials:[["Elune's Light","active"],["Shadowmeld","active"],["Quickness","passive"],["Wisp Spirit","passive"]]},
 {id:"gnome",name:["Gnome","Gnome","Gnom"],side:"A",zone:"Dun Morogh",classes:["mage","priest","rogue","warlock","warrior"]},
 {id:"high-order",name:["High Order Skyborne","High Order Skyborne","Himmelsgeborener des Hohen Ordens"],side:"A",zone:"Zephras Isle",classes:["druid","hunter","mage","rogue","warrior"],racials:[["Walk on Air","active"],["Wind Blessed","passive"],["Elemental Insight","passive"]]},
 {id:"orc",name:["Orc","Orc","Orc"],side:"H",zone:"Durotar",classes:["hunter","mage","rogue","shaman","warlock","warrior"]},
 {id:"tauren",name:["Tauren","Tauren","Tauren"],side:"H",zone:"Mulgore",classes:["druid","hunter","shaman","warrior"],racials:[["War Stomp","active"],["Cultivation","active"],["Plainsrunning","passive"],["Endurance","passive"]]},
 {id:"troll",name:["Troll","Troll","Troll"],side:"H",zone:"Durotar",classes:["hunter","mage","priest","rogue","shaman","warlock","warrior"]},
 {id:"undead",name:["Undead","Undead","Untoter"],side:"H",zone:"Tirisfal Glades",classes:["mage","paladin","priest","rogue","warlock","warrior"]},
 {id:"windshaper",name:["Windshaper Skyborne","Windshaper Skyborne","Himmelsgeborener Windformer"],side:"H",zone:"Zephras Isle",classes:["druid","hunter","rogue","shaman","warrior"],racials:[["Walk on Air","active"],["Wind Blessed","passive"],["Elemental Insight","passive"],["Skysight","active"]]},
];
/** Racial names Blizzard uses in its German class article. */
export const racialsDe:Record<string,string>={"Shadowmeld":"Schattenhaftigkeit","War Stomp":"Kriegsdonner","Walk on Air":"Auf Luft gehen","Skysight":"Himmelssicht"};

type Side={pros:LocalText[];cons:LocalText[]};
export const classSides:Record<string,Side>={
 warrior:{pros:[["Yakın dövüş baskısı; tanklık ve silah hasarı","Melee pressure; tanking and weapon-based damage","Druck im Nahkampf; Tanken und Waffenschaden"]],cons:[["Ekipmana bağımlılık; yakın menzil ve Rage yönetimi","Gear dependence; melee range and rage management","Stark von Ausrüstung abhängig; Nahkampfreichweite und Wut im Blick behalten"]]},
 paladin:{pros:[["İyileştirme, savunma araçları ve grup blessingleri","Healing, defensive tools and group blessings","Heilung, Schutzfähigkeiten und Segen für die Gruppe"]],cons:[["Mana yönetimi ve yakın dövüş rolleri için pozisyon","Mana management and melee positioning for melee roles","Mana einteilen und im Nahkampf richtig stehen"]]},
 hunter:{pros:[["Uzak menzilli hasar, petler ve tuzaklar","Ranged damage, pets and traps","Fernkampfschaden, Begleiter und Fallen"]],cons:[["Pet yönetimi ve menzil konumlandırması","Pet management and ranged positioning","Begleiter steuern und Abstand halten"]]},
 rogue:{pros:[["Gizlilik, kontrol ve odaklı yakın dövüş hasarı","Stealth, control and focused melee damage","Verstohlenheit, Kontrolle und gezielter Nahkampfschaden"]],cons:[["Energy ve combo point yönetimi; yakın dövüş riski","Energy and combo-point management; melee exposure","Energie und Combopunkte einteilen; Risiko im Nahkampf"]]},
 priest:{pros:[["İyileştirme, kalkanlar ve uzak menzilli büyü hasarı","Healing, shields and ranged spell damage","Heilung, Schilde und Zauberschaden aus der Ferne"]],cons:[["Mana yönetimi ve düşük zırh","Mana management and limited armor","Mana einteilen und wenig Rüstung"]]},
 shaman:{pros:[["Totem desteği, iyileştirme ve hibrit hasar rolleri","Totem utility, healing and hybrid damage roles","Totems, Heilung und vielseitige Schadensrollen"]],cons:[["Mana ve totem konumu; role göre ekipman","Mana and totem positioning; role-dependent equipment","Mana und Totemposition; je nach Rolle andere Ausrüstung"]]},
 mage:{pros:[["Uzak menzilli büyü hasarı, kontrol ve ulaşım araçları","Ranged spell damage, control and travel utility","Zauberschaden aus der Ferne, Kontrolle und Reisehilfen"]],cons:[["Düşük zırh; cast ve mana kısıtları","Low armor; casting and mana constraints","Wenig Rüstung; Zauberzeit und Mana begrenzen"]]},
 warlock:{pros:[["Demonlar, zamanla hasar ve destek yetenekleri","Demons, damage over time and utility","Dämonen, Schaden über Zeit und Hilfsfähigkeiten"]],cons:[["Pet ve kaynak yönetimi; düşük zırh","Pet and resource management; low armor","Begleiter und Ressourcen einteilen; wenig Rüstung"]]},
 druid:{pros:[["Form değiştirme, iyileştirme, hareketlilik ve esnek roller","Shapeshifting, healing, mobility and flexible roles","Gestaltwandel, Heilung, Beweglichkeit und flexible Rollen"]],cons:[["Form kısıtları; role göre farklı ekipman ihtiyaçları","Form restrictions; different equipment needs by role","Einschränkungen durch Gestalten; je nach Rolle andere Ausrüstung"]]},
};
const feral:Side={
 pros:[["Form değiştirme esnekliği ve kendini iyileştirme","Flexible form switching and self-healing","Flexibler Gestaltwandel und Selbstheilung"],["Seyahat ve gizlilik araçları","Travel and stealth tools","Hilfen fürs Reisen und Verstohlenheit"]],
 cons:[["Cat Form 20. seviyede açılır","Cat Form becomes available at level 20","Katzengestalt gibt es ab Stufe 20"],["İyileşme ve form değişiminde mana yönetimi gerekir","Mana must be managed when healing or changing forms","Beim Heilen und Gestaltwandel auf das Mana achten"]]};
/** Strengths and important abilities written for one specialization, keyed like the guides. */
export const specSides:Record<string,Side>={
 "druid:cat":feral,"druid:bear":feral,
 "druid:balance":{pros:[["Moonfire ile hareket ederken bile uzaktan hasar","Ranged damage while moving between targets with Moonfire","Mit Mondfeuer Fernkampfschaden auch in Bewegung"],["Moonkin Form bütün grubun Crit şansını artırır","Moonkin Form raises the critical strike chance of the whole party","Mondkingestalt erhöht die kritische Trefferchance der ganzen Gruppe"]],cons:[["Uzun büyüler; bölünürsen hasar kaybedersin","Long casts; interruptions cost you damage","Lange Zauber; Unterbrechungen kosten Schaden"],["Yalnızca Starfire atarsan manan çabuk biter","Mana runs out quickly if you only cast Starfire","Wer nur Sternenfeuer wirkt, hat schnell kein Mana mehr"]]},
 "druid:restoration":{pros:[["Zamana yayılan iyileştirmeler sen hareket ederken de sürer","Heals over time keep working while you move","Heilung über Zeit wirkt auch in Bewegung weiter"],["Rebirth savaş sırasında bir oyuncuyu kaldırır","Rebirth brings a player back during combat","Wiedergeburt holt einen Spieler im Kampf zurück"]],cons:[["Bir anda düşen canı toparlamak zordur","Weak at saving someone who drops suddenly","Plötzliche Schadensspitzen sind schwer zu heilen"],["Savaş dışında ölüleri kaldıran Revive 12. seviyede açılır","Revive, for use outside combat, only unlocks at level 12","Wiederbeleben, für außerhalb des Kampfes, gibt es erst ab Stufe 12"]]},
};
const mobility=["Travel Form","Dash","Aquatic Form","Teleport: Moonglade"];
export const keyAbilities:Record<string,string[]>={
 "druid:balance":["Wrath","Moonfire","Starfire","Hurricane","Faerie Fire","Barkskin","Entangling Roots",...mobility],
 "druid:restoration":["Rejuvenation","Regrowth","Healing Touch","Tranquility","Innervate","Rebirth","Remove Curse","Abolish Poison",...mobility],
 "druid:cat":["Claw","Rake","Rip","Shred","Ferocious Bite","Ravage","Pounce",...mobility],
 "druid:bear":["Growl","Maul","Swipe","Demoralizing Roar","Challenging Roar","Frenzied Regeneration",...mobility],
};
/** Forms a druid unlocks while leveling, shown on the class page. */
export const druidForms=["Bear Form","Aquatic Form","Cat Form","Travel Form","Dire Bear Form"];
