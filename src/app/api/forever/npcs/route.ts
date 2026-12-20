import {NextRequest,NextResponse} from "next/server";
import {createNpcService} from "@/lib/forever/npc-service";
export async function GET(req:NextRequest){const p=req.nextUrl.searchParams,id=p.get("id"),after=p.get("after")??"0",limit=p.get("limit")??"30",q=p.get("q");
 if(id!==null&&!/^[1-9]\d{0,8}$/.test(id)||!/^\d{1,9}$/.test(after)||!/^\d{1,3}$/.test(limit)||Number(limit)<1||Number(limit)>100||(q?.length??0)>100)return NextResponse.json({error:"Invalid query"},{status:400});
 try{const s=createNpcService();return NextResponse.json(id!==null?await s.detail(Number(id)):await s.page(Number(after),Number(limit),q),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}})}catch{return NextResponse.json({error:"NPC archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
