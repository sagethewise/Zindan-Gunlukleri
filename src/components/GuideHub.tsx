import {pageMetadata} from "@/lib/seo";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import {middleEarthDepth} from "@/lib/middle-earth-depth";
import {universeDepth} from "@/lib/universe-depth";
import WorldMark,{sky} from "./WorldMark";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {ArrowUpRight} from "lucide-react";
import {type Locale,universePaths,universeLabels,messages,localizedPath} from "@/lib/i18n";
import {worlds,guide} from "@/lib/world-guide";
import type {CSSProperties} from "react";
import {designText} from "@/lib/game-hubs";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import DuneTabs from "./DuneTabs";


export function GuideHub({locale,world,crumbs}:{locale:Locale;world:string;crumbs:{name:string;path:string}[]}){
 const {name,rows,keys,labels}=guide(world,locale);
 const i=worlds.indexOf(world),accent=["#f5ce8c","#e0d698","#ffa390","#f5c878","#ffda88","#ccfff3"][i];
 const intro=rows[0].body;
 return <div className="dd-shell dd-games-hub dd-warcraft-hub dd-game-portal dd-edition-page dd-universe-editorial" data-world={world} style={{"--hub-accent":accent,"--edition-accent":accent,"--edition-dark":"#111925","--edition-panel":"#1e2c3e","--edition-glow":["#4d5181","#415c37","#68303b","#774627","#315c8e","#417c80"][i],"--edition-line":"#657489"} as CSSProperties}>
 <Breadcrumbs locale={locale} items={crumbs}/>
 <section style={{background:world==="lord-of-the-rings"?"linear-gradient(90deg,#0a1516 0%,#0a1516d9 27%,#0a151633 63%,#0a151600 100%),url(/images/universes/lord-of-the-rings.webp) center / cover no-repeat":sky(world)}} className="dd-warcraft-hero dd-edition-hero dd-universe-hero" aria-labelledby="game-hub-title">
 <div className="dd-warcraft-hero-center">{world==="lord-of-the-rings"?<><span className="dd-universe-hero-kicker">{{tr:"Evren",en:"Universe",de:"Universum"}[locale]}</span><h1 id="game-hub-title" className="dd-universe-title">{name}</h1><p className="dd-universe-intro">{{tr:"Orta Dünya’nın tarihi, halkları, güçleri ve unutulmaz hikâyeleri üzerine kapsamlı bir rehber.",en:"A comprehensive guide to the history, peoples, powers and unforgettable stories of Middle-earth.",de:"Ein umfassender Wegweiser durch die Geschichte, Völker, Mächte und unvergesslichen Geschichten Mittelerdes."}[locale]}</p></>:<><h1 id="game-hub-title" className="sr-only">{name}</h1><WorldMark world={world}/></>}
 {world!=="lord-of-the-rings"&&<p className="dd-warcraft-brand" lang="en">DUNGEON DIARIES</p>}
 {world!=="lord-of-the-rings"&&<p className="dd-warcraft-subtitle">{labels.slice(1,5).join(" · ")}</p>}
 <Link className="dd-warcraft-everpath" href={rows[2].href}>{{tr:"Okuma rehberi",en:"Reading guide",de:"Lesetipp"}[locale]} <ArrowUpRight size={15}/></Link></div></section>
 {world==="warcraft"&&<div style={{display:"flex",gap:24,justifyContent:"center",paddingTop:16}}><Link className="dd-text-link" href={localizedPath(locale,"games","azeroth-warcraft-universe-lore-guide")}>Warcraft Lore ↗</Link><Link className="dd-text-link" href={localizedPath(locale,"games","hub/world-of-warcraft")}>World of Warcraft ↗</Link></div>}
 <DuneTabs guide={{name,intro}} locale={locale} labels={labels} keysList={keys} rows={rows}/></div>
}
function story(locale:Locale,world:string,slug:string){
 const a=guide(world,locale).rows.find(r=>r.slug===slug);
 if(!a)notFound();return a;
}
export function guideInfo(locale:Locale,world:string,slug:string){
 const a=story(locale,world,slug);
 return pageMetadata({title:a.title+" | "+guide(world,locale).name,description:a.body,locale,path:a.href,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,guide(world,l).base+"/"+slug])),image:a.image});
}
export function GuideReader({locale,world,slug}:{locale:Locale;world:string;slug:string}){
 const {name,category,base:hub,keys,rows}=guide(world,locale);
 const a=story(locale,world,slug),root=universePaths[locale],labels=universeLabels[locale],back=hub+"#"+keys[a.group];
 const depth=world==="lord-of-the-rings"?middleEarthDepth(slug,locale):universeDepth(world,slug,locale);
 const related=rows.filter(r=>r.slug!==slug).sort((x,y)=>Number(y.group===a.group)-Number(x.group===a.group)).slice(0,3);
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <div className="dd-shell dd-editorial-reader">
 <div className="dd-reader-head"><Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[category==="anime"?3:2],path:root+"/hub/"+category},{name,path:hub,href:back},{name:a.title,path:a.href}]}/>
 <div className="dd-kicker mt-5"><time dateTime="2026-12-14">{new Date("2026-12-14T12:00Z").toLocaleDateString(locale,{dateStyle:"long",timeZone:"UTC"})}</time> · Dungeon Diaries</div>
 <div className="dd-reader-tags"><span>{name}</span><span>{a.label}</span>{isSpoiler(a.href)&&<SpoilerAlert locale={locale}/>}</div><h1>{a.title}</h1>
 <div className="dd-reader-cover"><Image priority fill src={a.image} sizes="100vw" alt="" className="object-cover"/></div></div>
 <div className="dd-reader-layout"><GuideReaderNav key={slug} label={designText[locale].contents} articleId={world+"-"+slug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <h2 id="intro">{t("Genel bakış","Overview","Überblick")}</h2><p>{a.body}</p>
 {depth?<>{depth.sections.map((section,i)=><section key={i}><h2 id={"lore-"+i}>{section.title}</h2><p>{section.body}</p></section>)}<h2 id="focus">{t("Yakından bakış","A closer look","Ein genauerer Blick")}</h2><p>{a.more}</p><h2 id="sources">{t("Kaynaklar ve ileri okuma","Sources and further reading","Quellen und weiterführende Literatur")}</h2><ul>{depth.sources.map(s=><li key={s.title}>{s.url?<a href={s.url}>{s.title} ↗</a>:s.title}</li>)}</ul></>:<><h2 id="focus">{t("Yakından bakış","A closer look","Ein genauerer Blick")}</h2><p>{a.more}</p></>}
 {slug==="hbo"&&<a href="https://press.wbd.com/us/media-release/hbo-original-series-harry-potter-and-philosophers-stone-debut-around-world-christmas">HBO · Warner Bros. Discovery ↗</a>}
 {slug==="season-two"&&<a href="https://frieren-anime.jp/onair/">Frieren · On Air ↗</a>}
 {slug==="midnight"&&<a href="https://worldofwarcraft.blizzard.com/en-us/news/24264417">Blizzard · Midnight ↗</a>}
 
 </article><Link className="dd-text-link" href={back}>← {name} · {a.label}</Link></div></div>
 <section className="dd-section"><div className="dd-section-head"><h2>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</h2></div><div className="dd-guide-grid">{related.map(r=><Link key={r.slug} className="dd-guide-card group" href={r.href}><div className="dd-guide-image"><Image src={r.image} alt="" fill sizes="360px" className="object-cover"/></div><div className="dd-guide-info"><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><span className="dd-kicker">{r.label}</span>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</div><h3>{r.title}</h3>{!isSpoiler(r.href)&&<p>{r.body}</p>}</div></Link>)}</div></section></div>
}