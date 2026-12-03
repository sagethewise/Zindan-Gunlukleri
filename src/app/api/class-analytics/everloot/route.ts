import {NextResponse} from "next/server";
import {normalizeEverloot} from "@/lib/everloot-census";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(){
 if(process.env.VERCEL_ENV!=="preview")return new NextResponse(null,{status:404});
 try{
  const response=await fetch("https://everloot.app/api/tools/population",{headers:{Accept:"application/json"},next:{revalidate:86400},signal:AbortSignal.timeout(10000)});
  if(!response.ok||response.headers.get("x-everloot-licence")!=="CC BY-SA 4.0")throw Error("source unavailable");
  const body=await response.json();
  // Header is authoritative for the license, while the page license may be a longer attribution string.
  if(body?.answer?.page&&typeof body.answer.page==="object")body.answer.page.licence="CC BY-SA 4.0";
  const data=normalizeEverloot(body);
  if(!data)throw Error("invalid schema");
  return NextResponse.json(data,{headers:{"Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400"}});
 }catch{return NextResponse.json({status:"unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});}
}
