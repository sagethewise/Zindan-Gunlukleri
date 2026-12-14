import Universes from "@/components/Universes";
import {pairs,worldParams,worldTitle} from "@/lib/universe-catalog";
export const dynamicParams=false;
export function generateStaticParams(){return worldParams()}
type Props={params:Promise<{id:string;world:string}>};
export async function generateMetadata({params}:Props){
 const {id,world}=await params;
 return {title:worldTitle("tr",world,pairs.find(p=>p.id===id&&p.world===world)?.name??"")+" | Dungeon Diaries"};
}
export default async function Page({params}:Props){
 const {id,world}=await params;
 return <Universes locale="tr" id={id} world={world}/>
}
