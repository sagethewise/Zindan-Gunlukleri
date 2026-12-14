import Universes from "@/components/Universes";
const names=["Dune","Warcraft","Frieren"];
export const dynamicParams=false;
export function generateStaticParams(){return names.map(name=>({id:name.toLowerCase()}))}
type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props){
 const {id}=await params;
 return {title:names.find(n=>n.toLowerCase()===id)+" | Dungeon Diaries"};
}
export default async function Page({params}:Props){
 return <Universes locale="tr" id={(await params).id}/>
}
