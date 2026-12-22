import {LocalizedPage,localizedMetadata} from "@/components/LocalizedRoute";
type Props={params:Promise<{parts:string[]}>};
// Rendered on first request, then cached until the next deployment.
export function generateStaticParams(){return []}
export async function generateMetadata({params}:Props){return localizedMetadata("de",(await params).parts)}
export default async function Page({params}:Props){return <LocalizedPage lang="de" parts={(await params).parts}/>}
