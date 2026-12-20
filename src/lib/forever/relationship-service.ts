import wingDefinitions from "./instance-wings.json";
import {ArchiveUnavailable,createForeverRepository} from "./repository";
import {record,str,validId,envelope} from "./catalogue-validation";
const key=(v:unknown)=>typeof v==="string"&&/^[1-9]\d{0,8}$/.test(v);
const bounded=(v:unknown):v is unknown[]=>Array.isArray(v)&&v.length<=100;
const total=(v:unknown,n:number)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=n;
export function parseLoot(raw:unknown,id:number){
 const r=envelope(raw);
 if(r.itemId!==id||!bounded(r.rows)||!total(r.total,r.rows.length)||r.rows.some(v=>{
  const x=record(v);return !x||!key(x.instance_id)||!str(x.instance_name)||!["dungeon","raid"].includes(String(x.kind))||!["boss","trash","notable"].includes(String(x.scope))||x.scope==="boss"&&!str(x.boss)||!["wing","parent-unassigned","instance"].includes(String(x.wing_status))||(x.wing_status==="wing"?x.scope!=="boss"||!wingDefinitions.some(w=>w.slug===x.wing_slug&&w.parentName===x.instance_name):x.wing_slug!==null)
 }))throw new ArchiveUnavailable("Invalid loot archive");
 return r
}
const nullableText=(v:unknown)=>v===null||typeof v==="string";
function validSpellRefs(refs:unknown){
 return Array.isArray(refs)&&refs.length<=10&&refs.every(v=>{const x=record(v);return x&&validId(x.spellId)&&str(x.spellName)&&["matched","pending"].includes(String(x.spellStatus))&&nullableText(x.trigger)&&nullableText(x.triggerId)&&Array.isArray(x.classes)&&x.classes.length<=20&&x.classes.every(str)&&Array.isArray(x.recipes)&&x.recipes.length<=20&&x.recipes.every(v=>{const y=record(v);return x.spellStatus==="matched"&&x.triggerId==="6"&&y&&str(y.profession)&&str(y.name)})});
}
export function parseQuestLinks(raw:unknown,id:number){
 const r=envelope(raw);
 if(r.questId!==id||typeof r.exists!=="boolean"||!bounded(r.rewards)||!bounded(r.instances)||!total(r.rewardCount,r.rewards.length)||!r.exists&&(r.rewards.length||r.instances.length)||r.rewards.some(v=>{const x=record(v);return !x||!key(x.id)||!str(x.name)||x.spellRefs!==undefined&&!validSpellRefs(x.spellRefs)})||r.instances.some(v=>{const x=record(v);return !x||typeof x.slug!=="string"||!/^[a-z0-9-]{1,80}$/.test(x.slug)||!str(x.evidence)}))throw new ArchiveUnavailable("Invalid quest links archive");
 return r
}
export function createRelationshipService(repo=createForeverRepository()){
 return {loot:async(id:number)=>{if(!validId(id,100000000))throw new ArchiveUnavailable("Invalid item ID");return parseLoot(await repo.itemLoot(id),id)},quest:async(id:number)=>{if(!validId(id))throw new ArchiveUnavailable("Invalid quest ID");return parseQuestLinks(await repo.questLinks(id),id)}}
}
