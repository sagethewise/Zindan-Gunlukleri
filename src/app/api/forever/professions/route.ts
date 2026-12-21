import {NextRequest,NextResponse} from "next/server";
import {createProfessionService,professionNames} from "@/lib/forever/profession-service";
export async function GET(req:NextRequest){const p=req.nextUrl.searchParams,id=p.get("id")||"",profession=p.get("profession")||"",name=p.get("name")||"";
 if(!/^[1-9]\d{0,8}$/.test(id)||!Object.hasOwn(professionNames,profession)||!name||name.length>180)return NextResponse.json({error:"Invalid recipe"},{status:400});
 try{return NextResponse.json(await createProfessionService().detail(profession,Number(id),name),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"}})}catch{return NextResponse.json({error:"Recipe unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
