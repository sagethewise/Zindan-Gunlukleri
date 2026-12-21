import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {messages,localizedPath,universePaths,universeLabels,type Locale} from "@/lib/i18n";
import {designText} from "@/lib/game-hubs";
import {pageMetadata,absoluteUrl} from "@/lib/seo";
import {currentReview,reviewArt,reviewCopy,reviewDates,reviewSlug,reviewSources,trilogyRatings,formatEditorialDate,editorialUpdate} from "@/lib/dune-review-news";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import EditorialNewsDates from "./EditorialNewsDates";
import s from "./DuneDiscover.module.css";
import styles from "./DuneReviewArticle.module.css";

const hubPath=(locale:Locale)=>universePaths[locale]+"/hub/bilimkurgu/dune";
export function reviewNewsInfo(locale:Locale){
 const c=reviewCopy[locale],path=hubPath(locale)+"/"+reviewSlug;
 const meta=pageMetadata({title:c.title,description:c.seo,locale,path,image:reviewArt.cover,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,hubPath(l)+"/"+reviewSlug]))});
 const modified=editorialUpdate(reviewDates);
 return {...meta,openGraph:{...meta.openGraph,type:"article" as const,publishedTime:reviewDates.publishedAt,...(modified?{modifiedTime:modified}:{})}};
}
export default function DuneReviewArticle({locale}:{locale:Locale}){
 const c=reviewCopy[locale],r=currentReview,hub=hubPath(locale),root=universePaths[locale],labels=universeLabels[locale],number=(n:number)=>n.toLocaleString(locale);
 const sources=[
  ["Rotten Tomatoes · Dune: Part Three",reviewSources.partThree],
  ["Rotten Tomatoes · Dune (2021)",reviewSources.dune],
  ["Rotten Tomatoes · Dune: Part Two",reviewSources.partTwo],
  ["IMDb · Dune: Part Three",reviewSources.imdb],
  [c.cinemaSource,reviewSources.cinema],[c.roundup,reviewSources.reviewRoundup],[c.official,reviewSources.official],
 ];
 const modified=editorialUpdate(reviewDates);
 const schema={"@context":"https://schema.org","@type":"NewsArticle",headline:c.title,description:c.summary,mainEntityOfPage:absoluteUrl(hub+"/"+reviewSlug),image:[reviewArt.cover],datePublished:reviewDates.publishedAt,...(modified?{dateModified:modified}:{}),author:{"@type":"Organization",name:"Dungeon Diaries",url:absoluteUrl("/")},publisher:{"@type":"Organization",name:"Dungeon Diaries",url:absoluteUrl("/")},inLanguage:locale};
 return <div className={"dd-shell dd-editorial-reader "+s.reader}>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
 <div className="dd-reader-head">
 <Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[1],path:root+"/hub/bilimkurgu"},{name:"Dune",path:hub,href:hub+"#news"},{name:c.title,path:hub+"/"+reviewSlug}]}/>
 <div className="dd-reader-tags">{c.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
 <h1>{c.title}</h1>
 <EditorialNewsDates locale={locale} {...reviewDates} reader/>
 <p className="dd-kicker">Dungeon Diaries</p><p className={styles.lead}>{c.summary}</p>
 <div className="dd-reader-cover"><Image priority fill src={reviewArt.cover} sizes="(min-width:1440px) 1376px, 96vw" alt={c.coverCredit} className="object-cover"/></div><a className={styles.credit} href={reviewSources.official}>{c.coverCredit} ↗</a>
 </div>
 <div className="dd-reader-layout"><GuideReaderNav label={designText[locale].contents} articleId={reviewSlug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <p>{c.intro}</p>
 <h2 id="scores">{c.scores}</h2>
 <p className={styles.dateline}>{c.snapshot}: <time dateTime={r.asOf}>{formatEditorialDate(r.asOf,locale)}</time></p>
 <div className={styles.scorePanel}>
 <figure className={styles.poster}><Image src={reviewArt.poster} alt="Dune: Part Three" width={280} height={420} sizes="(max-width:600px) 140px, 200px" className={styles.posterImage}/><figcaption><a href={reviewSources.poster}>{c.artCredit} ↗</a></figcaption></figure>
 <div className={styles.scoreMain}>
 <h3>Dune: Part Three (2026)</h3><p className={styles.facts}>{c.director}: Denis Villeneuve · {c.release}: {formatEditorialDate("2026-12-18",locale)} · {c.runtime}</p>
 <div className={styles.primaryScores}>
 <a href={reviewSources.partThree} className={styles.score}><span>{c.critics} · Tomatometer</span><strong>{r.critic}%</strong><small>{number(r.criticCount)} {c.reviews}</small></a>
 <a href={reviewSources.partThree} className={styles.score}><span>{c.audience} · Popcornmeter</span><strong>{number(r.audience)}%</strong><small>{number(r.verifiedAudienceMinimum)}+ {c.verifiedRatings}</small></a>
 </div></div></div>
 <div className={styles.secondaryScores}>
 <a className={styles.score} href={reviewSources.imdb}><span>IMDb</span><strong>{number(r.imdb)}<small>/10</small></strong><small>{number(r.imdbVotesApprox)} {c.votes}</small></a>
 <a className={styles.score} href={reviewSources.imdb}><span>Metacritic · Metascore</span><strong>{r.metascore}<small>/100</small></strong><small>{c.viaImdb}</small></a>
 <a className={styles.score} href={reviewSources.cinema}><span>CinemaScore</span><strong>{r.cinemaScore}</strong><small>{c.openingNight}</small></a>
 </div>
 <p className={styles.note}>{c.provisional}</p>
 <h2 id="trilogy">{c.comparison}</h2>
 <div className={styles.comparison}>
 <div className={styles.legend}><span><i className={styles.criticKey}/>{c.critics}</span><span><i className={styles.audienceKey}/>{c.audience}</span></div>
 {trilogyRatings.map(f=> <div className={styles.film} key={f.title}>
 <a href={f.source}>{f.title} <ArrowUpRight size={14}/></a>
 {([["critic",f.critic,c.critics],["audience",f.audience,c.audience]] as const).map(([kind,value,label])=><div className={styles.barRow} key={kind}><span className={styles.barLabel}>{label}</span><div className={styles.track} aria-hidden="true"><span className={kind==="critic"?styles.criticBar:styles.audienceBar} style={{width:value+"%"}}/></div><strong>{value}%</strong></div>)}
 </div>)}
 </div><p>{c.difference}</p>
 <h2 id="reception">{c.reception}</h2><p>{c.receptionText} <a href={reviewSources.reviewRoundup}>Yahoo Entertainment ↗</a></p>
 <h2 id="editorial">{c.editorial}</h2><p>{c.editorialText}</p>
 <h2 id="sources">{c.sources}</h2><ul>{sources.map(([label,url])=><li key={url}><a href={url}>{label} ↗</a></li>)}</ul>
 </article><Link className="dd-text-link" href={hub+"#news"}>← {c.more}</Link></div></div></div>
}
