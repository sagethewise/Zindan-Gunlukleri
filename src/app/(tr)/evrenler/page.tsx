import {pathMetadata} from "@/lib/route-metadata";
import Universes from "@/components/Universes";
export const metadata={...pathMetadata("tr","/evrenler"),title:"Diyarlar | Dungeon Diaries"};
export default function Page(){return <Universes locale="tr"/>}
