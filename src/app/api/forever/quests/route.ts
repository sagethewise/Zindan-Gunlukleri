import {parseEligibility} from "@/lib/eligibility-model.mjs";
import {createForeverRepository} from "@/lib/forever/repository";
import {createQuestGraphService} from "@/lib/forever/quest-graph-service";
import {createRelationshipService} from "@/lib/forever/relationship-service";
import {NextRequest,NextResponse} from "next/server";
import {createQuestService} from "@/lib/forever/quest-service";
import {allDungeonDefinitions as dungeons} from "@/lib/forever-dungeons";
const headers={"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"};
const fail=(status:number)=>NextResponse.json({error:"Quest archive unavailable"},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(req:NextRequest){
 const p=req.nextUrl.searchParams,id=p.get("id"),slug=p.get("slug"),after=p.get("after")??"0",limit=p.get("limit")??"50",search=p.get("q"),links=p.get("links"),graph=p.get("graph"),eligibility=p.get("eligibility");
 if(eligibility!==null&&(eligibility!=="1"||id===null||graph!==null||links!==null)||graph!==null&&(graph!=="1"||id===null||links!==null)||links!==null&&(links!=="1"||id===null)||id!==null&&(!/^[1-9]\d{0,8}$/.test(id)||slug!==null)||slug!==null&&!dungeons.some(d=>d.id===slug)&&!["barrow-deeps","hyjal-summit","onyxias-lair"].includes(slug)||!/^\d{1,9}$/.test(after)||!/^\d{1,3}$/.test(limit)||Number(limit)<1||Number(limit)>100||(search?.length??0)>100)return fail(400);
 try{const s=createQuestService();const result=id!==null?eligibility==="1"?parseEligibility(await createForeverRepository().questEligibility(Number(id)),Number(id)):graph==="1"?await createQuestGraphService()(Number(id)):links==="1"?await createRelationshipService().quest(Number(id)):await s.detail(Number(id),true):slug!==null?await s.instance(slug):await s.page(Number(after),Number(limit),search);return NextResponse.json(result,{headers})}catch{return fail(503)}
}
