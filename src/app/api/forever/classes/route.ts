import {NextRequest,NextResponse} from "next/server";
import {createClassService} from "@/lib/forever/class-service";
import {classSlugs} from "@/lib/forever/spell-service";
export async function GET(req:NextRequest){const cls=req.nextUrl.searchParams.get("class")||"";
 if(!classSlugs.some(x=>x===cls))return NextResponse.json({error:"Invalid class"},{status:400});
 try{return NextResponse.json(await createClassService().journal(cls),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}})}catch{return NextResponse.json({error:"Class archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
