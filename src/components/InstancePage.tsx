import Link from "next/link";
import type {CSSProperties} from "react";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import type {Locale} from "@/lib/i18n";
import {findHub} from "@/lib/game-hubs";
import {pageMetadata} from "@/lib/seo";
import {dungeonPages,foreverHubId,instanceLanguages,instanceListPath,instancePageName,instancePath,instanceSeo,isInstancePage,raidPages,relatedInstances,type InstanceKind} from "@/lib/instance-pages";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import HubDock from "./HubDock";
import {instanceExtra,raidBossNames} from "@/lib/instance-extra";
import {getDungeonDetail} from "@/lib/dungeon-details";
import InstanceGuide from "./InstanceGuide";
import PageFaq from "./PageFaq";
import {foreverTabs} from "./HybridHub";
import "./hybrid-hub.css";
import "./forever-guide.css";

export type InstanceProps={params:Promise<{id:string;slug:string}>};
export const instanceParams=(kind:InstanceKind)=>(kind==="raid"?raidPages.map(r=>r.slug as string):dungeonPages.map(d=>d.id)).map(slug=>({id:foreverHubId,slug}));

export function instanceMetadata(locale:Locale,kind:InstanceKind,id:string,slug:string):Metadata{
 const seo=instanceSeo(locale,kind,slug),hub=findHub(foreverHubId);
 if(id!==foreverHubId||!seo||!hub)notFound();
 return {...pageMetadata({...seo,locale,path:instancePath(locale,kind,slug),languages:instanceLanguages(kind,slug),image:hub.image}),title:{absolute:seo.title}};
}
export default function InstancePage({locale,kind,id,slug}:{locale:Locale;kind:InstanceKind;id:string;slug:string}){
 const hub=findHub(foreverHubId);
 if(id!==foreverHubId||!hub||!isInstancePage(kind,slug))notFound();
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const list=kind==="dungeon"?t("Dungeon rehberleri","Dungeon guides","Dungeon-Guides"):t("Raid rehberleri","Raid guides","Raid-Guides");
 const listPath=instanceListPath(locale,kind);
 return <div id="overview" className="dd-shell hp hp-wow" style={{"--tone":"#86d9b9"} as CSSProperties}>
 <Breadcrumbs locale={locale} items={[...gameBreadcrumbs(locale,hub),{name:list,path:listPath},{name:instancePageName(locale,kind,slug)!,path:instancePath(locale,kind,slug)}]}/>
 <HubDock tabs={foreverTabs(locale)} locale={locale} active={kind==="dungeon"?3:4}/>
 <div className="hp-detail dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-forever"><section id="articles" className="dd-section dd-content-catalog dd-warcraft-catalog">
 <InstanceGuide key={slug} kind={kind} slug={slug} locale={locale} extra={instanceExtra(slug,kind==="raid"?raidBossNames(slug):getDungeonDetail(slug)?.bosses.map(b=>b.name)??[],locale)}/>
 <PageFaq page={kind+"/"+slug} locale={locale}/>
 <nav className="ig-related" aria-label={t("Diğer rehberler","More guides","Weitere Guides")}><h2>{kind==="dungeon"?t("Yakın seviyedeki zindanlar","Dungeons at a similar level","Dungeons auf ähnlicher Stufe"):t("Diğer raid rehberleri","Other raid guides","Weitere Raid-Guides")}</h2><ul>{relatedInstances(kind,slug).map(r=>{const d=dungeonPages.find(x=>r.kind==="dungeon"&&x.id===r.slug);return <li key={r.slug}><Link href={instancePath(locale,r.kind,r.slug)}>{instancePageName(locale,r.kind,r.slug)}</Link>{d&&<span> {d.min}–{d.max}</span>}</li>})}</ul></nav>
 </section></div></div>;
}
