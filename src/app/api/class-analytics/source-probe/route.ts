import {NextResponse} from "next/server";

const endpoint="https://everloot.app/api/tools/population";
export const runtime="nodejs";
export const dynamic="force-dynamic";

// Preview-only diagnostic: do not publish unvalidated upstream data or text.
function shape(value:unknown,depth=0):unknown{
 if(value===null)return "null";
 if(depth>=5)return Array.isArray(value)?"array":typeof value;
 if(Array.isArray(value))return {length:value.length,items:value.length?shape(value[0],depth+1):null};
 if(typeof value==="object")return Object.fromEntries(Object.entries(value as Record<string,unknown>).slice(0,50).map(([key,v])=>[key,shape(v,depth+1)]));
 return typeof value;
}
function object(value:unknown):Record<string,unknown>|null{
 return value!==null&&typeof value==="object"&&!Array.isArray(value)?value as Record<string,unknown>:null;
}
export async function GET(){
 if(process.env.VERCEL_ENV!=="preview")return new NextResponse(null,{status:404});
 const checkedAt=new Date().toISOString();
 try{
  const response=await fetch(endpoint,{headers:{Accept:"application/json"},next:{revalidate:3600},signal:AbortSignal.timeout(10000)});
  const info={source:"Everloot contributors",endpoint,licence:response.headers.get("x-everloot-licence"),credit:response.headers.get("x-everloot-credit"),checkedAt,upstreamStatus:response.status};
  if(!response.ok)return NextResponse.json({...info,status:"upstream_error"},{status:502});
  const body:unknown=await response.json();
  const root=object(body);
  const payload=object(root?.answer)??object(root?.structuredContent)??object(object(root?.result)?.structuredContent);
  const metadata=payload?{connected:typeof payload.connected==="boolean"?payload.connected:null,dataAsOf:typeof payload.dataAsOf==="string"?payload.dataAsOf:null,pagePresent:!!object(payload.page)}:null;
  const page=object(payload?.page);
  const safeLabel=(v:unknown)=>typeof v==="string"&&v.length<=120?v:null;
  const safeNumber=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>=0?v:null;
  const cells=Array.isArray(page?.cells)?page.cells.slice(0,500).map(object).filter((cell):cell is Record<string,unknown>=>cell!==null).map(cell=>({slice:safeLabel(cell.slice),faction:safeLabel(cell.faction),label:safeLabel(cell.label),count:safeNumber(cell.count),share:safeNumber(cell.share)})):[];
  const aggregates=page?{scope:object(page.scope),window:object(page.window),characters:safeNumber(page.characters),installs:safeNumber(page.installs),rule:object(page.rule),cells}:null;
  return NextResponse.json({...info,status:payload?"schema_review_required":"unexpected_schema",metadata,aggregates,shape:shape(body)},{headers:{"Cache-Control":"private, no-store"}});
 }catch{
  return NextResponse.json({source:"Everloot contributors",endpoint,checkedAt,status:"unavailable"},{status:503});
 }
}
