import {pathMetadata} from "@/lib/route-metadata";
import Universes from "@/components/Universes";
export const metadata={...pathMetadata("en","/en/universes"),title:"Realms | Dungeon Diaries"};
export default function Page(){return <Universes locale="en"/>}
