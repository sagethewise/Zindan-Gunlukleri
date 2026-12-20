import {createForeverRepository,ArchiveUnavailable} from "./repository";
import {record,list,str,num,validId,envelope,validatePage,readPage} from "./catalogue-validation";
function identity(x:unknown){const r=record(x),name=str(r?.name);return r&&validId(r.id)&&name?{id:r.id,name}:null}
function standing(v:unknown){return typeof v==="number"&&Number.isInteger(v)&&v>=1&&v<=8?v:null}
export function createReputationService(repo=createForeverRepository()){
 async function page(after=0,limit=30,search:string|null=null){validatePage(after,limit,search);return readPage(await repo.reputationPage(after,limit,search),after,limit,v=>{const i=identity(v);return i?{...i,quests:num(record(v)?.quests)}:null})}
 async function detail(id:number){if(!validId(id))throw new ArchiveUnavailable("Invalid faction");const r=envelope(await repo.reputationDetail(id));if(r.faction===null)return {source:"supabase-archive",faction:null};const f=record(r.faction),i=identity(f);if(!f||!i||i.id!==id)throw new ArchiveUnavailable("Faction identity mismatch");
 return {source:"supabase-archive",faction:{...i,quests:list(f.quests).flatMap(x=>{const a=identity(x),r=record(x);return a&&r?[{...a,zone:str(r.zone),faction:str(r.faction),standing:standing(r.standing)}]:[]}),vendors:list(f.vendors).flatMap(x=>{const a=identity(x);return a?[{...a,zone:str(record(x)?.zone)}]:[]})}}}
 async function quest(id:number){if(!validId(id))throw new ArchiveUnavailable("Invalid quest");const a=envelope(await repo.questReputation(id));if(a.id!==id||!Array.isArray(a.requirements)||!Array.isArray(a.rewards))throw new ArchiveUnavailable("Quest identity mismatch");
 return {source:"supabase-archive",id,available:a.available===true,requirements:a.requirements.flatMap(x=>{const i=identity(x),r=record(x);return i&&r?[{...i,standing:standing(r.standing),source:str(r.source)}]:[]}),rewards:a.rewards.flatMap(x=>{const i=identity(x),r=record(x);return i&&r?[{...i,amount:num(r.amount),source:str(r.source)}]:[]})}}
 return {page,detail,quest};
}
export type QuestReputation=Awaited<ReturnType<ReturnType<typeof createReputationService>["quest"]>>;
export type ReputationDetail=NonNullable<Awaited<ReturnType<ReturnType<typeof createReputationService>["detail"]>>["faction"]>;
