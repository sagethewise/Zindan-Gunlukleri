import {characterCardsFor} from "@/lib/character-sheet";
import {characters} from "@/lib/realm-characters";
import Spoiler from "./Spoiler";
import WorkSheet from "./WorkSheet";
import {workFacts,workSummary} from "@/lib/work-facts";
import LorePager from "./LorePager";
import RealmPerson from "./RealmPerson";
import RealmScreen from "./DuneScreen";
import {spoilerSafeDescription} from "@/lib/universe-seo";
import {RealmLabels} from "./RealmLabels";
import {pageMetadata} from "@/lib/seo";
import {starDepth} from "@/lib/star-depth";
import {characterDepth} from "@/lib/character-depth";
import {leadSentences} from "@/lib/universe-seo";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import s from "./DuneDiscover.module.css";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {type Locale,universePaths,universeLabels,messages,localizedPath} from "@/lib/i18n";
import {starCatalog,keys,starBase} from "@/lib/star-catalog";
import {designText} from "@/lib/game-hubs";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import DuneTabs from "./DuneTabs";

export function StarHub({locale}:{locale:Locale}){
 const {labels,rows}=starCatalog(locale);
 return <>
 <section className={s.cinematicHero+" "+s.starHero} aria-labelledby="game-hub-title">
 <h1 id="game-hub-title">{{tr:"Star Wars Evreni",en:"The Star Wars Universe",de:"Das Star-Wars-Universum"}[locale]}</h1>
 <p>{{tr:"Uzak, çok uzak bir galakside Güç, kadim gelenekler ve özgürlük mücadelesi.",en:"In a galaxy far, far away: the Force, ancient traditions and the struggle for freedom.",de:"In einer weit, weit entfernten Galaxis: die Macht, alte Traditionen und der Kampf um Freiheit."}[locale]}</p>
 </section>
 <DuneTabs star locale={locale} labels={labels} keysList={keys} rows={rows} characterCards={characterCardsFor("star-wars",locale,starBase(locale),characters("star-wars",locale))}/></>
}
function getStory(locale:Locale,slug:string){
 const article=starCatalog(locale).rows.find(r=>r.slug===slug);
 if(!article)notFound();
 return article;
}
export function starInfo(locale:Locale,slug:string){
 const a=getStory(locale,slug);
 const open=characterDepth("star-wars",slug,locale)?.intro;
 return pageMetadata({title:open?{tr:a.title+" kimdir? Star Wars’taki hikâyesi",en:"Who is "+a.title+" in Star Wars? Story and films",de:"Wer ist "+a.title+" in Star Wars? Rolle und Filme"}[locale]:a.title+" | Star Wars",description:open?leadSentences(open):isSpoiler(a.href)?workSummary("star-wars",slug,locale)??spoilerSafeDescription(a.title,"Star Wars",locale):a.body,locale,path:a.href,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,starBase(l)+"/"+slug])),image:a.image});
}
export function StarReader({locale,slug}:{locale:Locale;slug:string}){
 const a=getStory(locale,slug),root=universePaths[locale],labels=universeLabels[locale],hub=starBase(locale),back=hub+"#"+keys[a.group];
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 if(slug.startsWith("character-"))return <RealmPerson locale={locale} world={"star-wars"} slug={slug} hub={hub} rows={starCatalog(locale).rows}/>;
 const depth=starDepth(slug,locale);
 const related=starCatalog(locale).rows.filter(b=>b.slug!==slug).sort((x,y)=>Number(y.group===a.group)-Number(x.group===a.group)).slice(0,3);
 return <div className={"dd-shell dd-editorial-reader "+s.reader}>
 <div className="dd-reader-head"><Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[1],path:root+"/hub/bilimkurgu"},{name:"Star Wars",path:hub,href:back},{name:a.title,path:a.href}]}/>
 <div className="dd-kicker mt-5"><time dateTime="2026-12-14">{new Date("2026-12-14T12:00Z").toLocaleDateString(locale,{dateStyle:"long",timeZone:"UTC"})}</time> · Dungeon Diaries</div>
 <div className="dd-reader-tags"><span>Star Wars</span><span>{a.label}</span>{isSpoiler(a.href)&&<SpoilerAlert locale={locale}/>}</div><h1>{a.title}</h1><RealmLabels locale={locale} world="star-wars" section={keys[a.group]} slug={slug}/>
 <div className="dd-reader-cover"><Image priority fill src={a.image} sizes="100vw" alt="" className="object-cover"/></div></div>
 <div className="dd-reader-layout"><GuideReaderNav key={slug} label={designText[locale].contents} articleId={"sw-"+slug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <WorkSheet data={workFacts("star-wars",slug,locale)} locale={locale}/>
 <RealmScreen locale={locale} world="star-wars" slug={slug}/>
 <Spoiler locale={locale} enabled={isSpoiler(a.href)}>
 <h2 id="intro">{t("Genel bakış","Overview","Überblick")}</h2><p>{a.body}</p>
 <h2 id="focus">{a.group===3?t("Okuma önerisi","Reading notes","Lesetipp"):a.group===7?t("Oyun önerisi","Playing tips","Spieltipps"):t("İzleme önerisi","Viewing notes","Sehtipp")}</h2><p>{a.more}</p>
 {depth&&<>{depth.sections.map((section,i)=><section key={i}><h2 id={"depth-"+i}>{section.title}</h2><p>{section.body}</p></section>)}</>}
 </Spoiler>
 {depth&&<><h2 id="sources">{t("Kaynaklar ve ileri okuma","Sources and further reading","Quellen und weiterführende Literatur")}</h2><ul>{depth.sources.map(s=><li key={s.title}>{s.url?<a href={s.url}>{s.title} ↗</a>:s.title}</li>)}</ul></>}
 {a.source&&<p><a href={a.source}>StarWars.com ↗</a></p>}
 </article>{keys[a.group]==="lore"?<LorePager locale={locale} items={starCatalog(locale).rows.filter(b=>keys[b.group]==="lore")} slug={slug} back={back}/>:<Link className="dd-text-link" href={back}>← Star Wars · {a.label}</Link>}</div></div>
 {keys[a.group]!=="lore"&&<section className="dd-section"><div className="dd-section-head"><h2>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</h2></div><div className="dd-guide-grid">{related.map(r=><Link key={r.slug} className="dd-guide-card group" href={r.href}><div className="dd-guide-image"><Image src={r.image} alt="" fill sizes="360px" className="object-cover"/></div><div className="dd-guide-info"><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><span className="dd-kicker">{r.label}</span>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</div><h3>{r.title}</h3>{!isSpoiler(r.href)&&<p>{r.body}</p>}</div></Link>)}</div></section>}</div>
}