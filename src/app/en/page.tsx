import {LocalizedPage,localizedMetadata} from "@/components/LocalizedRoute";
export const metadata=localizedMetadata("en");
// The raid timer renders an initial server time; refresh it hourly.
export const revalidate=3600;
export default function Page(){return <LocalizedPage lang="en"/>}
