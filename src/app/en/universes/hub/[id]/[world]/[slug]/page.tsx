import {GuideReader,guideInfo} from "@/components/GuideHub";
import {worlds,guide} from "@/lib/world-guide";
import {StarReader,starInfo} from "@/components/StarHub";
import {starCatalog} from "@/lib/star-catalog";
import {DuneReader,duneSlugs,storyInfo} from "@/components/DuneHub";
import {notFound} from "next/navigation";
export const dynamicParams=false;
const locale="en";
export function generateStaticParams(){return [...worlds.flatMap(world=>{const g=guide(world,locale);return g.rows.map(({slug})=>({id:g.category,world,slug}))}),...duneSlugs(locale).map(slug=>({id:"bilimkurgu",world:"dune",slug})),...starCatalog(locale).rows.map(({slug})=>({id:"bilimkurgu",world:"star-wars",slug}))]}
type Props={params:Promise<{id:string;world:string;slug:string}>};
async function read({params}:Props){
 const {id,world,slug}=await params;
 if(worlds.includes(world)&&id===guide(world,locale).category)return {world,slug};
 if(id!=="bilimkurgu"||!["dune","star-wars"].includes(world))notFound();
 return {world,slug};
}
export async function generateMetadata(props:Props){const {world,slug}=await read(props);return worlds.includes(world)?guideInfo(locale,world,slug):world==="dune"?storyInfo(locale,slug):starInfo(locale,slug)}
export default async function Page(props:Props){const {world,slug}=await read(props);return worlds.includes(world)?<GuideReader locale={locale} world={world} slug={slug}/>:world==="dune"?<DuneReader locale={locale} slug={slug}/>:<StarReader locale={locale} slug={slug}/>}
