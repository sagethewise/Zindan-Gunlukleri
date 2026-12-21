import {NextRequest,NextResponse} from "next/server";
import {createProfessionService,professionNames} from "@/lib/forever/profession-service";
import snapshot from "@/data/everpath-recipe-snapshot.json";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest){
 const q=request.nextUrl.searchParams,params=new URLSearchParams();
 for(const key of ["q","profession","faction","source","offset","limit"]){const v=q.get(key);if(v)params.set(key,v.slice(0,100))}
 const selectedProfession=(params.get("profession")||"").trim().toLowerCase().replace(/\s+/g,"-");
 if(selectedProfession&&!Object.hasOwn(professionNames,selectedProfession)||!["","Alliance","Horde","Neutral"].includes(params.get("faction")||"")||!["","known","unknown","favor","copper","other"].includes(params.get("source")||""))return NextResponse.json({error:"Invalid filter"},{status:400});
 if(selectedProfession)params.set("profession",professionNames[selectedProfession]);
 const offsetValue=params.get("offset")||"0",limitValue=params.get("limit")||"20";
 if(!/^\d{1,5}$/.test(offsetValue)||Number(offsetValue)>10000||!/^\d{1,3}$/.test(limitValue)||Number(limitValue)<1||Number(limitValue)>100)return NextResponse.json({error:"Invalid pagination"},{status:400});
 try{
  const result=await createProfessionService().finder({profession:params.get("profession")||"",query:params.get("q")||"",faction:params.get("faction")||"",source:params.get("source")||"",offset:Number(offsetValue),limit:Number(limitValue)});
  return NextResponse.json(result,{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}});
 }catch{/* DB unavailable: keep explicitly labelled local snapshot, never call Everpath. */}
 const query=(params.get("q")||"").toLowerCase(),profession=params.get("profession"),faction=params.get("faction"),source=params.get("source"),offset=Math.max(0,Math.min(10000,Math.trunc(Number(params.get("offset"))||0))),limit=Math.max(1,Math.min(100,Math.trunc(Number(params.get("limit"))||20)));
 const rows=snapshot.recipes.filter(r=>(!profession||r.profession===profession)&&(!query||[r.name,...r.reagents.map(m=>m.name),...r.sources.flatMap(s=>[s.npc,s.zone,s.location])].join(" ").toLowerCase().includes(query))&&(!source||(source==="known"&&r.sources.length>0)||(source==="unknown"&&!r.sources.length)||r.sources.some(s=>s.currency===source))&&(!faction||r.sources.some(s=>s.faction===faction||s.faction==="Neutral")));
 return NextResponse.json({schemaVersion:1,mode:"snapshot",upstreamCommit:snapshot.upstreamCommit,importedAt:snapshot.importedAt,sourceCount:snapshot.sourceCount,catalogCount:snapshot.catalogCount,professions:snapshot.professions,total:rows.length,recipes:rows.slice(offset,offset+limit)},{headers:{"Cache-Control":"public, max-age=0, s-maxage=60"}});
}