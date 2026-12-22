import {LocalizedPage,localizedMetadata} from "@/components/LocalizedRoute";
export const metadata=localizedMetadata("de");
// The raid timer renders an initial server time; refresh it hourly.
export const revalidate=3600;
export default function Page(){return <LocalizedPage lang="de"/>}
