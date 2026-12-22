import {pathMetadata} from "@/lib/route-metadata";
import {localizedPath} from "@/lib/i18n";
import CharacterProgress from "@/components/CharacterProgress";
export const metadata={...pathMetadata("en","/en/games/wow-forever-analytics/character"),robots:{index:false,follow:true}};
export default function Page(){return <main className="mx-auto max-w-5xl px-4 py-8"><CharacterProgress locale="en" base="https://everpath.zindangunlukleri.com/" workshop={false} dungeonHref={localizedPath("en","games","hub/world-of-warcraft-forever")+"?view=dungeon-guides#articles"}/></main>}
