import type {CatalogQuery} from "@/lib/content-kind";
import {GameIndex} from "@/components/DungeonExperience";
export default async function Page({searchParams}:{searchParams:Promise<CatalogQuery>}){return <GameIndex locale="tr" query={await searchParams}/>}
