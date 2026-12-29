import {classIndexPath} from "@/lib/class-pages";
import Link from "next/link";
import Image from "next/image";
import type {CSSProperties} from "react";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {type Hub} from "@/lib/game-hubs";
import {type CatalogQuery,isNews} from "@/lib/content-kind";
import type {PostSummary} from "@/lib/types";
import {guideTranslation} from "@/lib/guide-translations";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
import HubDock from "./HubDock";
import HubNav from "./HubNav";
import GuideCatalog from "./GuideCatalog";
import RealmArchive from "./RealmArchive";
import {gameSheet} from "@/lib/game-sheets";
import AllPages from "./AllPages";
import {dungeonPages,foreverHubId,instancePageName,instancePath,raidPages} from "@/lib/instance-pages";
import DungeonTimer from "./DungeonTimer";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import "./hybrid-hub.css";

/** Tabs of the WoW Forever hub; also shown on dungeon and raid pages. */
/** Position of the class guides in the tab list below. */
export const classTab=5;
export function foreverTabs(locale:Locale):string[][]{
 const t=(tr:string,en:string,de:string)=>({tr,en,de}[locale]);
 const root=localizedPath(locale,"games","hub/"+foreverHubId),view=(v:string)=>root+"?view="+v+"#articles";
 return [[t("Genel Bakış","Overview","Überblick"),root+"#overview"],[t("Haberler","News","Neuigkeiten"),view("news")],[t("Rehberler","Guides","Guides"),view("guides")],["Dungeon",view("dungeon-guides")],["Raid",view("raid-guides")],[t("Sınıflar","Classes","Klassen"),classIndexPath(locale)],[t("İncelemeler","Insights","Einblicke"),view("class-insights")],["Analytics",foreverAnalyticsPath(locale)]];
}
export default function HybridHub({hub,locale,posts,query}:{hub:Hub;locale:Locale;posts:PostSummary[];query:CatalogQuery}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de}[locale]);
 const wow=hub.id==="world-of-warcraft-forever",d4=hub.id==="diablo-iv",bg=!wow&&!d4;
 const root=localizedPath(locale,"games","hub/"+hub.id);
 const article=(slug:string)=>localizedPath(locale,"games",slug);
 const other=(id:string)=>article("hub/"+id);
 const view=(v:string)=>root+"?view="+v+"#articles";
 const analytics=foreverAnalyticsPath(locale),ever="https://everpath.zindangunlukleri.com/";
 const guides=t("Rehberler","Guides","Guides"),news=t("Haberler","News","Neuigkeiten"),open=t("Keşfet","Explore","Entdecken");
 const world=wow?"Azeroth":d4?"Sanctuary":"Faerûn";
 const tabs=wow?foreverTabs(locale):[[t("Genel Bakış","Overview","Überblick"),root+"#overview"],[news,view("news")],[d4?"Builds":guides,d4?"#builds":view("guides")],...(d4?[[t("Sezonlar","Seasons","Saisons"),"#season"]]:[]),...(bg?[["Lore",view("lore")]]:[])];
 const latest=[...posts.filter(isNews),...posts.filter(p=>!isNews(p))].slice(0,3);
 const classes=["Barbarian","Druid","Rogue","Sorcerer","Necromancer","Spiritborn","Paladin","Warlock"];
 const incompatible=query.view==="news"||query.view==="lore";
 const chosen=incompatible?undefined:classes.find(c=>c===query.class);
 const builds=posts.filter(p=>/-s16$/.test(p.slug));
 const pool=!d4||incompatible?posts:chosen?builds.filter(p=>p.slug.startsWith(chosen.toLowerCase()+"-")):query.build==="season"?builds:query.build==="archive"?posts.filter(p=>p.slug.startsWith("spiritborn-quill-volley-")):["leveling","endgame"].includes(String(query.build))?builds.filter(p=>p.slug.includes("-"+query.build+"-")):posts;
 const build=(s:string)=>root+"?build="+s+"#articles";
 const tiles=wow?[
 [t("Sınıf rehberleri","Class guides","Klassen-Guides"),classIndexPath(locale),"wow-forever-class-population-december-2026"],
 [t("Meslekler","Professions","Berufe"),article("wow-forever-professions-starter-guide"),"wow-forever-professions-starter-guide"],
 [t("Dungeon rehberleri","Dungeon guides","Dungeon-Guides"),view("dungeon-guides"),"wow-forever-dungeon-overview-guide"],
 [t("Raid rehberleri","Raid guides","Raid-Guides"),view("raid-guides"),"wow-forever-raid-loot-december-14-2026"],
 [t("Legacy Sistemi","Legacy system","Legacy-System"),article("wow-forever-legacy-system-guide"),"wow-forever-legacy-system-guide"],
 [t("İtibar","Reputation","Ruf"),article("wow-forever-reputation-starter-guide"),"wow-forever-reputation-starter-guide"]
 ]:d4?[
 ["Leveling Builds",build("leveling"),"barbarian-whirlwind-leveling-s16"],["Endgame Builds",build("endgame"),"druid-leap-trample-endgame-s16"],
 [t("Sınıf rehberleri","Class guides","Klassen-Guides"),"#builds","rogue-dance-of-knives-leveling-s16"],["Buff / Nerf",article("diablo-iv-patch-3-3-1-december-2026"),"diablo-iv-patch-3-3-1-december-2026"]
 ]:[["Shadowheart","bg3-shadowheart-novel-2027"],["Patch 8","bg3patch8"],["Dream of Silence","bg3-dream-of-silence-game-awards-2026"],["PC Gamer Top 100","bg3-pc-gamer-top-100-2026"]].map(([name,slug])=>[name,article(slug),slug]);
 const art=(src:string,size="360px")=><Image alt="" fill src={src||hub.image} sizes={size==="100vw"?"(max-width:1440px) 100vw, 1376px":size} priority={size==="100vw"}/>;
 const head=(title:string,desc:string)=><header><small>GAME PORTAL</small><h2>{title}</h2><p>{desc}</p></header>;
 const detail=wow&&typeof query.view==="string"&&["news","guides","raid-guides","dungeon-guides","class-insights","class-analytics","lore"].includes(query.view);
 const sheet=query.view?null:gameSheet(hub.id,locale);
 const season=t("Sezon 16","Season 16","Saison 16");
 const links=tabs.map(([label,url],i)=><Link key={label} href={url} aria-current={(query.view&&(wow||query.scope!=="catalog")?url===view(String(query.view)):i===0)?"page":undefined}>{label}</Link>);
 return <div id="overview" className={"dd-shell hp "+(wow?"hp-wow":bg?"hp-bg":"hp-d4")} style={{"--tone":wow?"#86d9b9":d4?"#ed9174":"#cfaae9"} as CSSProperties}>
 <Breadcrumbs locale={locale} items={gameBreadcrumbs(locale,hub)}/>
 <header className="hp-hero">{art(wow?"/images/games/wow1.webp":hub.image,"100vw")}<div><small>{wow?"WORLD OF WARCRAFT / FOREVER":hub.name+" / "+world}</small><h1>{wow?"Forever":hub.name}</h1><p>{hub.text[locale]}</p>
 <div className="hp-actions"><Link href={d4?"#builds":"#explore"}>{wow?t("Oyuncu rehberleri","Player guides","Spieler-Guides"):d4?t("Build’leri keşfet","Explore builds","Builds entdecken"):open} →</Link><Link href={wow?ever:view("news")}>{wow?"Everpath":news} →</Link></div></div></header>
 {wow?<HubDock tabs={tabs} locale={locale} active={query.view?tabs.findIndex(([,url])=>url===view(String(query.view))):0}/>:bg?<HubNav label={hub.name}>{links}</HubNav>:<nav className="hp-nav" aria-label={hub.name}>{links}</nav>}
 <div className="hp-meta"><b><small>{t("Tür","Genre","Genre")}</small>{wow?"MMORPG":d4?"Action RPG":"CRPG"}</b><b><small>{t("Dünya","World","Welt")}</small>{world}</b><b><small>{t("Odak","Focus","Fokus")}</small>{wow?t("Keşif ve oyuncu araçları","Exploration and tools","Erkundung und Tools"):d4?season+" · Builds":t("Hikâye ve karakterler","Story and characters","Geschichte und Figuren")}</b><Link href={other(wow?"world-of-warcraft":d4?"diablo-v":"divinity")}>{wow?"World of Warcraft":d4?"Diablo V":"Divinity"} →</Link></div>
 {detail?<div className={["dungeon-guides","raid-guides","class-analytics"].includes(String(query.view))?"hp-detail dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-forever":"dd-games-index hp-feed"}><GuideCatalog key={String(query.view)} hubId={hub.id} embedded posts={posts} locale={locale} query={query}/></div>:<>
 {d4&&<section id="season" className="hp-strip"><div><small>{t("Aktif sezon","Active season","Aktive Saison")}</small><h2>{season}</h2><p>{hub.text[locale]}</p></div><div className="hp-actions"><Link href={build("season")}>{guides} →</Link><Link href={build("archive")}>{t("Sezon arşivi","Season archive","Saisonarchiv")} →</Link></div></section>}
 {bg&&<section className="hp-strip"><div><b>{t("Spoiler kontrolü","Spoiler controls","Spoiler-Schutz")}</b><p>{t("Özetler açık. Yalnızca işaretli hikâye ayrıntıları gizli.","Summaries stay visible. Only marked plot details are hidden.","Kurztexte bleiben sichtbar. Nur markierte Handlungsdetails sind verborgen.")}</p></div><label><input type="checkbox" role="switch" id="hp-reveal"/> {t("Spoilerları göster","Show spoilers","Spoiler anzeigen")}</label></section>}
 <section>{head(t(world+" gündemi","Latest from "+world,"Neues aus "+world),t("Editoryal seçimler ve güncel haberler.","Editorial picks and latest news.","Redaktionstipps und aktuelle Nachrichten."))}
 <div className="hp-news">{latest.map((p,i)=><Link key={p.slug} href={article(p.slug)}><span>{art(p.metadata.coverImage||hub.image,i?"180px":"840px")}</span><div><small>{p.metadata.tags?.includes("Lore")?"Lore":isNews(p)?news:guides}</small><h3>{guideTranslation(p,locale).title}</h3><em>{open} →</em></div></Link>)}</div></section>
 {sheet&&<RealmArchive world={hub.id} locale={locale} content={sheet} game/>}
 <section id="explore">{head(wow?t("Macerana hazırlan","Prepare for adventure","Bereite dich vor"):d4?t("Build’ini hazırla","Plan your build","Plane deinen Build"):t("Faerûn’u keşfet","Explore Faerûn","Entdecke Faerûn"),hub.text[locale])}
 <div className="hp-tiles">{tiles.map(([name,url,slug])=><Link key={name} href={url}><span>{art(posts.find(p=>p.slug===slug)?.metadata.coverImage||hub.image)}</span><b>{name} <em>→</em></b></Link>)}</div></section>
 {wow&&<section>{head(t("Azeroth yolculuğunun araçları","Tools for Azeroth","Tools für Azeroth"),t("Raid takvimi ve oyuncu araçları.","Raid calendar and player tools.","Raidkalender und Spielhilfen."))}<DungeonTimer locale={locale} initialNow={Date.now()}/><div className="hp-promos">{[["Forever Class Analytics",analytics,"wow-forever-class-population-december-2026"],["Everpath",ever,"wow-forever-dungeon-overview-guide"]].map(([name,url,slug])=><Link key={name} href={url}><div><small>{open}</small><h3>{name}</h3><em>→</em></div><span>{art(posts.find(p=>p.slug===slug)?.metadata.coverImage||hub.image)}</span></Link>)}</div></section>}
 {d4&&<section id="builds">{head(t("Sınıfına göre keşfet","Explore by class","Nach Klasse entdecken"),season+" · Leveling & Endgame")}<div className="hp-classes">{["",...classes].map(c=><Link key={c} aria-current={(chosen||"")===c?"page":undefined} href={root+(c?"?class="+c:"")+"#articles"}>{c||messages[locale].all}</Link>)}</div></section>}
 <div className="dd-games-index">{d4&&!incompatible&&(chosen||query.build)&&<div className="hp-reset"><b>{chosen||({season,archive:t("Sezon arşivi","Season archive","Saisonarchiv"),leveling:"Leveling",endgame:"Endgame"}[String(query.build) as "season"|"archive"|"leveling"|"endgame"])}</b><Link href={root+"#articles"}>{t("Filtreleri temizle","Clear filters","Filter zurücksetzen")} ×</Link></div>}<GuideCatalog key={String(query.class)+String(query.build)} compactHub posts={pool} locale={locale} query={query}/></div></>}
 <AllPages locale={locale} items={[...posts.map(p=>({href:localizedPath(locale,"games",p.slug),title:guideTranslation(p,locale).title})),...(wow?[...dungeonPages.map(d=>({href:instancePath(locale,"dungeon",d.id),title:instancePageName(locale,"dungeon",d.id)!})),...raidPages.map(r=>({href:instancePath(locale,"raid",r.slug),title:instancePageName(locale,"raid",r.slug)!}))]:[])]}/>
 </div>
}