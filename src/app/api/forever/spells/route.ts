import {NextRequest,NextResponse} from "next/server";
import {createSpellService,classSlugs} from "@/lib/forever/spell-service";
const fail=(status:number)=>NextResponse.json({error:"Spell archive unavailable"},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(req:NextRequest){const p=req.nextUrl.searchParams,id=p.get("id"),after=p.get("after")??"0",limit=p.get("limit")??"50",cls=p.get("class")||null,q=p.get("q");
 if(id!==null&&!/^[1-9]\d{0,8}$/.test(id)||!/^\d{1,9}$/.test(after)||!/^\d{1,3}$/.test(limit)||Number(limit)<1||Number(limit)>100||cls!==null&&!classSlugs.some(c=>c===cls)||(q?.length??0)>100)return fail(400);
 try{const s=createSpellService();return NextResponse.json(id!==null?await s.detail(Number(id)):await s.page(Number(after),Number(limit),q,cls),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"}})}catch{return fail(503)}
}
