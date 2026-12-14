import {DuneReader,slugs,storyInfo} from "@/components/DuneHub";
import {notFound} from "next/navigation";
export const dynamicParams=false;
export function generateStaticParams(){return slugs.map(slug=>({id:"bilimkurgu",world:"dune",slug}))}
type Props={params:Promise<{id:string;world:string;slug:string}>};
async function getSlug({params}:Props){
 const {id,world,slug}=await params;
 if(id!=="bilimkurgu"||world!=="dune")notFound();
 return slug;
}
export async function generateMetadata(props:Props){return storyInfo("tr",await getSlug(props))}
export default async function Page(props:Props){return <DuneReader locale="tr" slug={await getSlug(props)}/>}
