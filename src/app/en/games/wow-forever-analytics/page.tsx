import ForeverAnalyticsPage from "@/components/ForeverAnalyticsPage";
import {foreverAnalyticsMetadata} from "@/lib/forever-analytics-seo";
export const dynamic="force-dynamic";
export const metadata=foreverAnalyticsMetadata("en");
export default function Page(){return <ForeverAnalyticsPage locale="en"/>}
