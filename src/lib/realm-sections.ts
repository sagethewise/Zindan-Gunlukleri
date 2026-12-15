import type {Locale} from "./i18n";
const sections:Record<string,[string,string,string,string][]>={
 "harry-potter":[["houses","Hogwarts binaları","Hogwarts houses","Hogwarts-Häuser"],["powers","Güçler ve kurumlar","Powers and institutions","Mächte und Institutionen"]],
 "lord-of-the-rings":[["peoples","Halklar","Peoples","Völker"],["houses","Hanedanlar ve soylar","Houses and lineages","Häuser und Geschlechter"],["powers","Güçler ve krallıklar","Powers and realms","Mächte und Reiche"]],
 "frieren":[["encyclopedia","Yolculuğun izleri","Traces of the journey","Spuren der Reise"]],
 "black-clover":[["encyclopedia","Büyü dünyası","World of magic","Welt der Magie"]],
 "delicious-in-dungeon":[["encyclopedia","Zindan ve yaratıklar","Dungeon and creatures","Dungeon und Kreaturen"]],
 "warcraft":[["powers","Topluluklar","Factions","Gruppierungen"],["atlas","Azeroth’un bölgeleri","Regions of Azeroth","Regionen Azeroths"]],
};
export function realmSections(world:string,locale:Locale){const index={tr:1,en:2,de:3}[locale] as 1|2|3;return (sections[world]??[]).map(row=>({key:row[0],label:row[index]}))}
