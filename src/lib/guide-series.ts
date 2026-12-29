import {tagLabel} from "./tag-translations";
import type {Locale} from "./i18n";
import type {PostSummary} from "./types";

const builds=/^(barbarian|druid|necromancer|paladin|rogue|sorcerer|spiritborn|warlock)-.+-s16$/;
const professions=["alchemy","blacksmithing","enchanting","engineering","herbalism","leatherworking","mining","skinning","tailoring","cooking","first-aid","fishing"].map(p=>`wow-forever-${p}-guide`);

/** Every other guide of the same series: the season's builds of one class, or the WoW Forever professions. */
export function guideSeries(slug:string,posts:readonly PostSummary[],locale:Locale):{title:string;posts:PostSummary[]}|null{
 const pick=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const cls=builds.exec(slug)?.[1];
 if(cls){
  const others=posts.filter(p=>p.slug!==slug&&builds.exec(p.slug)?.[1]===cls);
  const english=cls[0].toUpperCase()+cls.slice(1),name=locale==="tr"?english:tagLabel(english,locale,["Diablo IV"]);
  return others.length?{title:pick(`Diğer ${name} build’leri`,`More ${name} builds`,`Weitere Builds: ${name}`),posts:others}:null;
 }
 if(!professions.includes(slug))return null;
 const others=professions.filter(p=>p!==slug).flatMap(p=>posts.find(x=>x.slug===p)??[]);
 return others.length?{title:pick("Diğer meslek rehberleri","Other profession guides","Weitere Berufe-Guides"),posts:others}:null;
}

/** A guide title without the part that every title of its series repeats. */
export const seriesLabel=(title:string)=>title.replace(/^Diablo IV[^:]*: /,"").replace(/: 1–300.*$/,"");

const everyClass=["wow-forever-leveling-class-analysis","wow-forever-endgame-class-outlook","wow-forever-class-population-december-2026"];
const armor={cloth:"wow-forever-tailoring-guide",leather:"wow-forever-leatherworking-guide",plate:"wow-forever-blacksmithing-guide"};
const crafted="wow-forever-crafted-raid-gear-professions-2026",hybrid="wow-forever-hybrid-class-comparison",pure="wow-forever-rogue-mage-warlock-analysis";
/** Guides worth reading next on each WoW Forever class page. */
export const classReading:Record<string,readonly string[]>={
 druid:[hybrid,armor.leather,crafted,...everyClass],
 hunter:["wow-forever-hunter-level-60-paradox",armor.leather,crafted,...everyClass],
 mage:[pure,armor.cloth,crafted,...everyClass],
 paladin:[hybrid,armor.plate,crafted,...everyClass],
 priest:[armor.cloth,crafted,...everyClass],
 rogue:["wow-forever-lockpicking-guide","wow-forever-poisons-guide",pure,armor.leather,crafted,...everyClass],
 shaman:[hybrid,armor.leather,crafted,...everyClass],
 warlock:[pure,armor.cloth,crafted,...everyClass],
 warrior:[armor.plate,crafted,...everyClass],
};
