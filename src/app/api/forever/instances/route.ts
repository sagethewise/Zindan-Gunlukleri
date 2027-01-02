import {createInstanceAccessService} from "@/lib/forever/instance-access-service";
import {NextRequest,NextResponse} from "next/server";
import {allDungeonDefinitions as dungeons} from "@/lib/forever-dungeons";
import {createForeverRepository} from "@/lib/forever/repository";
import {createInstanceService} from "@/lib/forever/instance-service";
const raidNames:Record<string,string>={"barrow-deeps":"Barrow Deeps","hyjal-summit":"Hyjal Summit","onyxias-lair":"Onyxia’s Lair"};
// The entrance record of Maraudon is stored under its parts; all three hold the same point.
const mapSlugs:Record<string,string>={maraudon:"maraudon-foulspore"};
const headers={"Cache-Control":"public, max-age=0, s-maxage=300, stale-while-revalidate=600","X-Content-Type-Options":"nosniff"};
export async function GET(req:NextRequest){
 const p=req.nextUrl.searchParams,slug=p.get("slug"),kind=p.get("kind"),access=p.get("access"),maps=p.get("maps");
 const name=slug?(kind==="raid"&&Object.hasOwn(raidNames,slug)?raidNames[slug]:kind==="dungeon"?dungeons.find(d=>d.id===slug)?.name:undefined):undefined;
 if(maps!==null&&(maps!=="1"||!slug||access!==null)||access!==null&&(access!=="1"||!slug)||slug&&(!/^[a-z0-9-]{1,80}$/.test(slug)||!(kind==="raid"||kind==="dungeon")||!name))return NextResponse.json({error:"Invalid instance"},{status:400});
 try{if(maps==="1"){
  const stored=Object.hasOwn(mapSlugs,slug!)?mapSlugs[slug!]:slug!,rows=await createForeverRepository().instanceMap(stored);
  if(!Array.isArray(rows)||rows.length!==1||rows[0].slug!==stored||rows[0].payload?.gameScope!=="forever"||rows[0].payload?.kind!==kind)return NextResponse.json({error:"Map unavailable"},{status:404,headers:{"Cache-Control":"no-store"}});
  const {name:storedName,entrances,locationNote,interiorMap,interiorMaps}=rows[0].payload;
  return NextResponse.json({slug,record:{name:stored===slug?storedName:name,kind,entrances,locationNote,interiorMap,interiorMaps}},{headers});
 }if(access==="1")return NextResponse.json(await createInstanceAccessService()(slug!),{headers});const service=createInstanceService();if(!slug)return NextResponse.json({source:"supabase-archive",rows:(await service.catalogue()).filter(r=>r.status!=="other"&&(r.announced||r.kind==="raid"&&["thebarrowdeeps","hyjalsummit"].includes(r.name.toLowerCase().replace(/[^a-z]/g,""))))},{headers});
 const result=await service.bundle(slug,name!,kind as "raid"|"dungeon");
 return NextResponse.json(result,{headers:result.instanceStatus==="unavailable"||result.guideStatus==="unavailable"?{"Cache-Control":"no-store"}:headers});
 }catch{return NextResponse.json({error:"Archive unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}
}
