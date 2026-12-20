import {ArchiveUnavailable,createForeverRepository} from "./repository";
import {record,str,validId,envelope} from "./catalogue-validation";
const slugValid=(v:unknown):v is string=>typeof v==="string"&&/^[a-z0-9-]{1,80}$/.test(v);
const validLink=(v:unknown)=>{const a=record(v);return a&&validId(a.id)&&str(a.relation)&&str(a.name)};
const allowed=(a:unknown,list:string[])=>typeof a==="string"&&list.includes(a);
export function parseInstanceAccess(raw:unknown,slug:string){
 const r=envelope(raw);
 if(r.slug!==slug||!Array.isArray(r.rows)||r.rows.length>100)throw new ArchiveUnavailable("Invalid instance access archive");
 const keys=new Set<string>();
 for(const v of r.rows){
  const a=record(v);
  if(!a||!slugValid(a.key)||keys.has(a.key)||!allowed(a.scope,["initial-entry","alternate-entrance","internal-progression","preparation","reward"])||!allowed(a.requirement,["required","not-announced","unverified","optional","related"])||!allowed(a.kind,["attunement","key","quest","class-quest","reputation"])||!allowed(a.faction,["alliance","horde","both"])||!allowed(a.evidence,["published-guide","editorial-guide","classic-reference"])||a.evidence==="classic-reference"&&a.requirement==="required"||!Array.isArray(a.classes)||a.classes.some(c=>!slugValid(c))||!Array.isArray(a.note)||a.note.length!==3||a.note.some(n=>!str(n))||!str(a.sourceRef)||!str(a.reviewedOn))throw new ArchiveUnavailable("Invalid access row");
  if(a.quest!==null){const q=record(a.quest),c=record(q?.chain);if(!q||!validId(q.id)||!str(q.name)||!allowed(q.status,["detailed","indexed"])||!Array.isArray(c?.previous)||!Array.isArray(c?.next)||[...c.previous,...c.next].some(l=>!validLink(l)))throw new ArchiveUnavailable("Invalid quest anchor")}
  if(a.item!==null){const i=record(a.item);if(!i||typeof i.id!=="string"||!/^[1-9]\d{0,8}$/.test(i.id)||!str(i.name))throw new ArchiveUnavailable("Invalid item anchor")}
  keys.add(a.key);
 }
 return r;
}
export function createInstanceAccessService(repo=createForeverRepository()){
 return async(slug:string)=>{if(!slugValid(slug))throw new ArchiveUnavailable("Invalid instance slug");return parseInstanceAccess(await repo.instanceAccess(slug),slug)}
}
