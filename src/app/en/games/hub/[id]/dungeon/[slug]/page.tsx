import InstancePage,{instanceMetadata,instanceParams,type InstanceProps} from "@/components/InstancePage";
export const dynamicParams=false;
export function generateStaticParams(){return instanceParams("dungeon")}
export async function generateMetadata({params}:InstanceProps){const {id,slug}=await params;return instanceMetadata("en","dungeon",id,slug)}
export default async function Page({params}:InstanceProps){const {id,slug}=await params;return <InstancePage locale="en" kind="dungeon" id={id} slug={slug}/>}
