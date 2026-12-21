import {CLASSES,PROFESSIONS} from "./character-journey.mjs";
type Page={rows:unknown[];next:number|null;partial:boolean};
const id=(v:unknown):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>0&&v<=999999999;
const SIZE=100;
async function read(everpath:boolean,route:string,params:Record<string,string|number|boolean>,signal:AbortSignal){
 const query=new URLSearchParams(Object.entries(params).map(([k,v])=>[k,String(v)]));
 const {path,body}=everpath?{path:"/__everpath/"+route,body:JSON.stringify(params)}:{path:route+"?"+query,body:undefined};
 const r=await fetch(path,{...(body?{method:"POST",headers:{"Content-Type":"application/json"},body}:{}),signal});
 if(!r.ok)throw Error("Archive unavailable");return record(await r.json());
}
const record=(v:unknown):Record<string,unknown>=>{if(!v||typeof v!=="object"||Array.isArray(v))throw Error("Invalid archive object");return v as Record<string,unknown>};
function page(value:Record<string,unknown>,after:number,identifier:(row:Record<string,unknown>)=>unknown):Page{
 if(value?.source!=="supabase-archive"||!Array.isArray(value.rows)||value.rows.length>SIZE||value.rows.map(record).some((r,i,rows)=>!id(identifier(r))||Number(identifier(r))<=(i?Number(identifier(rows[i-1])):after)))throw Error("Invalid archive page");
 const next=value.nextAfter;if(next!==null&&(!id(next)||next!==identifier(record(value.rows.at(-1)))))throw Error("Invalid cursor");
 return {rows:value.rows,next:value.rows.length===SIZE?next:null,partial:false};
}
export async function loadSpells(ep:boolean,cls:string,after:number,signal:AbortSignal):Promise<Page>{
 if(!CLASSES.includes(cls))throw Error("Invalid class");
 return page(await read(ep,ep?"spell-catalogue":"/api/forever/spells",{class:cls,after,limit:SIZE},signal),after,r=>r?.spell_id??r?.id);
}
export async function loadRecipes(ep:boolean,profession:string,after:number,signal:AbortSignal):Promise<Page>{
 if(!Object.hasOwn(PROFESSIONS,profession))throw Error("Invalid profession");
 if(ep)return page(await read(true,"profession-recipe-catalogue",{profession,after,limit:SIZE},signal),after,r=>r?.recipe_id);
 // Recipe finder can return an editorial snapshot on failure; never use it for DB-first recommendations.
 const r=await read(false,"/api/recipe-finder",{profession,offset:after,limit:SIZE},signal);
 if(r?.mode!=="supabase"||!Array.isArray(r.recipes)||r.recipes.length>SIZE||typeof r.total!=="number"||!Number.isSafeInteger(r.total)||r.total<after+r.recipes.length||r.recipes.map(record).some(v=>!id(v.id)||v.professionSlug!==profession))throw Error("Database recipe archive unavailable");
 return {rows:r.recipes,next:r.recipes.length&&after+r.recipes.length<r.total?after+r.recipes.length:null,partial:false};
}
export async function loadQuestLeads(ep:boolean,kind:"class"|"profession",slug:string,signal:AbortSignal):Promise<Page>{
 if(kind==="class"?!CLASSES.includes(slug):!Object.hasOwn(PROFESSIONS,slug))throw Error("Invalid journey");
 const r=await read(ep,ep?"journey-quests":"/api/forever/journey",{kind,slug},signal);
 if(r?.source!=="supabase-archive"||r.kind!==kind||r.slug!==slug||r.valid!==true||!Array.isArray(r.rows)||r.rows.length>250||typeof r.total!=="number"||!Number.isSafeInteger(r.total)||r.total<r.rows.length||r.rows.map(record).some(v=>!id(v.id)))throw Error("Invalid journey archive");
 return {rows:r.rows,next:null,partial:r.total>r.rows.length};
}
export async function loadGraph(ep:boolean,root:number,signal:AbortSignal):Promise<Page>{
 if(!id(root))throw Error("Invalid quest ID");
 const r=await read(ep,ep?"quest-catalogue-detail":"/api/forever/quests",ep?{id:root,graph:true}:{id:root,graph:1},signal);
 if(r?.source!=="supabase-archive"||r.rootId!==root||typeof r.exists!=="boolean"||typeof r.truncated!=="boolean"||!Array.isArray(r.nodes)||r.nodes.length>160||!Array.isArray(r.edges)||r.edges.length>600)throw Error("Invalid graph archive");
 return {rows:[r],next:null,partial:r.truncated};
}
