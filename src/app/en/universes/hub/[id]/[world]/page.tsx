import Universes from "@/components/Universes";
import {pairs,worldParams} from "@/lib/universe-catalog";
export const dynamicParams=false;
export function generateStaticParams(){return worldParams()}
type Props={params:Promise<{id:string;world:string}>};
export async function generateMetadata({params}:Props){
 const {id,world}=await params;
 return {title:pairs.find(p=>p.id===id&&p.world===world)?.name+" | Dungeon Diaries"};
}
export default async function Page({params}:Props){
 const {id,world}=await params;
 return <Universes locale="en" id={id} world={world}/>
}
