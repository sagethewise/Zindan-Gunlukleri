import {NextRequest,NextResponse} from "next/server";
import {createReputationService} from "@/lib/forever/reputation-service";
export async function GET(req:NextRequest){const p=req.nextUrl.searchParams,id=p.get("id"),quest=p.get("quest"),after=p.get("after")??"0",limit=p.get("limit")??"30",q=p.get("q");
 if(id!==null&&!/^[1-9]\d{0,8}$/.test(id)||quest!==null&&!/^[1-9]\d{0,8}$/.test(quest)||id!==null&&quest!==null||!/^\d{1,9}$/.test(after)||!/^\d{1,3}$/.test(limit)||Number(limit)<1||Number(limit)>100||(q?.length??0)>100)return NextResponse.json({error:"Invalid query"},{status:400});
 try{const s=createReputationService();return NextResponse.json(quest!==null?await s.quest(Number(quest)):id!==null?await s.detail(Number(id)):await s.page(Number(after),Number(limit),q),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}})}catch{return NextResponse.json({error:"Reputation archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
