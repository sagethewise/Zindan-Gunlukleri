import {createForeverRepository,ArchiveUnavailable} from "./repository";
import {record,list,str,num,validId,envelope,validatePage,readPage} from "./catalogue-validation";
import type {ItemRow,ItemDetail,ItemRecipeLink,ItemAcquisition} from "./catalogue-model";
function row(v:unknown):ItemRow|null{const r=record(v),name=str(r?.name);if(!r||!validId(r.id,100000000)||!name)return null;return {id:r.id,name,quality:str(r.quality),category:str(r.category),detailed:r.detailed===true}}
const canonicalId=(v:unknown)=>{const n=typeof v==="string"&&/^[1-9]\d{0,8}$/.test(v)?Number(v):v;return validId(n)?n:null};
const evidence={vendor:["vendor_listing"],gathering:["gathering_reference","catch_observation"],addon:["loot_window_context"]} as const;
const professions=new Set(["herbalism","mining","skinning","fishing"]);
export function createItemService(repo=createForeverRepository()){
 async function page(after=0,limit=50,search:string|null=null){validatePage(after,limit,search);return readPage(await repo.itemPage(after,limit,search?.trim()||null),after,limit,row)}
 async function detail(id:number):Promise<{source:string;item:ItemDetail|null}>{if(!validId(id,100000000))throw new ArchiveUnavailable("Invalid item");const r=envelope(await repo.itemDetail(id));if(r.item===null)return {source:"supabase-archive",item:null};const item=record(r.item),q=row(item);if(!item||!q||q.id!==id)throw new ArchiveUnavailable("Invalid item");
 const result:ItemDetail={...q,detailed:true,subclass:str(item.subclass),itemLevel:num(item.itemLevel),requiredLevel:num(item.requiredLevel),armor:null,speed:null,slot:null,stats:[],spells:[],quests:list(r.quests).flatMap(x=>{const a=record(x),name=str(a?.name);return a&&validId(a.id)&&name?[{id:a.id,name}]:[]}),recipes:list(r.recipes).flatMap((x):ItemRecipeLink[]=>{const a=record(x),id=canonicalId(a?.recipe_id),name=str(a?.recipe_name),profession=str(a?.profession),role=a?.role,quantity=num(a?.quantity);return id&&name&&profession&&/^[a-z-]{1,30}$/.test(profession)&&(role==="output"||role==="reagent")?[{id,name,profession,role,quantity:quantity!==null&&Number.isSafeInteger(quantity)&&quantity>0?quantity:null}]:[]}).slice(0,100),recipeCount:0,creatures:list(r.creatures).flatMap(x=>{const a=record(x),id=canonicalId(a?.id),name=str(a?.name);return id&&name?[{id,name}]:[]}).slice(0,100),statsAvailable:false,build:str(item.build)};
 result.recipeCount=typeof r.recipeCount==="number"&&Number.isSafeInteger(r.recipeCount)&&r.recipeCount>=result.recipes.length?r.recipeCount:result.recipes.length;
 const linked=list(r.spells).flatMap(x=>{const a=record(x),id=canonicalId(a?.id);return id?[{id,trigger:str(a?.trigger)}]:[]});
 result.spells=linked;
 try{const raw=record(await repo.itemStats(id)),p=record(raw?.data),meta=record(raw?.meta);if(raw?.reviewStatus==="source-record"&&str(raw.savedAt)&&p?.id===id&&str(p.name)===q.name&&p.hiddenInClient!==true&&!["identity-unverified","schema-unverified","pagination-mismatch"].includes(String(meta?.coverageStatus))){result.armor=num(p.armor);result.speed=num(p.speed);result.slot=str(p.inventoryType);result.stats=list(p.stats).flatMap(x=>{const a=record(x),name=str(a?.stat),value=num(a?.value);return name&&value!==null?[{name,value}]:[]});const effects=list(p.effects).flatMap(x=>{const a=record(x);return a&&validId(a.spellId)?[{id:a.spellId,trigger:str(a.trigger)}]:[]});result.spells=[...effects,...linked.filter(s=>!effects.some(e=>e.id===s.id))];result.statsAvailable=true}}catch{/* basic catalogue remains available */}
 return {source:"supabase-archive",item:result}}
 async function sources(id:number){
  if(!validId(id,100000000))throw new ArchiveUnavailable("Invalid item");
  const r=envelope(await repo.itemSources(id)),item=record(r.item),name=str(item?.name);
  if(!name||canonicalId(item?.id)!==id)return {source:"supabase-archive",item:null,sources:[]};
  if(!Array.isArray(r.sources))throw new ArchiveUnavailable("Invalid source list");
  const sources=r.sources.flatMap((x):ItemAcquisition[]=>{const a=record(x),kind=a?.kind,ev=str(a?.evidence),name=str(a?.name),zone=str(a?.zone),profession=str(a?.profession);
   if((kind!=="vendor"&&kind!=="gathering"&&kind!=="addon")||!ev||!(evidence[kind] as readonly string[]).includes(ev)||!name||!zone)return [];
   return [{kind,evidence:ev,name:name.slice(0,180),zone:zone.slice(0,180),profession:profession&&professions.has(profession)?profession:null,sourceId:canonicalId(a?.source_id)}]
  }).slice(0,36);
  return {source:"supabase-archive",item:{id,name,quality:str(item?.quality)},sources}
 }
 return {page,detail,sources};
}
