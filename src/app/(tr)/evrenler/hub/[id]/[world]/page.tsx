import {pathMetadata} from "@/lib/route-metadata";
import {middleEarthPack} from "@/lib/middle-earth-pack";
import {hogwartsHub} from "@/lib/hogwarts-content";
import {meshiHub} from "@/lib/meshiHub";
import {cloverHub} from "@/lib/cloverHub";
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
  const info=middleEarthPack("tr").hub,suffix="/hub/fantastik/lord-of-the-rings";
  return {...pageMetadata({title:info.seo,description:info.description,locale:"tr",path:universePaths.tr+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),image:"/images/universes/lord-of-the-rings.webp"}),title:{absolute:info.seo}};
 }
  if(id==="fantastik"&&world==="harry-potter"){
 const suffix="/hub/fantastik/harry-potter";
 return {...pageMetadata({title:hogwartsHub.seo,description:hogwartsHub.description,locale:"tr",path:universePaths.tr+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),image:"/images/universes/harry-potter.webp"}),title:{absolute:hogwartsHub.seo}};
 }
 if(id==="anime"&&world==="delicious-in-dungeon"){
 const suffix="/hub/anime/"+world;
 return {...pageMetadata({title:meshiHub.seo,description:meshiHub.description,locale:"tr",path:universePaths.tr+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),image:"/images/universes/delicious-in-dungeon.webp"}),title:{absolute:meshiHub.seo}};
 }
 if(id==="anime"&&world==="black-clover"){
 const suffix="/hub/anime/black-clover";
 return {...pageMetadata({title:cloverHub.seo,locale:"tr",description:cloverHub.description,path:universePaths.tr+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),image:"/images/universes/black-clover.webp"}),title:{absolute:cloverHub.seo}};
 }
 if(id==="anime"&&world==="frieren"){
 const title="Frieren Evreni Rehberi: Büyü Sistemi, Harita ve Lore | Zindan Günlükleri";
 const suffix="/hub/anime/frieren";
 return {...pageMetadata({title,locale:"tr",path:universePaths.tr+suffix,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+suffix])),description:"Frieren: Beyond Journey's End evreninin büyü kuralları, Aureole rotası, iblislerin doğası ve Kıta Büyü Birliği üzerine kapsamlı lore rehberleri.",image:"/images/universes/frieren.svg"}),title:{absolute:title}};
 }
 return {...pathMetadata("tr","/evrenler/hub/"+id+"/"+world),title:worldTitle("tr",world,pairs.find(p=>p.id===id&&p.world===world)?.name??"")+" | Dungeon Diaries"};
}
export default async function Page({params}:Props){
 const {id,world}=await params;
 return <Universes locale="tr" id={id} world={world}/>
}
