import {localizedPath,locales,type Locale} from "./i18n";
import {foreverHubId} from "./instance-pages";
import {wowName} from "./wow-names-de";

export type ClassSpec={slug:string;name:string;role:"DPS"|"Tank"|"Healer";key:string};
const spec=(slug:string,name:string,role:ClassSpec["role"],key=slug):ClassSpec=>({slug,name,role,key});
/** Every class guide. `key` is the guide's name in the rotation, stat and talent data. */
export const classGuides:Record<string,{name:string;color:string;specs:ClassSpec[]}>={
 druid:{name:"Druid",color:"#ff9b48",specs:[spec("balance","Balance","DPS"),spec("feral-cat","Feral Cat","DPS","cat"),spec("feral-bear","Feral Bear","Tank","bear"),spec("restoration","Restoration","Healer")]},
 hunter:{name:"Hunter",color:"#abd473",specs:[spec("beast-mastery","Beast Mastery","DPS"),spec("marksmanship","Marksmanship","DPS"),spec("survival","Survival","DPS")]},
 mage:{name:"Mage",color:"#69ccf0",specs:[spec("arcane","Arcane","DPS"),spec("fire","Fire","DPS"),spec("frost","Frost","DPS")]},
 paladin:{name:"Paladin",color:"#f58cba",specs:[spec("holy","Holy","Healer"),spec("protection","Protection","Tank"),spec("retribution","Retribution","DPS")]},
 priest:{name:"Priest",color:"#efefef",specs:[spec("discipline","Discipline","Healer"),spec("holy","Holy","Healer"),spec("shadow","Shadow","DPS")]},
 rogue:{name:"Rogue",color:"#fff06a",specs:[spec("assassination","Assassination","DPS"),spec("combat","Combat","DPS"),spec("subtlety","Subtlety","DPS")]},
 shaman:{name:"Shaman",color:"#65a6ff",specs:[spec("elemental","Elemental","DPS"),spec("enhancement","Enhancement","DPS"),spec("restoration","Restoration","Healer")]},
 warlock:{name:"Warlock",color:"#a797dc",specs:[spec("affliction","Affliction","DPS"),spec("demonology","Demonology","DPS"),spec("destruction","Destruction","DPS")]},
 warrior:{name:"Warrior",color:"#d2ab80",specs:[spec("arms","Arms","DPS"),spec("fury","Fury","DPS"),spec("protection","Protection","Tank")]}
};
export function findSpec(cls:string,slug:string){
 const guide=Object.hasOwn(classGuides,cls)?classGuides[cls]:undefined,found=guide?.specs.find(s=>s.slug===slug);
 return guide&&found?{guide,spec:found}:undefined;
}
export const classGuidePath=(locale:Locale,cls:string,slug:string)=>localizedPath(locale,"games","hub/"+foreverHubId+"/class/"+cls+"/"+slug);
export const classGuideLanguages=(cls:string,slug:string)=>Object.fromEntries(locales.map(l=>[l,classGuidePath(l,cls,slug)]));
export function classGuideSeo(locale:Locale,cls:string,slug:string){
 const found=findSpec(cls,slug);
 if(!found)return undefined;
 const name=found.spec.name+" "+wowName(found.guide.name,locale);
 return {name,title:{tr:`${name} Rehberi: Rotation, stat, talent | WoW Forever`,en:`${name} Guide: Rotation, stats, talents | WoW Forever`,de:`${name} Guide: Rotation, Werte, Talente | WoW Forever`}[locale],
  description:{tr:`WoW Forever ${name} rehberi: hangi yetenek önce kullanılır, hangi statlar önemli, her ekipman yuvasında ne aranır ve talentlar hangi sırayla alınır.`,en:`WoW Forever ${name} guide: which ability comes first, which stats matter, what to look for in every gear slot and the order to take talents in.`,de:`WoW Forever Guide für ${name}: welche Fähigkeit zuerst kommt, welche Werte zählen, worauf es bei jedem Ausrüstungsplatz ankommt und in welcher Reihenfolge ihr Talente nehmt.`}[locale]};
}
