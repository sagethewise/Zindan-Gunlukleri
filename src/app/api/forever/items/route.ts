import {createRelationshipService} from "@/lib/forever/relationship-service";
import {NextRequest,NextResponse} from "next/server";
import {createItemService} from "@/lib/forever/item-service";
const headers={"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"};
const fail=(status:number)=>NextResponse.json({error:"Item archive unavailable"},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(req:NextRequest){
 const p=req.nextUrl.searchParams,id=p.get("id"),after=p.get("after")??"0",limit=p.get("limit")??"50",search=p.get("q"),sources=p.get("sources"),links=p.get("links");
 if(links!==null&&(links!=="1"||id===null||sources!==null)||sources!==null&&(sources!=="1"||id===null)||id!==null&&(!/^[1-9]\d{0,8}$/.test(id)||Number(id)>100000000)||!/^\d{1,9}$/.test(after)||!/^\d{1,3}$/.test(limit)||Number(limit)<1||Number(limit)>100||(search?.length??0)>100)return fail(400);
 try{const s=createItemService();return NextResponse.json(id!==null?links==="1"?await createRelationshipService().loot(Number(id)):sources==="1"?await s.sources(Number(id)):await s.detail(Number(id)):await s.page(Number(after),Number(limit),search),{headers})}catch{return fail(503)}
}
