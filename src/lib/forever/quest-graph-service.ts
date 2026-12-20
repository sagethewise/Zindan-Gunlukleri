import {ArchiveUnavailable,createForeverRepository} from "./repository";
import {record,str,validId,envelope} from "./catalogue-validation";
const depth=(v:unknown)=>v===null||typeof v==="number"&&Number.isSafeInteger(v)&&v>=0&&v<=16;
const count=(v:unknown,min:number)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=min;
const status=(v:unknown)=>typeof v==="string"&&["detailed","indexed","reference","not-implemented"].includes(v);
export function parseQuestGraph(raw:unknown,rootId:number){
 const r=envelope(raw);
 if(r.rootId!==rootId||typeof r.exists!=="boolean"||typeof r.truncated!=="boolean"||r.depthLimit!==16||r.nodeLimit!==160||r.edgeLimit!==600||!Array.isArray(r.nodes)||r.nodes.length>160||!Array.isArray(r.edges)||r.edges.length>600||!count(r.nodeCount,r.nodes.length)||!count(r.edgeCount,r.edges.length)||!count(r.referenceCount,0)||!count(r.indexedCount,0))throw new ArchiveUnavailable("Invalid quest graph archive");
 const nodes=new Map<number,Record<string,unknown>>();
 for(const v of r.nodes){
  const n=record(v);if(!n||!validId(n.id)||nodes.has(n.id)||!str(n.name)||!status(n.status)||!depth(n.previousDepth)||!depth(n.nextDepth)||n.previousDepth===null&&n.nextDepth===null||!Array.isArray(n.classes)||n.classes.some(c=>!str(c)))throw new ArchiveUnavailable("Invalid quest graph node");nodes.set(n.id,n)
 }
 const root=nodes.get(rootId);
 if(r.exists?(!root||!["indexed","detailed"].includes(String(root.status))||root.previousDepth!==0||root.nextDepth!==0):r.nodes.length||r.edges.length)throw new ArchiveUnavailable("Invalid graph root");
 const all=[...nodes.values()];
 if(r.referenceCount!==all.filter(n=>["reference","not-implemented"].includes(String(n.status))).length||r.indexedCount!==all.filter(n=>n.status==="indexed").length||!r.truncated&&(r.nodeCount!==r.nodes.length||r.edgeCount!==r.edges.length))throw new ArchiveUnavailable("Invalid graph coverage");
 for(const v of r.edges){
  const e=record(v);if(!e||!validId(e.fromId)||!validId(e.toId)||!nodes.has(e.fromId)||!nodes.has(e.toId)||e.fromId===e.toId||e.direction!=="previous"&&e.direction!=="next"||e.reportedBy!==(e.direction==="previous"?e.toId:e.fromId)||!str(e.relation)||e.source!==null&&typeof e.source!=="string"||nodes.get(e.reportedBy as number)?.[e.direction==="previous"?"previousDepth":"nextDepth"]===null)throw new ArchiveUnavailable("Invalid graph edge");
 }
 return r;
}
export function createQuestGraphService(repo=createForeverRepository()){
 return async(id:number)=>{if(!validId(id))throw new ArchiveUnavailable("Invalid quest ID");return parseQuestGraph(await repo.questGraph(id),id)}
}
