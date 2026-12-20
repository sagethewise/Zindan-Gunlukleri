import {NextRequest,NextResponse} from "next/server";
import {createJourneyService,validJourney} from "@/lib/forever/journey-service";
export async function GET(req:NextRequest){
 const kind=req.nextUrl.searchParams.get("kind")??"",slug=req.nextUrl.searchParams.get("slug")??"";
 if(!validJourney(kind,slug))return NextResponse.json({error:"Invalid journey query"},{status:400});
 try{return NextResponse.json(await createJourneyService()(kind,slug),{headers:{"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"}})}catch{return NextResponse.json({error:"Journey archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
