import {ArchiveUnavailable} from "./repository";
export const record=(v:unknown):Record<string,unknown>|null=>v!==null&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:null;
export const list=(v:unknown):unknown[]=>Array.isArray(v)?v:[];
export const str=(v:unknown)=>typeof v==="string"&&v.trim()?v:null;
export const num=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)?v:null;
export const validId=(v:unknown,max=999999999):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>0&&v<=max;
export function envelope(v:unknown){const r=record(v);if(r?.source!=="supabase-archive")throw new ArchiveUnavailable("Invalid archive");return r}
export function validatePage(after:number,limit:number,search:string|null){if(!(after===0||validId(after))||!Number.isSafeInteger(limit)||limit<1||limit>100||search!==null&&(typeof search!=="string"||search.length>100))throw new ArchiveUnavailable("Invalid catalogue query");}
export function readPage<T extends {id:number}>(v:unknown,after:number,limit:number,parse:(v:unknown)=>T|null){const r=envelope(v),rows=list(r.rows).map(parse),next=r.nextAfter;if(!Array.isArray(r.rows)||rows.some(x=>!x)||rows.length>limit||rows.some((x,i)=>x!.id<=(i?rows[i-1]!.id:after))||next!==null&&(!validId(next)||next!==rows.at(-1)?.id))throw new ArchiveUnavailable("Invalid catalogue page");return {source:"supabase-archive" as const,rows:rows as T[],nextAfter:next as number|null};}
