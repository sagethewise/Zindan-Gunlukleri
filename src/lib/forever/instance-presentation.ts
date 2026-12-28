import type {QuestRow} from "./catalogue-model";
type MappedQuest=QuestRow&{npc?:string;where?:string;turnIn?:string;objectives?:string[]};
import type {InstanceDetail,LootRow} from "./instance-model";
import type {DungeonDetail} from "../dungeon-details";

import {guideQuestIdentities} from "./instance-quest-identities";
import {isChainOnly,normalizeName} from "./instance-quest-scope";
export {isChainOnly,normalizeName,followupsFor} from "./instance-quest-scope";
type GuideQuest=DungeonDetail["quests"][number];
type GuideLoot=DungeonDetail["loot"][number]&{id?:number};
const side=(s:string|null)=>s?.toLowerCase()??"";
export function mergeInstanceQuests(slug:string,editorial:GuideQuest[],mapped:MappedQuest[]):GuideQuest[]{
 // Only exact instance links returned by the instance endpoint; never follow graph edges.
 const valid=mapped.filter(q=>q.evidence==="editorial-reference"&&!isChainOnly(slug,q));
 const retained=editorial.filter(q=>!isChainOnly(slug,q)).flatMap(q=>{
  if(q.id!=null)return [q];
  const identities=guideQuestIdentities(slug,q.name,q.faction);
  return identities.length?identities.map(x=>({...q,id:x.id,faction:identities.length>1?(x.side==="alliance"?"Alliance":x.side==="horde"?"Horde":q.faction):q.faction} as GuideQuest)):[q];
 });
 const used=new Set<number>();
 const merged=retained.map(q=>{
  const candidates=valid.filter(v=>q.id!=null?v.id===q.id:normalizeName(v.name)===normalizeName(q.name)&&(!v.side||["both","neutral","unknown"].includes(side(q.faction))||side(v.side)===side(q.faction)));
  const match=candidates.length===1?candidates[0]:undefined;
  if(!match)return q;
  used.add(match.id);
  return {...q,id:match.id,level:match.level??q.level,minLevel:match.requiredLevel??q.minLevel};
 });
 const extra:GuideQuest[]=valid.filter(q=>!used.has(q.id)&&!retained.some(e=>e.id===q.id||normalizeName(e.name)===normalizeName(q.name)&&(!q.side||side(e.faction)===side(q.side)))).map(q=>({
  id:q.id,name:q.name,level:q.level,minLevel:q.requiredLevel,
  faction:side(q.side)==="alliance"?"Alliance":side(q.side)==="horde"?"Horde":side(q.side)==="neutral"||side(q.side)==="both"?"Both":"Unknown",
  npc:q.npc||"—",where:q.where||q.zone||"—",turnIn:q.turnIn||undefined,
  goal:q.objectives?.length?[q.objectives.join(", "),q.objectives.join(", "),q.objectives.join(", ")]:["Hedef kaydı henüz yok; ayrıntılar için görev sayfasına bak.","No objective recorded yet; see the quest page for details.","Noch kein Ziel erfasst; Details auf der Questseite."],
  source:"Supabase · editorial-reference"
 }));
 return [...merged,...extra];
}
const lootKey=(name:string,boss:string|null)=>normalizeName(name)+"|"+normalizeName(boss??"");
const archiveKey=(r:LootRow)=>r.id+"|"+normalizeName(r.boss??"")+"|"+r.scope;
const priority=(r:LootRow)=>r.source==="seen"?3:r.source==="classic"?2:1;
export function uniqueArchiveLoot(rows:LootRow[]):LootRow[]{
 const selected=new Map<string,LootRow>();
 for(const r of rows){const key=archiveKey(r),old=selected.get(key);if(!old||priority(r)>priority(old))selected.set(key,r)}
 return [...selected.values()];
}
export function mergeInstanceLoot(editorial:GuideLoot[],archive:LootRow[]):GuideLoot[]{
 const data=uniqueArchiveLoot(archive),used=new Set<string>();
 const convert=(q:LootRow):GuideLoot=>({id:q.id,name:q.name,boss:q.boss??"",sample:q.timesSeen!=null?String(q.timesSeen)+(q.dropChanceKills!=null?"/"+q.dropChanceKills:""):"",slot:q.slot??undefined,requiredLevel:q.requiredLevel??undefined,type:q.source==="seen"?"seen":q.source==="classic"?"classic":"archive",source:q.source});
 const merged=editorial.map(e=>{const key=lootKey(e.name,e.boss),candidates=data.filter(q=>lootKey(q.name,q.boss)===key&&(e.id===undefined||q.id===e.id)),q=candidates.length===1?candidates[0]:undefined;if(!q)return e;used.add(archiveKey(q));const a=convert(q);if(e.type==="seen"&&a.type!=="seen")return {...e,id:a.id,slot:e.slot??a.slot,requiredLevel:e.requiredLevel??a.requiredLevel};return {...e,...a,slot:a.slot??e.slot,requiredLevel:a.requiredLevel??e.requiredLevel,sample:a.sample||e.sample}});
 return [...merged,...data.filter(q=>!used.has(archiveKey(q))).map(convert)];
}
export function mergeDungeonArchive(d:DungeonDetail,instance:InstanceDetail|null,mapped:MappedQuest[]):Omit<DungeonDetail,"loot">&{loot:GuideLoot[]}{
 return {...d,quests:mergeInstanceQuests(d.id,d.quests,mapped),loot:mergeInstanceLoot(d.loot,instance?.loot??[])};
}
