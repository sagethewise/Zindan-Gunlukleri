import {pathMetadata} from "@/lib/route-metadata";
import Universes from "@/components/Universes";
import {categoryParams,categoryTitle,pairs} from "@/lib/universe-catalog";
import {redirect} from "next/navigation";
export function generateStaticParams(){return categoryParams()}
type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props){
 const {id}=await params;
 return {...pathMetadata("de","/de/welten/hub/"+id),title:categoryTitle("de",id)+" | Dungeon Diaries"};
}
export default async function Page({params}:Props){
 const {id}=await params;
 const legacy=pairs.find(p=>p.world===id);
 if(legacy)redirect("/de/welten/hub/"+legacy.id+"/"+id);
 return <Universes locale="de" id={id}/>
}
