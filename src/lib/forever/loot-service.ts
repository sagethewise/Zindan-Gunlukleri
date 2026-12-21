import type {LootRow} from "./instance-model";
import {record,list,str,num,validId} from "./catalogue-validation";
export function createLootService(){
 function parse(payload:Record<string,unknown>){
  const loot:LootRow[]=[],seen=new Set<string>();
  function add(rows:unknown,boss:string|null,scope:"boss"|"trash"|"notable",encounterId:number|null=null){
   for(const x of list(rows)){const q=record(x),id=q?.itemId,name=str(q?.name);if(!validId(id,100000000)||!name)continue;
    const source=str(q?.source)||"unknown",key=[id,encounterId??boss,scope,source].join(":");if(seen.has(key))continue;seen.add(key);
    loot.push({id,name,boss,encounterId,scope,slot:str(q?.slot),quality:str(q?.quality),source,itemLevel:num(q?.itemLevel),requiredLevel:num(q?.requiredLevel),timesSeen:num(q?.timesSeen),dropChanceKills:num(q?.dropChanceKills),dropChancePercent:source==="seen"?num(q?.dropChancePercent):null});
   }
  }
  const bosses=list(payload.bosses).flatMap(x=>{const b=record(x),name=str(b?.name);if(!name)return [];add(b?.loot??b?.items,name,"boss",validId(b?.encounterId)?b.encounterId:null);return [name]});add(payload.trashLoot,null,"trash");add(payload.notableLoot,null,"notable");return {bosses,loot}
 }
 function forWing<T extends {bosses:string[];loot:LootRow[]}>(instance:T,bossNames:string[]):T{
  // Exact canonical names only. Unassigned trash/notable rows lack wing evidence.
  const names=new Set(bossNames.map(x=>x.trim().toLowerCase())),bosses=instance.bosses.filter(b=>names.has(b.trim().toLowerCase()));
  const selected=new Set(bosses);return {...instance,bosses,loot:instance.loot.filter(r=>r.scope==="boss"&&r.boss!==null&&selected.has(r.boss))};
 }
 return {parse,forWing};
}
