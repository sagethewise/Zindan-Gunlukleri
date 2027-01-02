import {currentSlug} from "./forever/instance-model";
import {allDungeonDefinitions,dungeons} from "./forever-dungeons";
import {localizedPath,locales,type Locale} from "./i18n";
import {wowName} from "./wow-names-de";

export type InstanceKind="dungeon"|"raid";
export const foreverHubId="world-of-warcraft-forever";
export const raidPages=[
 {slug:"barrow-deeps",name:"Barrow Deeps",players:10,bosses:8,zone:"Mount Hyjal"},
 {slug:"hyjal-summit",name:"Hyjal Summit",players:20,bosses:13,zone:"Mount Hyjal"},
 {slug:"onyxias-lair",name:"Onyxia’s Lair",players:40,bosses:1,zone:"Dustwallow Marsh"},
] as const;

/** Every dungeon and wing guide, lowest level first. */
export const dungeonPages=[...allDungeonDefinitions].sort((a,b)=>a.min-b.min||a.max-b.max||a.name.localeCompare(b.name));

export function isInstancePage(kind:InstanceKind,slug:string){
 return kind==="raid"?raidPages.some(r=>r.slug===slug):allDungeonDefinitions.some(d=>d.id===slug);
}
export function instancePath(locale:Locale,kind:InstanceKind,slug:string){
 return localizedPath(locale,"games","hub/"+foreverHubId+"/"+kind+"/"+slug);
}
/** New address of a part that no longer has a page of its own. */
export function mergedInstancePath(path:string):string|undefined{
 for(const l of locales){const base=instancePath(l,"dungeon",""),slug=path.startsWith(base)?path.slice(base.length).replace(/\/$/,""):"";if(currentSlug(slug)!==slug)return instancePath(l,"dungeon",currentSlug(slug))}
 return undefined;
}
/** Page of a dungeon, raid or wing found by its name or address part; an unknown name leads to the list. */
export function instancePathByName(locale:Locale,value:string){
 const key=(v:string)=>v.toLowerCase().replace(/^the[\s-]+/,"").replace(/[^a-z0-9]/g,""),wanted=key(currentSlug(value));
 const raid=raidPages.find(r=>key(r.slug)===wanted||key(r.name)===wanted),dungeon=allDungeonDefinitions.find(d=>key(d.id)===wanted||key(d.name)===wanted);
 return raid?instancePath(locale,"raid",raid.slug):dungeon?instancePath(locale,"dungeon",dungeon.id):instanceListPath(locale,"dungeon");
}
export function instanceLanguages(kind:InstanceKind,slug:string){
 return Object.fromEntries(locales.map(l=>[l,instancePath(l,kind,slug)]));
}
export function instanceListPath(locale:Locale,kind:InstanceKind){
 return localizedPath(locale,"games","hub/"+foreverHubId)+"?view="+kind+"-guides#articles";
}
/** Old shared addresses kept the guide in ?view=…&dungeon=…; returns the page that replaced it. */
export function legacyInstancePath(path:string,params:URLSearchParams):string|undefined{
 const locale=locales.find(l=>[foreverHubId,"world-of-warcraft"].some(id=>path===localizedPath(l,"games","hub/"+id)));
 if(!locale)return undefined;
 const kind=params.get("view")==="dungeon-guides"?"dungeon":params.get("view")==="raid-guides"?"raid":undefined;
 const slug=kind&&currentSlug(params.get(kind)??"");
 return kind&&slug&&isInstancePage(kind,slug)?instancePath(locale,kind,slug):undefined;
}
export function instancePageName(locale:Locale,kind:InstanceKind,slug:string){
 const name=kind==="raid"?raidPages.find(r=>r.slug===slug)?.name:allDungeonDefinitions.find(d=>d.id===slug)?.name;
 return name?wowName(name,locale):undefined;
}
export function instanceSeo(locale:Locale,kind:InstanceKind,slug:string):{title:string;description:string}|undefined{
 const name=instancePageName(locale,kind,slug);
 if(!name)return undefined;
 const pick=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const title=(tail:string,short:string)=>{const long=name+" "+tail;return long.length<=60?long:name+" "+short};
 if(kind==="raid"){
  const r=raidPages.find(x=>x.slug===slug)!;
  return {title:title(pick("Rehberi: Boss taktikleri ve loot | WoW Forever","Guide: Boss tactics and loot | WoW Forever","Guide: Boss-Taktiken und Beute | WoW Forever"),pick("Rehberi | WoW Forever","Guide | WoW Forever","Guide | WoW Forever")),
   description:pick(
    `WoW Forever ${name} raid rehberi: ${r.players} oyuncu, ${r.bosses} boss. Boss taktikleri, loot, giriş koşulları ve raid hazırlığı.`,
    `WoW Forever ${name} raid guide: ${r.players} players, ${r.bosses} ${r.bosses===1?"boss":"bosses"}. Boss tactics, loot, access and raid preparation.`,
    `WoW Forever Raid-Guide für ${name}: ${r.players} Spieler, ${r.bosses} ${r.bosses===1?"Boss":"Bosse"}. Boss-Taktiken, Beute, Zugang und Vorbereitung.`)};
 }
 const d=allDungeonDefinitions.find(x=>x.id===slug)!,zone=wowName(d.zone,locale);
 return {title:title(pick("Rehberi: Bosslar, loot ve görevler | WoW Forever","Guide: Bosses, loot and quests | WoW Forever","Guide: Bosse, Beute und Quests | WoW Forever"),pick("Rehberi | WoW Forever","Guide | WoW Forever","Guide | WoW Forever")),
  description:pick(
   `WoW Forever ${name} zindan rehberi: önerilen seviye ${d.min}–${d.max}, ${zone}. Boss taktikleri, loot, giriş yolu, görevler ve grup hazırlığı.`,
   `WoW Forever ${name} dungeon guide: recommended level ${d.min}–${d.max}, ${zone}. Boss strategies, loot, how to get there, quests and preparation.`,
   `WoW Forever Dungeon-Guide für ${name}: empfohlene Stufe ${d.min}–${d.max}, ${zone}. Bosse, Beute, Anreise, Quests und Vorbereitung.`)};
}
/** Neighbours by level (dungeons) or in order (raids), so each guide links on to others. */
export function relatedInstances(kind:InstanceKind,slug:string){
 if(kind==="raid")return raidPages.filter(r=>r.slug!==slug).map(r=>({kind:"raid" as const,slug:r.slug as string}));
 const own=allDungeonDefinitions.find(d=>d.id===slug);
 if(!own)return [];
 const family=(name:string)=>name.split(":")[0];
 return dungeons.filter(d=>d.id!==slug).sort((a,b)=>Number(family(b.name)===family(own.name))-Number(family(a.name)===family(own.name))||Math.abs(a.min-own.min)-Math.abs(b.min-own.min)||a.min-b.min).slice(0,4).sort((a,b)=>a.min-b.min).map(d=>({kind:"dungeon" as const,slug:d.id}));
}
