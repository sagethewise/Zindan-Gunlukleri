import {NextResponse} from "next/server";
import {readForeverHistory} from "@/lib/everloot-db";
export const dynamic="force-dynamic";
export async function GET(){
 try{const snapshots=await readForeverHistory();return NextResponse.json({gameVersion:"forever",snapshots},{headers:{"Cache-Control":"public, s-maxage=300, stale-while-revalidate=600"}});}
 catch{return NextResponse.json({status:"unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});}
}
