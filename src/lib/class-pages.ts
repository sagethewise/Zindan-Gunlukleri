import {localizedPath,locales,type Locale} from "./i18n";
import {foreverHubId} from "./instance-pages";
import {wowName} from "./wow-names-de";
import {treeName} from "./forever/class-names-de";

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
/** "Frost Mage"; German names the class first: "Magier (Frost)". */
export function specTitle(cls:string,spec:string,locale:Locale){return locale==="de"?wowName(cls,locale)+" ("+treeName(spec,locale)+")":spec+" "+cls}
/** Pages about a whole class; they share the address level of the specializations. */
export const classTopics=["talents","abilities","changes"] as const;
export type ClassTopic=typeof classTopics[number];
export const isClassTopic=(slug:string):slug is ClassTopic=>(classTopics as readonly string[]).includes(slug);

export const classIndexPath=(locale:Locale)=>localizedPath(locale,"games","hub/"+foreverHubId+"/class");
export const classPath=(locale:Locale,cls:string)=>classIndexPath(locale)+"/"+cls;
export const classGuidePath=(locale:Locale,cls:string,slug:string)=>classPath(locale,cls)+"/"+slug;
/** Every class address below the index, as [class] or [class, page]. */
export const classRoutes:string[][]=Object.entries(classGuides).flatMap(([cls,c])=>[[cls],...c.specs.map(s=>[cls,s.slug]),...classTopics.map(t=>[cls,t])]);
export const classLanguages=(route:string[]=[])=>Object.fromEntries(locales.map(l=>[l,[classIndexPath(l),...route].join("/")]));

export function classSeo(locale:Locale,cls?:string,slug?:string){
 const pick=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 if(!cls)return {name:pick("Sınıf rehberleri","Class guides","Klassen-Guides"),title:pick("Sınıf Rehberleri: 9 sınıf, 28 rol | WoW Forever","Class Guides: 9 classes, 28 roles | WoW Forever","Klassen-Guides: 9 Klassen, 28 Rollen | WoW Forever"),
  description:pick("WoW Forever sınıf rehberleri: her rol için rotation, stat önceliği ve talent sırası, ayrıca yetenekler, görevler, eğitmenler ve değişiklikler.","WoW Forever class guides: rotation, stat priority and talent order for every role, plus abilities, class quests, trainers and changes.","WoW Forever Klassen-Guides: Rotation, Attributpriorität und Talentreihenfolge für jede Rolle, dazu Fähigkeiten, Klassenquests, Lehrer und Änderungen.")};
 const guide=Object.hasOwn(classGuides,cls)?classGuides[cls]:undefined;
 if(!guide)return undefined;
 const c=wowName(guide.name,locale);
 if(!slug)return {name:c,title:pick(`${c} Rehberi: Irklar, görevler, eğitmenler | WoW Forever`,`${c} Guide: Races, quests, trainers | WoW Forever`,`${c} Guide: Völker, Quests, Lehrer | WoW Forever`),
  description:pick(`WoW Forever ${c} sınıfı: güçlü ve zayıf yönler, seçilebilir ırklar, sınıf görevleri, eğitmenlerin yeri ve her rolün rehberi.`,`The WoW Forever ${c}: strengths and weaknesses, available races, class quests, trainer locations and a guide for every role.`,`${c} in WoW Forever: Stärken und Schwächen, wählbare Völker, Klassenquests, Standorte der Lehrer und ein Guide für jede Rolle.`)};
 if(isClassTopic(slug)){
  const topic={
   talents:{name:pick("Talent ağaçları","Talent trees","Talentbäume"),description:pick(`WoW Forever ${c} talentlarının tamamı: üç ağaç, her rank’in etkisi, ön koşullar ve Forever’a yeni eklenenler.`,`Every WoW Forever ${c} talent: all three trees, what each rank does, prerequisites and the ones new in Forever.`,`Alle Talente für ${c} in WoW Forever: drei Bäume, die Wirkung jedes Rangs, Voraussetzungen und Neuheiten in Forever.`)},
   abilities:{name:pick("Yetenekleri","Abilities","Fähigkeiten"),description:pick(`WoW Forever ${c} yetenekleri: hangi seviyede açıldıkları, bütün rank’ler, en yüksek rank’in etkisi ve Forever’a yeni eklenenler.`,`WoW Forever ${c} abilities: the level each one unlocks, every rank, what the highest rank does and what is new in Forever.`,`Fähigkeiten für ${c} in WoW Forever: ab welcher Stufe es sie gibt, alle Ränge, die Wirkung des höchsten Rangs und Neuheiten.`)},
   changes:{name:pick("Değişiklikleri","Changes","Änderungen"),description:pick(`WoW Forever ${c} değişiklikleri: güçlendirilen, zayıflatılan, eklenen ve kaldırılan yetenekler, önceki ve yeni değerleriyle.`,`WoW Forever ${c} changes: abilities buffed, nerfed, added and removed, with the values before and after.`,`Änderungen für ${c} in WoW Forever: verstärkte, abgeschwächte, neue und entfernte Fähigkeiten mit alten und neuen Werten.`)}
  }[slug];
  const name=pick(c+" "+{talents:"talent ağaçları",abilities:"yetenekleri",changes:"değişiklikleri"}[slug],c+" "+topic.name.toLowerCase(),topic.name+" ("+c+")");
  return {name,title:name+" | WoW Forever",description:topic.description};
 }
 const found=findSpec(cls,slug);
 if(!found)return undefined;
 const name=specTitle(guide.name,found.spec.name,locale);
 return {name,title:pick(`${name} Rehberi: Rotation, stat, talent | WoW Forever`,`${name} Guide: Rotation, stats, talents | WoW Forever`,`${name}: Rotation, Werte, Talente | WoW Forever`),
  description:pick(`WoW Forever ${name} rehberi: hangi yetenek önce kullanılır, hangi statlar önemli, her ekipman yuvasında ne aranır ve talentlar hangi sırayla alınır.`,`WoW Forever ${name} guide: which ability comes first, which stats matter, what to look for in every gear slot and the order to take talents in.`,`WoW Forever Guide für ${name}: welche Fähigkeit zuerst kommt, welche Werte zählen, was auf jeden Ausrüstungsplatz gehört und die Talentreihenfolge.`)};
}
