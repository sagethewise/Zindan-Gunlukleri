import type {CatalogQuery} from "@/lib/content-kind";
import {LocalizedHub,localizedMetadata} from "@/components/LocalizedRoute";
type Props={params:Promise<{id:string}>;searchParams:Promise<CatalogQuery>};
export async function generateMetadata({params}:Props){return localizedMetadata("en",["games","hub",(await params).id])}
export default async function Page({params,searchParams}:Props){return <LocalizedHub locale="en" id={(await params).id} query={await searchParams}/>}
