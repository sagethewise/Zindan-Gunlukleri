import {StarReader,starInfo} from "@/components/StarHub";
import {starCatalog} from "@/lib/star-catalog";
import {DuneReader,slugs,storyInfo} from "@/components/DuneHub";
import {notFound} from "next/navigation";
export const dynamicParams=false;
const locale="en";
export function generateStaticParams(){return [...slugs.map(slug=>({id:"bilimkurgu",world:"dune",slug})),...starCatalog(locale).rows.map(({slug})=>({id:"bilimkurgu",world:"star-wars",slug}))]}
type Props={params:Promise<{id:string;world:string;slug:string}>};
async function read({params}:Props){
 const {id,world,slug}=await params;
 if(id!=="bilimkurgu"||!["dune","star-wars"].includes(world))notFound();
 return {world,slug};
}
export async function generateMetadata(props:Props){const {world,slug}=await read(props);return world==="dune"?storyInfo(locale,slug):starInfo(locale,slug)}
export default async function Page(props:Props){const {world,slug}=await read(props);return world==="dune"?<DuneReader locale={locale} slug={slug}/>:<StarReader locale={locale} slug={slug}/>}
