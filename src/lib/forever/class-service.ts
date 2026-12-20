import {createForeverRepository,ArchiveUnavailable} from "./repository";
import {record,list,str,num,validId,envelope} from "./catalogue-validation";
import {classSlugs} from "./spell-service";
export function createClassService(repo=createForeverRepository()){
 async function journal(cls:string){
  if(!classSlugs.some(c=>c===cls))throw new ArchiveUnavailable("Invalid class");
  const r=envelope(await repo.classJournal(cls));if(r.class!==cls||!Array.isArray(r.rows)||!Array.isArray(r.trainers)||!Array.isArray(r.quests))throw new ArchiveUnavailable("Class identity mismatch");
  const rows=r.rows.flatMap(x=>{const a=record(x),name=str(a?.name),status=str(a?.status);return a&&validId(a.id)&&name&&status&&(a.kind==="ability"||a.kind==="talent")?[{id:a.id,name,kind:a.kind,status,level:a.kind==="ability"?num(a.level):null,learned:a.kind==="ability"?str(a.learned):null,tree:str(a.tree)}]:[]});
  const ids=new Set(rows.filter(x=>x.kind==="ability"&&x.learned==="trainer").map(x=>x.id));
  const trainers=r.trainers.flatMap(x=>{const a=record(x);if(!a||!validId(a.id))return [];const spells=list(a.spells).filter((s):s is number=>validId(s)&&ids.has(s));const contacts=list(a.contacts).flatMap(v=>{const c=record(v),name=str(c?.name),zone=str(c?.zone);return c&&name&&zone?[{name,zone,side:str(c.side),x:num(c.x),y:num(c.y),build:str(c.build)}]:[]});return spells.length&&contacts.length?[{id:a.id,spells,contacts,source:str(a.source),license:str(a.license)}]:[]});
  const quests=r.quests.flatMap(x=>{const a=record(x),name=str(a?.name);return a&&validId(a.id)&&name?[{id:a.id,name,level:num(a.level),faction:str(a.faction),source:str(a.source)}]:[]});
  return {source:"supabase-archive",class:cls,rows,trainers,quests};
 }return {journal};
}
export type ClassJournal=Awaited<ReturnType<ReturnType<typeof createClassService>["journal"]>>;
