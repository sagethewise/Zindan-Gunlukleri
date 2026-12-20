import {NextRequest,NextResponse} from "next/server";
import {createTrainerService} from "@/lib/forever/npc-service";
export async function GET(req:NextRequest){const id=req.nextUrl.searchParams.get("id")??"";
 if(!/^[1-9]\d{0,8}$/.test(id))return NextResponse.json({error:"Invalid query"},{status:400});
 try{return NextResponse.json(await createTrainerService().recipes(Number(id)),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600"}})}catch{return NextResponse.json({error:"Trainer archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
