"use client";
import {useMemo,useSyncExternalStore} from "react";
import {usePathname} from "next/navigation";
import {Search,BookOpen,Newspaper,ScrollText,Swords,BarChart3,Scale,PawPrint,Compass,ArrowUpRight} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {designText,hubs} from "@/lib/game-hubs";
import type {PostSummary} from "@/lib/types";
import {tagSearchText} from "@/lib/tag-translations";
import {guideTranslation} from "@/lib/guide-translations";
import {catalogQueryString,contentInView,contentLabel,contentText,contentViews,isGossip,type CatalogQuery,type ContentView,hubCatalogView} from "@/lib/content-kind";
import GuideCards from "./GuideCards";
import ClassAnalytics from "./ClassAnalytics";
import RaidGuides from "./RaidGuides";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";

function subscribe(listener:()=>void) {
 window.addEventListener("popstate",listener);
 window.addEventListener("dd-catalog-change",listener);
 return()=>{window.removeEventListener("popstate",listener);window.removeEventListener("dd-catalog-change",listener)};
}
const currentSearch=()=>window.location.search.slice(1);
const tabIcons={guides:BookOpen,news:Newspaper,lore:ScrollText,"class-insights":Swords};
const analysisSlugs=["wow-forever-class-population-december-2026","wow-forever-rogue-mage-warlock-analysis","wow-forever-hunter-level-60-paradox","wow-forever-leveling-class-analysis","wow-forever-casual-class-analysis","wow-forever-hybrid-class-comparison","wow-forever-endgame-class-outlook"];
const analysisIcons=[BarChart3,Scale,PawPrint,BarChart3,Compass,Scale,Swords];
function PortalRows({posts,locale}:{posts:PostSummary[];locale:Locale}){return <div className="dd-warcraft-rows">{posts.map(p=>{const t=guideTranslation(p,locale),index=analysisSlugs.indexOf(p.slug),Icon=index<0?ArrowUpRight:analysisIcons[index];return <Link key={p.slug} href={localizedPath(locale,"games",p.slug)} className="dd-warcraft-row group"><div className="dd-warcraft-row-art">{p.metadata.coverImage?<Image src={p.metadata.coverImage} alt="" fill sizes="(max-width:400px) calc(100vw - 48px), (max-width:700px) 34vw, (max-width:1180px) 32vw, 360px" className="object-cover"/>:<div className="dd-image-fallback">DD</div>}</div><div className="dd-warcraft-row-copy"><span className="dd-warcraft-row-kind"><Icon size={17} aria-hidden="true"/>{contentLabel(p,locale)}</span><h3>{t.title}</h3><p>{t.summary.replace(/\*\*/g,"")}</p><time dateTime={p.metadata.date}>{new Date(p.metadata.date).toLocaleDateString(locale,{day:"numeric",month:"short",year:"numeric"})}</time></div><Icon className="dd-warcraft-watermark" size={100} aria-hidden="true"/></Link>})}</div>}

