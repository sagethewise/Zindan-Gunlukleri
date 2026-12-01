import "server-only";
import {previewEnabled,referenceTables,referenceEntries,referenceSelect} from "./forge-preview-catalog";
import type {CatalogEntry,Kind} from "./forge-catalog";
export async function loadPreviewReferences(kinds?:readonly Kind[]):Promise<{entries:CatalogEntry[];unavailable:boolean}>{
 if(!previewEnabled(process.env.VERCEL_ENV))return {entries:[],unavailable:false};
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)return {entries:[],unavailable:true};
 const tables=referenceTables.filter(t=>!kinds||kinds.includes(t.kind));
 const batches=await Promise.all(tables.map(async table=>{
  try{
   const endpoint=new URL("/rest/v1/"+table.table,url);
   endpoint.searchParams.set("select",referenceSelect(table));endpoint.searchParams.set("order","id.asc");endpoint.searchParams.set("limit","1000");
   const response=await fetch(endpoint,{headers:{apikey:key,Authorization:"Bearer "+key},cache:"no-store",signal:AbortSignal.timeout(8000)});
   if(!response.ok)return null;
   return referenceEntries(table,await response.json());
  }catch{return null;}
 }));
 const entries=batches.flatMap(rows=>rows??[]);
 return {entries,unavailable:!entries.length||batches.some(rows=>rows===null)};
}
