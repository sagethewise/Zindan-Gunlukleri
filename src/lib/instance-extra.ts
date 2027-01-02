import type {Locale} from "./i18n";
import {wingName,wowName} from "./wow-names-de";
import {bossTactic,dungeonTactics,raidBossTactic,raidMechanics,raidMechanicsBySlug,wingTactics,type LocalText,type TacticRole,type TrashTarget} from "./forever/guides/dungeon-tactics";
import {interiorMap,isDrawnMap,mapBucket} from "./forever/guides/interior-maps";
import {questPreparation} from "./forever/guides/quest-preparation";
import {questNotes,questsAtEntrance,questsInside,questsOnTheWay} from "./forever/guides/quest-notes";
import saved from "./forever/guides/quest-chains.json";

export type SavedQuest={id:number;name:string;side:string;minLevel:number;where:string;
 /** Only for quests outside the dungeon whose details are saved: what to do, and who takes it if someone else does. */
 objectives?:string[];turnIn?:string};
/** One step holds several quests when each side has its own, or when any of them opens the next step. */
export type SavedChain={steps:number[][];choice:number[];classic:number[]};
export type InstanceQuest={id:number;name:string;level:number|null;requiredLevel:number|null;side:string;zone:string|null;npc:string;where:string;turnIn:string;objectives:string[]};
export type Preparation={quests:number[];bosses:string[];title:string;warning:string;intro:string;map?:{src:string;title:string;note:string};
 steps:{questId?:number;title:string;npcs:string;where:string;text:string;item?:{id:number;name:string};optional?:{text:string;questId:number;questName:string}}[]};
export type InstanceExtra={
 /** One entry per part of the dungeon; `part` is set only where a page has several. */
 trash:{part:string|null;pull:string;rows:{name:string;kind:TrashTarget["kind"];tested:boolean;tip:string}[]}[];
 roles:Record<string,{role:TacticRole;tip:string}[]>;mechanics:Record<string,{section:string;summary:string;rows:{name:string;text:string}[]}>;
 /** Quests of this dungeon, the quests their chains pass through, and the chains by the quest they belong to. */
 instanceQuests:InstanceQuest[];quests:Record<number,SavedQuest>;chains:Record<number,SavedChain>;
 /** Quests done inside this dungeon, those of them whose goal is just outside the portal, follow-ups that help on the way there, and what a quest does not tell you itself. */
 inside:number[];atEntrance:number[];onTheWay:number[];notes:Record<number,string>;raid:boolean;
 preparation:Preparation[];interior:{path:string;drawn:boolean}|null};

type Row=[name:string,side:string,minLevel:number,npc:string,zone:string,x?:number,y?:number];
type Detail=[level:number,end:[npc:string,zone:string,x?:number,y?:number]|[],objectives:string[]];
const rows=saved.quests as unknown as Record<string,Row>,details=saved.details as unknown as Record<string,Detail>;
const chains=saved.chains as Record<string,{steps:(number|number[])[];choice?:number[];classic?:number[]}>;
const instances=saved.instances as Record<string,number[]>,access=saved.access as Record<string,number[]>;
const place=(...parts:(string|undefined)[])=>parts.filter(Boolean).join(" · ");
const spot=(locale:Locale,zone:string|undefined,x?:number,y?:number)=>place(zone&&wowName(zone,locale),x!==undefined?x+", "+y:undefined);

const raidSlugs=["barrow-deeps","hyjal-summit","onyxias-lair"];

/** Bosses whose tactics are written by hand; the other two raids keep theirs in RaidGuides. */
export const raidBossNames=(slug:string)=>raidMechanicsBySlug[slug]?.map(b=>b.boss)??[];

/** Everything a dungeon or raid page shows beyond the shared guide, in one language, so the browser receives only its own page's text. */
export function instanceExtra(slug:string,bossNames:string[],locale:Locale):InstanceExtra{
 // The Dalaran guide keeps its own boss list, so its tactics bring the names.
 const bosses=bossNames.length?bossNames:dungeonTactics.find(d=>d.slug===slug)?.bosses.map(b=>b.boss)??[];
 const lang=locale==="tr"?0:locale==="en"?1:2,local=(v:LocalText)=>v[lang];
 const parts=wingTactics(slug),map=interiorMap(slug),own=instances[slug]??[];
 const ownChains=Object.fromEntries([...own,...(access[slug]??[])].flatMap(id=>{const c=chains[id];return c?[[id,{steps:c.steps.map(s=>Array.isArray(s)?s:[s]),choice:c.choice??[],classic:c.classic??[]}]]:[]}));
 const used=new Set(Object.values(ownChains).flatMap(c=>c.steps.flat()));
 return {
  trash:parts.map(w=>({part:parts.length>1?wingName(w.wing,locale):null,pull:local(w.pull),rows:w.trash.map(x=>({name:x.name,kind:x.kind,tested:Boolean(x.tested),tip:local(x.tip)}))})),
  roles:Object.fromEntries(bosses.flatMap(name=>{const found=raidBossTactic(slug,name)??bossTactic(name);return found?[[name,found.roles.map(r=>({role:r.role,tip:local(r.tip)}))]]:[]})),
  mechanics:Object.fromEntries(bosses.flatMap(name=>{const found=raidMechanics(slug,name);return found?[[name,{section:local(found.section),summary:local(found.summary),rows:found.mechanics.map(m=>({name:m.name,text:local(m.tip)}))}]]:[]})),
  instanceQuests:own.map(id=>{const [name,side,minLevel,npc,zone,x,y]=rows[id],[level,end,objectives]=details[id];return {id,name,side,level:level||null,requiredLevel:minLevel||null,zone:zone||null,npc,where:spot(locale,zone,x,y),turnIn:end.length?place(end[0],spot(locale,end[1],end[2],end[3])):"",objectives}}),
  quests:Object.fromEntries([...used].map(id=>{const [name,side,minLevel,npc,zone,x,y]=rows[id];const detail=own.includes(id)?undefined:details[id],end=detail?.[1]??[];
   return [id,{id,name,side,minLevel,where:place(npc,spot(locale,zone,x,y)),objectives:detail?.[2],turnIn:end.length&&end[0]!==npc?place(end[0],spot(locale,end[1],end[2],end[3])):undefined}]})),
  chains:ownChains,
  inside:questsInside(slug,own),atEntrance:questsAtEntrance.filter(id=>own.includes(id)),onTheWay:questsOnTheWay.filter(id=>used.has(id)),raid:raidSlugs.includes(slug),
  notes:Object.fromEntries([...new Set([...own,...used])].flatMap(id=>questNotes[id]?[[id,local(questNotes[id])]]:[])),
  preparation:questPreparation.filter(g=>g.quests.some(id=>own.includes(id))).map(g=>({quests:g.quests,bosses:g.bosses,title:local(g.title),warning:local(g.warning),intro:local(g.intro),
   map:g.map&&{src:mapBucket+g.map.file+".webp",title:local(g.map.title),note:local(g.map.note)},
   steps:g.steps.map(s=>({questId:s.questId,title:local(s.title),npcs:s.npcs?.join(", ")??"",where:place(s.place,s.zone&&wowName(s.zone,locale),s.coordinates?.join(", ")),text:local(s.text),
    item:s.itemId?{id:s.itemId,name:s.itemName??""}:undefined,optional:s.optional&&{text:local(s.optional.text),questId:s.optional.questId,questName:s.optional.questName}}))})),
  interior:map?{path:map,drawn:isDrawnMap(slug)}:null};
}
