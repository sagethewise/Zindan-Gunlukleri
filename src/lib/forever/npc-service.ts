import {createForeverRepository,ArchiveUnavailable} from "./repository";
import {record,list,str,num,validId,envelope,validatePage,readPage} from "./catalogue-validation";
const observed=(v:unknown)=>typeof v==="boolean"?v:null;
export type NpcRow={id:number;name:string;roles:string[]};
const identity=(v:unknown)=>{const r=record(v),name=str(r?.name);return r&&validId(r.id)&&name?{id:r.id,name}:null};
function row(v:unknown):NpcRow|null{const i=identity(v),r=record(v);return i&&r?{...i,roles:list(r.roles).filter((x):x is string=>typeof x==="string"&&["creatures","vendors","quest"].includes(x))}:null}
const coords=(x:unknown)=>typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=100?x:null;
export function createNpcService(repo=createForeverRepository()){
 async function page(after=0,limit=30,search:string|null=null){validatePage(after,limit,search);return readPage(await repo.npcPage(after,limit,search),after,limit,row)}
 async function detail(id:number){if(!validId(id))throw new ArchiveUnavailable("Invalid NPC ID");const a=envelope(await repo.npcDetail(id));if(a.npc===null)return {source:"supabase-archive",npc:null};const n=record(a.npc),i=identity(n);if(!n||!i||i.id!==id)throw new ArchiveUnavailable("NPC identity mismatch");
 return {source:"supabase-archive",npc:{...i,title:str(n.title),faction:str(n.faction),minLevel:num(n.minLevel),maxLevel:num(n.maxLevel),vendor:n.vendor===true,locations:list(n.locations).flatMap(v=>{const r=record(v),zone=str(r?.zone),instance=str(r?.instance);return r&&(zone||instance)?[{zone,x:instance?null:coords(r.x),y:instance?null:coords(r.y),instance,seenInForever:observed(r.seenInForever)}]:[]}),quests:list(n.quests).flatMap(v=>{const r=record(v),q=identity(v);return q&&r&&(r.kind==="start"||r.kind==="end")?[{...q,kind:r.kind}]:[]}),drops:list(n.drops).flatMap(v=>{const i=identity(v);return i?[{...i,source:str(record(v)?.source)}]:[]})}};
 }
 return {page,detail};
}
export type NpcDetail=NonNullable<Awaited<ReturnType<ReturnType<typeof createNpcService>["detail"]>>["npc"]>;
export function createVendorService(repo=createForeverRepository()){
 async function inventory(id:number,offset=0,limit=30){if(!validId(id)||!Number.isSafeInteger(offset)||offset<0||offset>10000||!Number.isSafeInteger(limit)||limit<1||limit>100)throw new ArchiveUnavailable("Invalid inventory query");const a=envelope(await repo.vendorInventory(id,offset,limit));if(a.vendor===null)return {source:"supabase-archive",vendor:null};const v=record(a.vendor),i=identity(v);if(!v||!i||i.id!==id||typeof v.total!=="number"||!Number.isSafeInteger(v.total)||v.total<0||!Array.isArray(v.items)||v.items.length>limit)throw new ArchiveUnavailable("Invalid inventory");
 const amount=(v:unknown)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0?v:null;
 return {source:"supabase-archive",vendor:{...i,zone:str(v.zone),faction:str(v.faction),checkedAt:str(v.checkedAt),reputationFaction:str(v.reputationFaction),inventoryAvailable:v.inventoryAvailable===true,total:v.total,nextOffset:offset+limit<v.total?offset+limit:null,items:v.items.flatMap(x=>{const r=record(x),i=identity(x);return i&&r?[{...i,price:amount(r.price),pricePerItem:amount(r.pricePerItem),stack:amount(r.stack),limited:observed(r.limited),seenInForever:observed(r.seenInForever),costs:list(r.costs).flatMap(c=>{const r=record(c),name=str(r?.name),n=amount(r?.amount);return name&&n!==null?[{name,amount:n}]:[]})}]:[]})}};
 }return {inventory};
}
export type VendorDetail=NonNullable<Awaited<ReturnType<ReturnType<typeof createVendorService>["inventory"]>>["vendor"]>;
export function createTrainerService(repo=createForeverRepository()){
 async function recipes(id:number){if(!validId(id))throw new ArchiveUnavailable("Invalid trainer ID");const a=envelope(await repo.trainerRecipes(id));if(a.id!==id||typeof a.total!=="number"||!Number.isSafeInteger(a.total)||a.total<0||!Array.isArray(a.recipes)||a.recipes.length>500)throw new ArchiveUnavailable("Trainer identity mismatch");
 return {source:"supabase-archive",id,total:a.total,recipes:a.recipes.flatMap(v=>{const r=record(v),i=identity(v),profession=str(r?.profession);return i&&r&&profession?[{...i,profession,skill:num(r.skill),skillSource:str(r.skillSource),spellStatus:str(r.spellStatus),seenInForever:r.seenInForever===true,trainerEvidence:r.trainerEvidence===true}]:[]})};
 }return {recipes};
}
export type TrainerResult=Awaited<ReturnType<ReturnType<typeof createTrainerService>["recipes"]>>;
