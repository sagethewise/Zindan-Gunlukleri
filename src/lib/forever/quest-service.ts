import {isChainOnly} from "./instance-quest-scope";
import {createForeverRepository,ArchiveUnavailable} from "./repository";
import {record,list,str,num,validId,envelope,validatePage,readPage} from "./catalogue-validation";
import type {QuestRow,QuestLink,QuestLocation,QuestDetail} from "./catalogue-model";
function row(v:unknown):QuestRow|null{const r=record(v),name=str(r?.name),status=str(r?.status);if(!r||!validId(r.id)||!name||!status||!["indexed","detailed"].includes(status))return null;return {id:r.id,name,status,zone:str(r.zone),side:str(r.side),level:num(r.level),requiredLevel:num(r.requiredLevel),...(str(r.evidence)?{evidence:r.evidence as string}:{})}}
function links(v:unknown):QuestLink[]{if(!Array.isArray(v))throw new ArchiveUnavailable("Invalid chain");return v.map(x=>{const r=record(x),relation=str(r?.relation);if(!r||!validId(r.id)||!relation)throw new ArchiveUnavailable("Invalid chain link");return {id:r.id,name:str(r.name),relation,source:str(r.source)}})}
const coordinate=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=100?v:null;
function locations(v:unknown):QuestLocation[]{return list(v).flatMap(x=>{const r=record(x),name=str(r?.name),c=record(r?.coordinates);return r&&name?[{id:validId(r.id)?r.id:null,name,zone:str(r.zone),instance:str(r.instance),type:str(r.type),x:str(r.instance)?null:coordinate(c?.x),y:str(r.instance)?null:coordinate(c?.y),source:str(r.source)}]:[]})}
export function createQuestService(repo=createForeverRepository()){
 async function page(after=0,limit=50,search:string|null=null){validatePage(after,limit,search);return readPage(await repo.questPage(after,limit,search?.trim()||null),after,limit,row)}
 async function instance(slug:string){const r=envelope(await repo.instanceQuests(slug)),rows=list(r.rows).map(row);if(r.slug!==slug||!Array.isArray(r.rows)||rows.some(x=>!x))throw new ArchiveUnavailable("Invalid instance quest response");return {source:"supabase-archive",slug,rows:(rows as QuestRow[]).filter(q=>!isChainOnly(slug,q))}}
 async function detail(id:number,includeLocations=false):Promise<{source:string;quest:QuestDetail|null}>{if(!validId(id))throw new ArchiveUnavailable("Invalid quest");const r=envelope(await repo.questChain(id));if(r.quest===null)return {source:"supabase-archive",quest:null};const q=row(r.quest),c=record(record(r.quest)?.chain);if(!q||q.id!==id||!c)throw new ArchiveUnavailable("Invalid quest");const result:QuestDetail={...q,chain:{previous:links(c.previous),next:links(c.next)},starts:[],ends:[],detailAvailable:false};
 if(includeLocations){try{const d=record(await repo.questDetail(id)),full=record(d?.quest);if(full?.id===id&&str(d?.savedAt)&&str(full.name)===q.name){result.starts=locations(full.starts);result.ends=locations(full.ends);result.detailAvailable=true}}catch{/* catalogue still usable */}}
 return {source:"supabase-archive",quest:result}}
 return {page,instance,detail};
}
