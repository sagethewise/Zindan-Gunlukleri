import InstancePage,{instanceMetadata,instanceParams,type InstanceProps} from "@/components/InstancePage";
export const dynamicParams=false;
export function generateStaticParams(){return instanceParams("raid")}
export async function generateMetadata({params}:InstanceProps){const {id,slug}=await params;return instanceMetadata("de","raid",id,slug)}
export default async function Page({params}:InstanceProps){const {id,slug}=await params;return <InstancePage locale="de" kind="raid" id={id} slug={slug}/>}
