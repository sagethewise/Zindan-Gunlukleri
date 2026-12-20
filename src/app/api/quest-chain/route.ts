import {NextRequest,NextResponse} from "next/server";
import {createQuestService} from "@/lib/forever/quest-service";
const fail=(status:number)=>NextResponse.json({error:"Quest archive unavailable"},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(req:NextRequest){
 const raw=req.nextUrl.searchParams.get("id")||"";
 if(!/^[1-9]\d{0,8}$/.test(raw))return fail(400);
 try{return NextResponse.json(await createQuestService().detail(Number(raw)),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"}})}catch{return fail(502)}
}
