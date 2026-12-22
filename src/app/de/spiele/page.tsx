import type {CatalogQuery} from "@/lib/content-kind";
import {LocalizedGames,localizedMetadata} from "@/components/LocalizedRoute";
export const metadata=localizedMetadata("de",["spiele"]);
export default async function Page({searchParams}:{searchParams:Promise<CatalogQuery>}){return <LocalizedGames locale="de" query={await searchParams}/>}
