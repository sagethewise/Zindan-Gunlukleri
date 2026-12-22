import {DungeonHome} from "@/components/DungeonExperience";
import {pathMetadata} from "@/lib/route-metadata";
export const metadata=pathMetadata("tr","/");
// The raid timer renders an initial server time; refresh it hourly.
export const revalidate=3600;
export default function HomePage(){return <DungeonHome locale="tr"/>}
