import {pageMetadata} from "@/lib/seo";
import {starDepth} from "@/lib/star-depth";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import WorldMark,{sky} from "./WorldMark";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {ArrowUpRight} from "lucide-react";
import {type Locale,universePaths,universeLabels,messages,localizedPath} from "@/lib/i18n";
import {starCatalog,keys,starBase} from "@/lib/star-catalog";
import {designText} from "@/lib/game-hubs";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import DuneTabs from "./DuneTabs";

export function StarHub({locale}:{locale:Locale}){
 const {labels,rows}=starCatalog(locale);
 return <>
 <section style={{background:sky("star-wars")}} className="dd-warcraft-hero dd-edition-hero dd-universe-hero" aria-labelledby="game-hub-title">
 <div className="dd-warcraft-hero-center"><h1 id="game-hub-title" className="sr-only">Star Wars</h1><WorldMark world={"star-wars"}/>
 <p className="dd-warcraft-brand" lang="en">DUNGEON DIARIES</p>
 <p className="dd-warcraft-subtitle">{{tr:"Filmler, diziler ve animasyonlarla galaksinin izini sür.",en:"Explore the galaxy through film, TV and animation.",de:"Entdecke die Galaxis in Filmen, Serien und Animationen."}[locale]}</p>
 <Link className="dd-warcraft-everpath" href={rows[0].href}>{{tr:"Başlangıç rehberi",en:"Starter guide",de:"Einstieg"}[locale]} <ArrowUpRight size={15}/></Link></div></section>
 <DuneTabs star locale={locale} labels={labels} keysList={keys} rows={rows}/></>
}
function getStory(locale:Locale,slug:string){
 const article=starCatalog(locale).rows.find(r=>r.slug===slug);
 if(!article)notFound();
 return article;
}
export function starInfo(locale:Locale,slug:string){
 const a=getStory(locale,slug);
 return pageMetadata({title:a.title+" | Star Wars",description:a.body,locale,path:a.href,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,starBase(l)+"/"+slug])),image:a.image});
}
export function StarReader({locale,slug}:{locale:Locale;slug:string}){
 const a=getStory(locale,slug),root=universePaths[locale],labels=universeLabels[locale],hub=starBase(locale),back=hub+"#"+keys[a.group];
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const depth=starDepth(slug,locale);
 const related=starCatalog(locale).rows.filter(b=>b.slug!==slug).sort((x,y)=>Number(y.group===a.group)-Number(x.group===a.group)).slice(0,3);
 return <div className="dd-shell dd-editorial-reader">
 <div className="dd-reader-head"><Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[1],path:root+"/hub/bilimkurgu"},{name:"Star Wars",path:hub,href:back},{name:a.title,path:a.href}]}/>
 <div className="dd-kicker mt-5"><time dateTime="2026-12-14">{new Date("2026-12-14T12:00Z").toLocaleDateString(locale,{dateStyle:"long",timeZone:"UTC"})}</time> · Dungeon Diaries</div>
 <div className="dd-reader-tags"><span>Star Wars</span><span>{a.label}</span>{isSpoiler(a.href)&&<SpoilerAlert locale={locale}/>}</div><h1>{a.title}</h1>
 <div className="dd-reader-cover"><Image priority fill src={a.image} sizes="100vw" alt="" className="object-cover"/></div></div>
 <div className="dd-reader-layout"><GuideReaderNav key={slug} label={designText[locale].contents} articleId={"sw-"+slug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <h2 id="intro">{t("Genel bakış","Overview","Überblick")}</h2><p>{a.body}</p>
 <h2 id="focus">{a.group===3?t("Okuma önerisi","Reading notes","Lesetipp"):a.group===7?t("Oyun önerisi","Playing tips","Spieltipps"):t("İzleme önerisi","Viewing notes","Sehtipp")}</h2><p>{a.more}</p>
 {depth&&<>{depth.sections.map((section,i)=><section key={i}><h2 id={"depth-"+i}>{section.title}</h2><p>{section.body}</p></section>)}<h2 id="sources">{t("Kaynaklar ve ileri okuma","Sources and further reading","Quellen und weiterführende Literatur")}</h2><ul>{depth.sources.map(s=><li key={s.title}>{s.url?<a href={s.url}>{s.title} ↗</a>:s.title}</li>)}</ul></>}
 {a.source&&<p><a href={a.source}>StarWars.com ↗</a></p>}
 </article><Link className="dd-text-link" href={back}>← Star Wars · {a.label}</Link></div></div>
 <section className="dd-section"><div className="dd-section-head"><h2>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</h2></div><div className="dd-guide-grid">{related.map(r=><Link key={r.slug} className="dd-guide-card group" href={r.href}><div className="dd-guide-image"><Image src={r.image} alt="" fill sizes="360px" className="object-cover"/></div><div className="dd-guide-info"><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><span className="dd-kicker">{r.label}</span>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</div><h3>{r.title}</h3>{!isSpoiler(r.href)&&<p>{r.body}</p>}</div></Link>)}</div></section></div>
}