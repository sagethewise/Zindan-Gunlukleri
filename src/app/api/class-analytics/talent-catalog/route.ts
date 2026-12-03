import {NextResponse} from "next/server";
import {normalizeTalentCatalog} from "@/lib/talents-forever";
import fallback from "@/lib/talents-forever-summary.json";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(){
 try{
  const response=await fetch("https://talentsforever.com/data.json",{headers:{Accept:"application/json"},next:{revalidate:86400},signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error("Source unavailable");
  const body=await response.text();if(body.length>4000000)throw Error("Unexpected response size");
  const catalog=normalizeTalentCatalog(JSON.parse(body));
  if(!catalog||catalog.generated<fallback.generated)throw Error("Invalid or older catalog");
  return NextResponse.json({gameVersion:"forever",status:"connected",catalog},{headers:{"Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400"}});
 }catch{return NextResponse.json({gameVersion:"forever",status:"archived",catalog:fallback},{headers:{"Cache-Control":"public, s-maxage=300"}});}
}
