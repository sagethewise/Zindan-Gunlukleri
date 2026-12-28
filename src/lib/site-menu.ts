import {localizedPath,universeLabels,universePaths,type Locale} from "./i18n";

export type MenuLink={label:string;href:string;note?:string;badge?:string};
export type MenuPanel={id:"games"|"realms";label:string;root:string;title:string;text:string;feature:{title:string;text:string;cta:string;href:string};groups:{title:string;links:MenuLink[]}[];quick:MenuLink[]};
/** The wide header panels. Kept apart from game-hubs.ts, whose story lists are too large for the browser bundle; tests check the addresses against it. */
export function menuPanels(locale:Locale):MenuPanel[]{
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],realms=universePaths[locale],names=universeLabels[locale];
 const games=localizedPath(locale,"games"),hub=(id:string)=>games+"/hub/"+id,realm=(id:string)=>realms+"/hub/"+id;
 const forever=hub("world-of-warcraft-forever"),view=(v:string)=>forever+"?view="+v+"#articles";
 return [{
  id:"games",label:t("Oyunlar","Games","Spiele"),root:games,
  title:t("Oyununu seç","Pick your game","Wähle dein Spiel"),
  text:t("Rehberler, build’ler ve haberler her oyunun kendi sayfasında toplanır.","Guides, builds and news are gathered on each game’s own page.","Guides, Builds und News findest du gesammelt auf der Seite jedes Spiels."),
  feature:{title:t("WoW Forever’a yeni mi başlıyorsun?","New to WoW Forever?","Neu in WoW Forever?"),text:t("Dokuz sınıfı ve rollerini karşılaştır, sana uyanı seç.","Compare the nine classes and their roles, then choose yours.","Vergleiche die neun Klassen und ihre Rollen und wähle deine."),cta:t("Sınıf rehberleri","Class guides","Klassen-Guides"),href:forever+"/class"},
  groups:[
   {title:"World of Warcraft",links:[{label:"WoW Forever",href:forever,note:t("Rehberler, haberler, istatistikler","Guides, news, statistics","Guides, News, Statistiken"),badge:t("Öne çıkan","Featured","Im Fokus")},{label:"WoW Retail",href:hub("world-of-warcraft-retail"),note:"Midnight"},{label:"WoW Classic",href:hub("world-of-warcraft-classic"),note:"Burning Crusade"}]},
   {title:t("WoW Forever rehberleri","WoW Forever guides","WoW Forever-Guides"),links:[{label:t("Sınıflar","Classes","Klassen"),href:forever+"/class",note:t("Talent, stat ve görevler","Talents, stats and quests","Talente, Werte und Quests")},{label:t("Dungeon’lar","Dungeons","Dungeons"),href:view("dungeon-guides"),note:t("Haritalar, boss’lar, görev zincirleri","Maps, bosses, quest chains","Karten, Bosse, Questreihen")},{label:t("Raid’ler","Raids","Schlachtzüge"),href:view("raid-guides")},{label:t("Meslekler","Professions","Berufe"),href:games+"/wow-forever-professions-starter-guide"}]},
   {title:"Diablo",links:[{label:"Diablo IV",href:hub("diablo-iv"),note:t("Build’ler ve sezonlar","Builds and seasons","Builds und Saisons")},{label:"Diablo V",href:hub("diablo-v"),note:t("Duyurular","Announcements","Ankündigungen")}]},
   {title:"Dungeons & Dragons",links:[{label:"Baldur’s Gate 3",href:hub("baldurs-gate-3")},{label:"Dungeons & Dragons",href:hub("dungeons-dragons"),note:t("Masaüstü","Tabletop","Pen & Paper")}]},
   {title:t("Diğer RPG’ler","More RPGs","Weitere RPGs"),links:[{label:"Path of Exile",href:hub("path-of-exile")},{label:"The Elder Scrolls",href:hub("elder-scrolls")},{label:"Divinity",href:hub("divinity")}]},
   {title:t("Kart ve masaüstü","Cards and tabletop","Karten und Pen & Paper"),links:[{label:"Magic: The Gathering",href:hub("magic-the-gathering")},{label:"World of Darkness",href:hub("world-of-darkness")}]}],
  quick:[{label:t("Tüm oyunlar","All games","Alle Spiele"),href:games},{label:t("WoW Forever haberleri","WoW Forever news","WoW Forever-News"),href:view("news")},{label:t("Tüm World of Warcraft","All World of Warcraft","Alles zu World of Warcraft"),href:hub("world-of-warcraft")}]
 },{
  id:"realms",label:names[0],root:realms,
  title:t("Hikâyelerin dünyasına gir","Step into the stories","Tauch in die Geschichten ein"),
  text:t("Kitapların, filmlerin ve anime’lerin karakterleri, olayları ve incelemeleri.","Characters, events and reviews from books, films and anime.","Figuren, Ereignisse und Rezensionen aus Büchern, Filmen und Anime."),
  feature:{title:t("Nereden başlamalı?","Where to start?","Wo anfangen?"),text:t("Her diyarı kısaca tanıtıyoruz, sana uyanı seç.","A short introduction to every realm helps you choose.","Eine kurze Einführung in jede Welt hilft dir bei der Wahl."),cta:t("Diyarlara göz at","Browse the realms","Welten ansehen"),href:realms},
  groups:[
   {title:names[1],links:[{label:"Dune",href:realm("bilimkurgu/dune")},{label:"Star Wars",href:realm("bilimkurgu/star-wars")}]},
   {title:names[2],links:[{label:t("Hogwarts Dünyası","The World of Hogwarts","Die Welt von Hogwarts"),href:realm("fantastik/harry-potter"),note:"Harry Potter"},{label:t("Orta Dünya","Middle-earth","Mittelerde"),href:realm("fantastik/lord-of-the-rings"),note:"The Lord of the Rings"}]},
   {title:names[3],links:[{label:"Frieren",href:realm("anime/frieren")},{label:"Black Clover",href:realm("anime/black-clover")},{label:"Delicious in Dungeon",href:realm("anime/delicious-in-dungeon")}]}],
  quick:[names[1],names[2],names[3]].map((label,i)=>({label,href:realm(["bilimkurgu","fantastik","anime"][i])}))
 }];
}
