import type {Locale} from "@/lib/i18n";
import {BookOpen,ArrowUpRight} from "lucide-react";
import {dungeonSources} from "@/lib/forever-dungeons";
import {DUNGEON_HOTFIX_SOURCE} from "@/lib/dungeon-player-notes";
// Guides link only to Blizzard and Everpath; research references stay in the data files.
const copy={
 tr:{title:"Resmî Blizzard duyuruları",dungeons:"Yeni zindan duyurusu",hotfixes:"Kasım hotfix notları"},
 en:{title:"Official Blizzard announcements",dungeons:"New dungeon announcement",hotfixes:"November hotfix notes"},
 de:{title:"Offizielle Blizzard-Ankündigungen",dungeons:"Ankündigung der neuen Dungeons",hotfixes:"Hotfix-Notizen vom November"}
} as const;
export default function DungeonReferenceFooter({locale}:{locale:Locale}){
 const t=copy[locale],rows=[{label:t.dungeons,url:dungeonSources.official},{label:t.hotfixes,url:DUNGEON_HOTFIX_SOURCE}];
 return <div className="dd-dungeon-reference-footer"><span><BookOpen size={16} aria-hidden="true"/>{t.title}</span>{rows.map(r=><a key={r.url} href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight size={14} aria-hidden="true"/></a>)}</div>
}
