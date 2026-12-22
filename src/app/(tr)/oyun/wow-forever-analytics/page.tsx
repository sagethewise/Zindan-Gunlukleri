import ForeverAnalyticsPage from "@/components/ForeverAnalyticsPage";
import {foreverAnalyticsMetadata} from "@/lib/forever-analytics-seo";
export const dynamic="force-dynamic";
export const metadata=foreverAnalyticsMetadata("tr");
export default async function Page({searchParams}:{searchParams:Promise<{module?:string|string[]}>}){const key=(await searchParams).module;return <ForeverAnalyticsPage initialModule={typeof key==="string"?key:undefined} locale="tr"/>}
