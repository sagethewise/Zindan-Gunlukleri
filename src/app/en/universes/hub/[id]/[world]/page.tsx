import {pathMetadata} from "@/lib/route-metadata";
import {middleEarthPack} from "@/lib/middle-earth-pack";
import {animeHub} from "@/lib/anime/hubs";
import {pageMetadata} from "@/lib/seo";
import {universePaths} from "@/lib/i18n";
import Universes from "@/components/Universes";
import {pairs,worldParams,worldTitle} from "@/lib/universe-catalog";
export const dynamicParams=false;
export function generateStaticParams(){return worldParams()}
type Props={params:Promise<{id:string;world:string}>};
export async function generateMetadata({params}:Props){
 const {id,world}=await params;
 if(id==="fantastik"&&world==="lord-of-the-rings"){
  const info=middleEarthPack("en").hub,suffix="/hub/fantastik/lord-of-the-rings";
  return {...pageMetadata({title:info.seo,description:info.description,locale:"en",path:universePaths.en+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),image:"/images/universes/lord-of-the-rings.webp"}),title:{absolute:info.seo}};
 }
  const info=id==="anime"?animeHub(world,"en"):undefined;
 if(info){
  const suffix="/hub/anime/"+world;
  return {...pageMetadata({title:info.seo,description:info.description,locale:"en",path:universePaths.en+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),image:"/images/universes/"+world+(world==="frieren"?".svg":".webp")}),title:{absolute:info.seo}};
 }
 return {...pathMetadata("en","/en/universes/hub/"+id+"/"+world),title:worldTitle("en",world,pairs.find(p=>p.id===id&&p.world===world)?.name??"")+" | Dungeon Diaries"};
}
export default async function Page({params}:Props){
 const {id,world}=await params;
 return <Universes locale="en" id={id} world={world}/>
}