export default function GuideCatalog({posts,locale,hubId,query={}}:{posts:PostSummary[];locale:Locale;hubId?:string;query?:CatalogQuery}){
 const pathname=usePathname(),initialSearch=catalogQueryString(query);
 const searchString=useSyncExternalStore(subscribe,currentSearch,()=>initialSearch);
 const params=useMemo(()=>new URLSearchParams(searchString),[searchString]);
 const d=designText[locale],m=messages[locale],copy=contentText[locale],portal=Boolean(hubId);
 const requestedGame=params.get("game")??"";
 const filter=hubId??(hubs.some(h=>h.id===requestedGame)?requestedGame:""),search=params.get("q")??"",sort=params.get("sort")==="oldest"?"oldest":"newest";
 const pool=useMemo(()=>posts.filter(p=>!filter||hubs.some(h=>h.id===filter&&(h.slugs as readonly string[]).includes(p.slug))),[posts,filter]);
 const activeView=hubCatalogView(pool,params,hubId),analytics=activeView==="class-analytics",view:ContentView=analytics?"class-insights":activeView,gossipOnly=view==="news"&&params.get("gossip")==="1";
 const raid=hubId==="world-of-warcraft"&&params.get("view")==="raid-guides";
 const raidLabel={tr:"Raid Rehberleri",en:"Raid Guides",de:"Raid-Guides"}[locale];
 const analyticsLabel={tr:"Forever Analizleri",en:"Forever Analytics",de:"Forever-Statistiken"}[locale];
 const counts={guides:contentInView(pool,"guides").length,news:contentInView(pool,"news").length,lore:contentInView(pool,"lore").length,"class-insights":contentInView(pool,"class-insights").length};
 const hasGossip=pool.some(isGossip);
 const filtered=useMemo(()=>contentInView(pool,view,gossipOnly).filter(p=>{const t=guideTranslation(p,locale);return (t.title+" "+t.summary+" "+tagSearchText(p.metadata.tags??[],locale)).toLocaleLowerCase(locale).includes(search.toLocaleLowerCase(locale));}).sort((a,b)=>sort==="newest"?Date.parse(b.metadata.date)-Date.parse(a.metadata.date):Date.parse(a.metadata.date)-Date.parse(b.metadata.date)),[pool,locale,view,gossipOnly,search,sort]);
 function update(values:Record<string,string|null>,replace=false){
  const url=new URL(window.location.href);
  for(const [key,value] of Object.entries(values)){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key)}
  window.history[replace?"replaceState":"pushState"](window.history.state,"",url.pathname+url.search+url.hash);
  window.dispatchEvent(new Event("dd-catalog-change"));
 }
 function viewHref(next:ContentView|"class-analytics"|"raid-guides"){const url=new URLSearchParams(searchString);url.set("view",next);if(next!=="news")url.delete("gossip");if(next==="class-analytics"||next==="raid-guides"){url.delete("q");url.delete("sort")}return pathname+"?"+url.toString()+"#articles"}
 return <section id="articles" className={"dd-section dd-content-catalog"+(portal?" dd-warcraft-catalog":"")} aria-label={copy.all}>
  <div className="dd-section-head"><h2>{raid?raidLabel:analytics?analyticsLabel:copy.all}</h2>{!analytics&&!raid&&<span className="dd-kicker" aria-live="polite" aria-atomic="true">{filtered.length} / {pool.length} {copy.count}</span>}</div>
  <nav className={"dd-content-switch"+(hubId==="world-of-warcraft"?" dd-analytics-nav":"")} aria-label={copy.viewLabel}>{contentViews.filter(next=>next!=="class-insights"||counts[next]>0||view===next).map(next=>{const Icon=tabIcons[next];return <a key={next} href={viewHref(next)} aria-current={!analytics&&!raid&&view===next?"page":undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();update({view:next,gossip:next!=="news"?null:params.get("gossip")})}}>{portal&&<Icon size={22} aria-hidden="true"/>}{next==="class-insights"&&hubId==="world-of-warcraft"?({tr:"Forever İncelemeleri",en:"Forever Insights",de:"Forever-Einblicke"}[locale]):copy[next]} <span>{counts[next]}</span></a>})}{hubId==="world-of-warcraft"&&<a href={viewHref("class-analytics")} aria-current={analytics?"page":undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();update({view:"class-analytics",q:null,sort:null,gossip:null})}}><BarChart3 size={22} aria-hidden="true"/>{analyticsLabel}</a>}{hubId==="world-of-warcraft"&&<a href={viewHref("raid-guides")} aria-current={raid?"page":undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();update({view:"raid-guides",q:null,sort:null,gossip:null})}}><Swords size={22} aria-hidden="true"/>{raidLabel}</a>}</nav>
  {raid?<RaidGuides locale={locale}/>:analytics?<><Link className="dd-text-link" href={foreverAnalyticsPath(locale)}>{({tr:"Forever Analizleri veri merkezini aç",en:"Open Forever Analytics center",de:"Forever-Statistikzentrum öffnen"}[locale])} <ArrowUpRight size={15}/></Link><ClassAnalytics locale={locale}/></>:<>
  <div className="dd-filter"><label className="dd-search"><Search size={18}/><input aria-label={copy.search} placeholder={copy.search} value={search} onChange={e=>update({q:e.target.value||null},true)}/></label>{!hubId&&<select aria-label={d.filter} value={filter} onChange={e=>update({game:e.target.value||null,view,gossip:gossipOnly?"1":null})}><option value="">{m.all}</option>{hubs.filter(h=>h.slugs.length).map(h=><option key={h.id} value={h.id}>{h.name}</option>)}</select>}<select aria-label={d.latest} value={sort} onChange={e=>update({sort:e.target.value==="newest"?null:e.target.value})}><option value="newest">{d.latest}</option><option value="oldest">{d.oldest}</option></select>{view==="news"&&hasGossip&&<label className="dd-gossip-filter"><input type="checkbox" checked={gossipOnly} onChange={e=>update({view:"news",gossip:e.target.checked?"1":null})}/>{copy.onlyGossip}</label>}</div>
  {filtered.length?(portal?<PortalRows posts={filtered} locale={locale}/>:<GuideCards posts={filtered} locale={locale}/>):<div className="dd-empty"><p>{view==="lore"&&!counts.lore?copy.loreEmpty:copy.empty}</p>{(search||gossipOnly||filter&&!hubId)&&<button type="button" className="dd-text-link" onClick={()=>update({q:null,gossip:null,game:null,sort:null,view:null})}>{copy.reset}</button>}</div>}
  </>}
  {hubId==="world-of-warcraft"&&<style jsx global>{`@media(min-width:1050px){.dd-warcraft-catalog .dd-content-switch.dd-analytics-nav{grid-template-columns:repeat(6,minmax(0,1fr))}.dd-warcraft-catalog .dd-content-switch.dd-analytics-nav a{font-size:12px;gap:5px}}@media(min-width:701px) and (max-width:1049px){.dd-warcraft-catalog .dd-content-switch.dd-analytics-nav{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.dd-warcraft-catalog .dd-content-switch.dd-analytics-nav a:last-child{grid-column:auto}}`}</style>}
 </section>
}
