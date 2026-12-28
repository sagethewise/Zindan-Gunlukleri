import {createLootService} from "./loot-service";
import {createForeverRepository,ArchiveUnavailable} from "./repository";
import {matchInstance,guideSlugFor,wingLabel,isWing,type InstanceSummary,type InstanceDetail,type InstanceKind,type Guide,type InstanceBundle} from "./instance-model";
const record=(v:unknown):Record<string,unknown>|null=>v!==null&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:null;
const list=(v:unknown):unknown[]=>Array.isArray(v)?v:[];
const str=(v:unknown)=>typeof v==="string"&&v.trim()?v:null;
const num=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)?v:null;
const translations=(v:unknown):string[]|null=>Array.isArray(v)&&v.length===3&&v.every(x=>typeof x==="string")?v:null;
function archive(v:unknown){const r=record(v),meta=record(r?.meta);if(!r||r.reviewStatus!=="source-record"||!str(r.savedAt)||["identity-unverified","schema-unverified","pagination-mismatch"].includes(String(meta?.coverageStatus)))throw new ArchiveUnavailable("Invalid archive");return r}
function summary(v:unknown):InstanceSummary|null{
 const r=record(v),id=num(r?.id),name=str(r?.name),kind=r?.kind;
 if(!r||id===null||!Number.isSafeInteger(id)||id<=0||!name||(kind!=="dungeon"&&kind!=="raid"))return null;
 const range=list(r.levelRange),a=num(range[0]),b=num(range[1]);
 return {id,name,kind,players:num(r.players)||null,levelRange:a!==null&&b!==null&&a<=b?[a,b]:null,zones:Array.from(new Set(list(r.entrances).map(x=>str(record(x)?.zone)).filter((s):s is string=>!!s))),status:str(r.status)||"unknown",announced:r.announced===true};
}
function parseGuide(v:unknown,slug:string,kind:InstanceKind):Guide|null{
 if(!Array.isArray(v))throw new ArchiveUnavailable("Invalid guide response");
 if(v.length===0)return null;
 const r=record(v[0]),p=record(r?.payload);
 if(!r||r.slug!==slug||r.kind!==kind||!p||!str(r.name)||!str(r.updated_at))throw new ArchiveUnavailable("Unexpected guide");
 return {name:r.name as string,note:translations(p.note),prep:list(p.prep).map(translations).filter((x):x is string[]=>!!x),
 bosses:list(p.bosses).flatMap(x=>{const b=record(x),name=str(b?.name);return name?[{name,tip:translations(b?.tip),evidence:str(b?.evidence),wing:str(b?.wing)}]:[]}),
 quests:list(p.quests).flatMap(x=>{const q=record(x),name=str(q?.name);return name?[{id:num(q?.id),name,goal:translations(q?.goal),faction:str(q?.faction)}]:[]}),updatedAt:r.updated_at as string};
}
function detail(v:unknown,id:number):InstanceDetail{
 const r=archive(v),p=record(r.data),s=summary(p);
 if(!p||!s||s.id!==id||!Array.isArray(p.bosses)||!Array.isArray(p.trashLoot)||!Array.isArray(p.notableLoot))throw new ArchiveUnavailable("Invalid detail");
 const {bosses,loot}=createLootService().parse(p);
 return {...s,bosses,loot,entrances:list(p.entrances).flatMap(x=>{const e=record(x),zone=str(e?.zone);return zone?[{zone,x:num(e?.x),y:num(e?.y)}]:[]}),savedAt:r.savedAt as string,build:str(r.build)};
}
export function createInstanceService(repo=createForeverRepository()){
 async function catalogue(){const r=archive(await repo.instanceCatalogue());if(!Array.isArray(r.data))throw new ArchiveUnavailable("Invalid catalogue");const rows=r.data.map(summary);if(rows.some(x=>!x))throw new ArchiveUnavailable("Invalid catalogue entry");return rows as InstanceSummary[]}
 async function bundle(slug:string,name:string,kind:InstanceKind):Promise<InstanceBundle>{
  const guideSlug=guideSlugFor(slug);
  const [g,i]=await Promise.allSettled([repo.guide(guideSlug).then(v=>parseGuide(v,guideSlug,kind)),(async()=>{const candidate=matchInstance(await catalogue(),slug,name,kind);if(!candidate||candidate.status==="other"||(!candidate.announced&&!(kind==="raid"&&["barrow-deeps","hyjal-summit"].includes(slug))))return null;return detail(await repo.instanceDetail(candidate.id),candidate.id)})()]);
  let guide=g.status==="fulfilled"?g.value:null,instance=i.status==="fulfilled"?i.value:null;
  if(isWing(slug)){
   const wing=wingLabel(slug);
   // Lower/upper Blackrock already have separate published guides. Other parent guides have explicit wing labels.
   if(guide&&wing)guide={...guide,name,note:null,prep:[],quests:[],bosses:guide.bosses.filter(b=>b.wing===wing||b.wing==="Shared")};
   if(instance&&guide){const scoped=createLootService().forWing(instance,guide.bosses.map(b=>b.name));instance=scoped.bosses.length?{...scoped,name,players:null,levelRange:null,entrances:[]}:null;}
   else instance=null;
  }
  return {guide,instance,guideStatus:g.status==="rejected"?"unavailable":guide?"available":"missing",instanceStatus:i.status==="rejected"?"unavailable":instance?"available":"missing"};
 }
 return {catalogue,bundle};
}
