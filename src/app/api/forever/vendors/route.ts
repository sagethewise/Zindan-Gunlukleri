import {NextRequest,NextResponse} from "next/server";
import {createVendorService} from "@/lib/forever/npc-service";
export async function GET(req:NextRequest){const p=req.nextUrl.searchParams,id=p.get("id")??"",offset=p.get("offset")??"0",limit=p.get("limit")??"30";
 if(!/^[1-9]\d{0,8}$/.test(id)||!/^\d{1,5}$/.test(offset)||Number(offset)>10000||!/^\d{1,3}$/.test(limit)||Number(limit)<1||Number(limit)>100)return NextResponse.json({error:"Invalid query"},{status:400});
 try{return NextResponse.json(await createVendorService().inventory(Number(id),Number(offset),Number(limit)),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}})}catch{return NextResponse.json({error:"Vendor archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
