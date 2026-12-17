import {NextRequest,NextResponse} from "next/server";
import snapshot from "@/data/everpath-recipe-snapshot.json";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest){
 const q=request.nextUrl.searchParams,params=new URLSearchParams();
 for(const key of ["q","profession","faction","source","offset","limit"]){const v=q.get(key);if(v)params.set(key,v.slice(0,100))}
 try{
  const response=await fetch("https://everpath.zindangunlukleri.com/__everpath/recipe-catalog?"+params,{next:{revalidate:600},signal:AbortSignal.timeout(3500)});
  if(response.ok&&response.headers.get("content-type")?.includes("application/json")){const body=await response.json();if(body?.schemaVersion===1&&body.catalogCount>0&&Array.isArray(body.recipes)&&Array.isArray(body.professions))return NextResponse.json({...body,mode:"shared"},{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}})}
 }catch{/* canonical endpoint is not yet deployed or unavailable; use generated snapshot */}
 const query=(params.get("q")||"").toLowerCase(),profession=params.get("profession"),faction=params.get("faction"),source=params.get("source"),offset=Math.max(0,Math.min(10000,Math.trunc(Number(params.get("offset"))||0))),limit=Math.max(1,Math.min(100,Math.trunc(Number(params.get("limit"))||20)));
 const rows=snapshot.recipes.filter(r=>(!profession||r.profession===profession)&&(!query||[r.name,...r.reagents.map(m=>m.name),...r.sources.flatMap(s=>[s.npc,s.zone,s.location])].join(" ").toLowerCase().includes(query))&&(!source||(source==="known"&&r.sources.length>0)||(source==="unknown"&&!r.sources.length)||r.sources.some(s=>s.currency===source))&&(!faction||r.sources.some(s=>s.faction===faction||s.faction==="Neutral")));
 return NextResponse.json({schemaVersion:1,mode:"snapshot",upstreamCommit:snapshot.upstreamCommit,importedAt:snapshot.importedAt,sourceCount:snapshot.sourceCount,catalogCount:snapshot.catalogCount,professions:snapshot.professions,total:rows.length,recipes:rows.slice(offset,offset+limit)},{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}});
}