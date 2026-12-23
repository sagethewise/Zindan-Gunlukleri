import type {CatalogQuery} from "@/lib/content-kind";
import {pageMetadata} from "@/lib/seo";
import {notFound} from "next/navigation";
import {findHub} from "@/lib/game-hubs";
import {hubSearchTitle} from "@/lib/search-titles";
import {GameHub} from "@/components/DungeonExperience";
import {localizedPath,locales} from "@/lib/i18n";
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;const hub=findHub(id);if(!hub)notFound();return pageMetadata({title:hubSearchTitle(hub.id,hub.name,"tr"),description:hub.text.tr,locale:"tr",path:localizedPath("tr","games","hub/"+id),image:hub.image,languages:Object.fromEntries(locales.map(l=>[l,localizedPath(l,"games","hub/"+id)]))})}
export default async function Page({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<CatalogQuery>}){const {id}=await params;const hub=findHub(id);if(!hub)notFound();return <GameHub locale="tr" hub={hub} query={await searchParams}/>}
