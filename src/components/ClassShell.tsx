import Link from "next/link";
import type {CSSProperties,ReactNode} from "react";
import {localizedPath,type Locale} from "@/lib/i18n";
import {findHub} from "@/lib/game-hubs";
import {foreverHubId} from "@/lib/instance-pages";
import {wowName} from "@/lib/wow-names-de";
import {treeName} from "@/lib/forever/class-names-de";
import {classGuidePath,classGuides,classIndexPath,classPath,classSeo} from "@/lib/class-pages";
import {classReading} from "@/lib/guide-series";
import {guideTranslation} from "@/lib/guide-translations";
import {getPostBySlug} from "@/lib/posts";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import HubDock from "./HubDock";
import PageFaq from "./PageFaq";
import {classTab,foreverTabs} from "./HybridHub";
import "./hybrid-hub.css";
import "./forever-guide.css";

export const everpath="https://everpath.zindangunlukleri.com";
/** Shared frame of every class page: breadcrumbs, hub navigation, the class menu and the closing links. */
export default function ClassShell({locale,cls,slug,title,kicker,summary,jumps,children}:{locale:Locale;cls?:string;slug?:string;title:string;kicker?:string;summary?:string;jumps?:string[][];children:ReactNode}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],hub=findHub(foreverHubId)!,guide=cls?classGuides[cls]:undefined;
 const index={name:t("Sınıflar","Classes","Klassen"),path:classIndexPath(locale)},className=guide?wowName(guide.name,locale):"";
 const trail=[...gameBreadcrumbs(locale,hub),index,...(cls?[{name:className,path:classPath(locale,cls)}]:[]),...(cls&&slug?[{name:classSeo(locale,cls,slug)!.name,path:classGuidePath(locale,cls,slug)}]:[])];
 const reading=(cls?classReading[cls]:[]).flatMap(x=>getPostBySlug(x)??[]);
 const link=(path:string,label:string,current:boolean,note?:string)=><Link key={path} href={path} aria-current={current?"page":undefined}>{label}{note&&<small>{note}</small>}</Link>;
 return <div id="overview" className="dd-shell hp hp-wow" style={{"--tone":"#86d9b9","--cg":guide?.color??"#e7c385"} as CSSProperties}>
 <Breadcrumbs locale={locale} items={trail}/>
 <HubDock tabs={foreverTabs(locale)} locale={locale} active={classTab}/>
 <div className="hp-detail dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-forever"><section id="articles" className="dd-section dd-content-catalog dd-warcraft-catalog"><article className="cg-page">
 <header className="cg-hero"><span className="cg-kicker">WORLD OF WARCRAFT · FOREVER{kicker&&" · "+kicker}</span><h1>{title}</h1>{summary&&<p>{summary}</p>}
  {cls&&guide&&<nav className="cg-specs" aria-label={className}>{link(classPath(locale,cls),t("Sınıf","Class","Klasse"),!slug)}{guide.specs.map(s=>link(classGuidePath(locale,cls,s.slug),treeName(s.name,locale),s.slug===slug,s.role==="Healer"?t("Healer","Healer","Heiler"):s.role))}</nav>}
  {cls&&<nav className="cg-topics" aria-label={t("Sınıf kayıtları","Class records","Klassendaten")}>{link(classGuidePath(locale,cls,"talents"),t("Bütün talentlar","All talents","Alle Talente"),slug==="talents")}{link(classGuidePath(locale,cls,"abilities"),t("Bütün yetenekler","All abilities","Alle Fähigkeiten"),slug==="abilities")}{link(classGuidePath(locale,cls,"changes"),t("Değişiklikler","Changes","Änderungen"),slug==="changes")}</nav>}
  {jumps&&jumps.length>1&&<nav className="cg-jump" aria-label={t("Bu sayfada","On this page","Auf dieser Seite")}>{jumps.map(([anchor,label])=><a key={anchor} href={"#"+anchor}>{label}</a>)}</nav>}</header>
 {children}
 {cls&&!slug&&<PageFaq page={"class/"+cls} locale={locale}/>}
 </article>
 {reading.length>0&&<nav className="ig-related" aria-label={t("Rehberler","Guides","Guides")}><h2>{t(`${className} için rehberler`,`Guides for your ${className}`,`Guides für ${className}`)}</h2><ul>{reading.map(p=><li key={p.slug}><Link href={localizedPath(locale,"games",p.slug)}>{guideTranslation(p,locale).title}</Link></li>)}</ul></nav>}
 <nav className="ig-related" aria-label={t("Devamı","More","Mehr")}><h2>{t("Karakterini hazırla","Get your character ready","Bereite deinen Charakter vor")}</h2><ul><li><Link href={localizedPath(locale,"games","hub/"+foreverHubId)+"?view=dungeon-guides#articles"}>{t("Dungeon rehberleri","Dungeon guides","Dungeon-Guides")}</Link></li><li><a href={everpath+"/items"}>{t("Everpath eşya kataloğu","Everpath item catalogue","Everpath-Gegenstandskatalog")}</a></li></ul></nav>
 </section></div></div>;
}
