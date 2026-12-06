import type {Locale} from "@/lib/i18n";
import {BookOpen,ArrowUpRight} from "lucide-react";
import {dungeonSources} from "@/lib/forever-dungeons";
import {getDungeonDetail} from "@/lib/dungeon-details";
import {getDungeonAccess,questAudit} from "@/lib/dungeon-guide-audit";
import {templeClassChains} from "@/lib/dungeon-quest-improvements";
import {dalaranSources} from "@/lib/dalaran-guide";
import {rfdQuests,rfdQuestSources,rfdQuestLink,rfdChain} from "@/lib/rfd-quests";
import {DUNGEON_GENERAL_SOURCE,DUNGEON_HOTFIX_SOURCE,DUNGEON_XP_SOURCE,DUNGEON_GROUP_SOURCE,DUNGEON_WEEKLY_SOURCE} from "@/lib/dungeon-player-notes";
const copy={
 tr:{title:"Kaynaklar ve veri notları",intro:"Referanslar araştırma ve doğrulama içindir; canlı drop oranı veya tam katalog garantisi değildir.",general:"Genel bilgiler ve oyun kuralları",detail:"Dungeon, ulaşım ve boss kayıtları",quest:"Görev ve eşya referansları",count:"bağlantı"},
 en:{title:"Sources and data notes",intro:"References are for research and verification, not a guarantee of live drop rates or complete coverage.",general:"General information and game rules",detail:"Dungeon, travel and encounters",quest:"Quest and item references",count:"links"},
 de:{title:"Quellen und Datenhinweise",intro:"Referenzen dienen der Recherche und Prüfung; keine Garantie für Live-Dropraten oder Vollständigkeit.",general:"Allgemeine Informationen und Spielregeln",detail:"Dungeon, Anreise und Bosse",quest:"Quest- und Gegenstandsreferenzen",count:"Links"}
} as const;
type Ref={label:string;url:string};
export default function DungeonReferenceFooter({locale,id}:{locale:Locale;id?:string}){
 const t=copy[locale],general:Ref[]=[],detail:Ref[]=[],quest:Ref[]=[],seen=new Set<string>();
 function add(group:Ref[],url:string|undefined,label:string){if(!url||!/^https?:\/\//.test(url)||seen.has(url))return;seen.add(url);group.push({label,url})}
 const d=id?getDungeonDetail(id):null;
 if(d&&id){add(detail,d.source,d.name);add(detail,d.alternate,d.name+" · alternate");d.strategySources?.forEach(([label,url])=>add(detail,url,label));d.bosses.forEach(b=>add(detail,b.strategySource,b.name));add(detail,getDungeonAccess(id)?.source,"Entrance / route");const key=id.startsWith("sm-")?"scarlet-monastery":id.startsWith("maraudon-")?"maraudon":id;const a=questAudit[key];add(quest,a?.guide,"Quest guide");add(quest,a?.database,"Quest catalog");d.quests.forEach(q=>add(quest,q.source,q.name+(q.id?" #"+q.id:"")));d.loot.forEach(l=>add(quest,l.source,l.name))}
 if(id==="city-of-dalaran")Object.entries(dalaranSources).forEach(([label,url])=>add(detail,url,"City of Dalaran · "+label));
 if(id==="razorfen-downs"){rfdQuestSources.forEach(([label,url])=>add(quest,url,label));rfdQuests.forEach(q=>add(quest,q.source,q.name+" #"+q.id));rfdChain.forEach(q=>add(quest,rfdQuestLink(q.id),q.name+" #"+q.id));add(quest,rfdQuestLink(93606),"#93606")}
 if(id==="sunken-temple")templeClassChains.forEach(c=>add(quest,c.source,c.className));
 add(general,DUNGEON_GENERAL_SOURCE,"RaidDex · dungeon guide");add(general,DUNGEON_HOTFIX_SOURCE,"Blizzard · November hotfixes");add(general,DUNGEON_XP_SOURCE,"Forever Outpost · XP adjustment");add(general,DUNGEON_GROUP_SOURCE,"Warcraft Tavern · dungeon group guide");add(general,DUNGEON_WEEKLY_SOURCE,"Forever Outpost · weekly dungeon quest");
 Object.entries(dungeonSources).forEach(([label,url])=>add(general,url,label));add(general,"https://foreverdb.net/dungeons/overview","ForeverDB · dungeon overview");
 const sections=[{label:t.detail,rows:detail},{label:t.quest,rows:quest},{label:t.general,rows:general}].filter(g=>g.rows.length);
 return <details className="dd-dungeon-reference-footer"><summary><BookOpen size={16} aria-hidden="true"/><span>{t.title}</span><small>{seen.size} {t.count}</small></summary><p>{t.intro}</p>{sections.map(g=><details key={g.label} className="dd-dungeon-reference-group"><summary>{g.label} <small>{g.rows.length}</small></summary><div>{g.rows.map(r=><a key={r.url} href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight size={12} aria-hidden="true"/></a>)}</div></details>)}</details>
}
