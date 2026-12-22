import {pathMetadata} from "@/lib/route-metadata";
import Universes from "@/components/Universes";
export const metadata={...pathMetadata("de","/de/welten"),title:"Welten | Dungeon Diaries"};
export default function Page(){return <Universes locale="de"/>}
