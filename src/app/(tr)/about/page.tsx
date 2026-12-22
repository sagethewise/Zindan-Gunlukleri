import {DungeonAbout} from "@/components/DungeonPages";
import {pathMetadata} from "@/lib/route-metadata";
export const metadata=pathMetadata("tr","/about");
export default function Page(){return <DungeonAbout locale="tr"/>}
