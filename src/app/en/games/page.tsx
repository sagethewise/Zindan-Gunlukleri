import type {CatalogQuery} from "@/lib/content-kind";
import {LocalizedGames,localizedMetadata} from "@/components/LocalizedRoute";
export const metadata=localizedMetadata("en",["games"]);
export default async function Page({searchParams}:{searchParams:Promise<CatalogQuery>}){return <LocalizedGames locale="en" query={await searchParams}/>}
