import "./hybrid-hub.css";
import {BuildPatchHistory,isD4Build} from "./BuildPatchStatus";
import {contentLabel,contentText,contentKind,isGossip,isLore} from "@/lib/content-kind";
import {articleDates,articleSchema,serializeJsonLd} from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import {localizedPath,type Locale,messages} from "@/lib/i18n";
import {designText,hubForGuide} from "@/lib/game-hubs";
import {getAllPostsByType} from "@/lib/posts";
import {tagLabel} from "@/lib/tag-translations";
import {guideTranslation} from "@/lib/guide-translations";
import {getTranslatedContent} from "@/lib/translated-content";
import {markdownToHtml} from "@/lib/markdownToHtml";
import type {Post} from "@/lib/types";
import Questionnaire from "./Questionnairednd";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import GuideCards from "./GuideCards";
import LegacyCalculator from "./LegacyCalculator";
import RecipeFinder from "./RecipeFinder";
import LegacyChallengeTracker from "./LegacyChallengeTracker";
import {relatedGuides,guideTool} from "@/lib/related-guides";
import {guideSeries,seriesLabel} from "@/lib/guide-series";
import {dungeonOverviewTable} from "@/lib/dungeon-overview";
import {READER_COVER_SIZES} from "@/lib/image-sizes";
import {bannerLettering,coverFit} from "@/lib/cover-fit";
export default async function GuideReader({post,locale}:{post:Post;locale:Locale}){
 const d=designText[locale],m=messages[locale],hub=hubForGuide(post.slug),t=guideTranslation(post,locale);
 const translated=getTranslatedContent(locale,post.slug);
 const articleContent=locale==="tr"?post.content:translated;
 const content=post.slug==="wow-forever-dungeon-overview-guide"&&articleContent?articleContent.replace("<!-- DD_DUNGEON_CATALOG -->",dungeonOverviewTable(locale)):articleContent;
 const tableLabel={tr:"Makale tablosu",en:"Article table",de:"Artikeltabelle"}[locale];
 let tableIndex=0;
 const rawHtml=content?(await markdownToHtml(content,{article:true})).replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi,table=>'<div class="hp-table" tabindex="0" role="region" aria-label="'+tableLabel+' '+(++tableIndex)+'">'+table+'</div>'):"";
 const html=post.slug==="wow-forever-class-tuning-december-4-7-2026"?rawHtml.replace(/<strong>(NERF|BUFF)<\/strong>/g,(_match,kind:string)=>'<span class="dd-tuning-badge dd-tuning-'+kind.toLowerCase()+'">'+(kind==="NERF"?"↓ ":"↑ ")+kind+'</span>'):rawHtml;
 const mins=Math.max(1,Math.ceil((content??"").trim().split(/\s+/).length/220));
 const all=getAllPostsByType("oyun").filter(p=>p.slug!==post.slug&&(locale==="tr"||Boolean(getTranslatedContent(locale,p.slug))));
 const dates=articleDates(post.metadata);
 const breadcrumbs=[...gameBreadcrumbs(locale,hub),{name:t.title,path:localizedPath(locale,"games",post.slug)}];
 const schema=articleSchema({post,title:t.title,description:t.summary,locale,path:localizedPath(locale,"games",post.slug),breadcrumbs});
 const related=relatedGuides(post,all);
 const series=guideSeries(post.slug,all,locale);
 const tool=guideTool(post.slug,locale);
 const recipeProfession=({"alchemy":"Alchemy","blacksmithing":"Blacksmithing","enchanting":"Enchanting","engineering":"Engineering","leatherworking":"Leatherworking","tailoring":"Tailoring","herbalism":"Herbalism","mining":"Mining","skinning":"Skinning","cooking":"Cooking","first-aid":"First Aid","fishing":"Fishing"} as Record<string,string>)[post.slug.replace(/^wow-forever-/,"").replace(/-guide$/,"")];
 const cover=post.metadata.coverImage,fit=cover?coverFit(cover):null;
 const relatedTitle={tr:"İlgili içerikler",en:"Related reading",de:"Weiterführende Beiträge"}[locale];
 return <div className="dd-shell dd-editorial-reader hp-reader" data-dd-build-id={isD4Build(post)?post.slug:undefined}>{content&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>}<Breadcrumbs locale={locale} items={breadcrumbs.map((item,i)=>i===breadcrumbs.length-2?{...item,href:item.path+"?view="+contentKind(post)+"#articles"}:item)} structured={!content}/>
  <div className="dd-reader-layout"><header className="dd-reader-head"><div className="hp-story-copy"><div className="dd-kicker">{contentLabel(post,locale)} · <time dateTime={dates.published??post.metadata.date}>{new Date(dates.published??post.metadata.date).toLocaleDateString(locale,{year:"numeric",month:"long",day:"numeric"})}</time>{dates.modified&&dates.modified!==dates.published&&<> · {({tr:"Güncellendi",en:"Updated",de:"Aktualisiert"}[locale])}: <time dateTime={dates.modified}>{new Date(dates.modified).toLocaleDateString(locale,{year:"numeric",month:"long",day:"numeric"})}</time></>} · {mins} {d.minutes} · <span lang="en">Dungeon Diaries</span></div><div className="dd-reader-tags">{isGossip(post)&&<span className="dd-gossip-badge">{contentText[locale].gossip}</span>}{post.metadata.tags?.filter(tag=>isGossip(post)?!["News","Gossip"].includes(tag):!isLore(post)||tag!=="News").map(tag=><span key={tag}>{tagLabel(tag,locale,post.metadata.tags)}</span>)}</div><h1>{t.title}</h1><p>{t.summary.replace(/\*\*/g,"")}</p>{isGossip(post)&&<aside className="dd-gossip-note" aria-label={contentText[locale].gossip}>{contentText[locale].notice}</aside>}</div>{cover&&fit&&<div className="dd-reader-cover">{fit.whole&&<Image fill src={cover} alt="" aria-hidden="true" sizes={READER_COVER_SIZES} className="dd-cover-backdrop"/>}<Image priority fill src={cover} alt={bannerLettering(cover)??t.title} sizes={READER_COVER_SIZES} style={{objectFit:fit.whole?"contain":"cover",objectPosition:fit.whole?"center":fit.position}}/></div>}<BuildPatchHistory post={post} locale={locale}/></header>
  <GuideReaderNav label={d.contents} articleId={post.slug} locale={locale}/><div className="dd-reader-body">{post.slug==="wow-forever-legacy-system-guide"&&content&&<LegacyCalculator locale={locale}/>}{content&&(recipeProfession||post.slug==="wow-forever-professions-starter-guide")&&<RecipeFinder locale={locale} initialProfession={recipeProfession??""}/>}{html?<article id="dd-article" className="markdown-body" dangerouslySetInnerHTML={{__html:html}}/>:<p>{m.source}</p>}{post.slug==="wow-forever-legacy-system-guide"&&content&&<LegacyChallengeTracker locale={locale}/>}{content&&tool&&<p className="dd-guide-tool-link">{tool.lead} <a href={tool.href}>{tool.label}</a>.</p>}{hub?.id==="dungeons-dragons"&&<Questionnaire locale={locale}/>}{locale!=="tr"&&<Link className="dd-text-link" href={localizedPath("tr","games",post.slug)}>{m.original} ↗</Link>}</div></div>
 {related.length>0&&<section className="dd-section hp-related" aria-label={relatedTitle}><div className="dd-section-head"><h2>{relatedTitle}</h2></div><GuideCards posts={related} locale={locale}/></section>}
 {series&&<nav className="ig-related" aria-label={series.title}><h2>{series.title}</h2><ul>{series.posts.map(p=><li key={p.slug}><Link href={localizedPath(locale,"games",p.slug)}>{seriesLabel(guideTranslation(p,locale).title)}</Link></li>)}</ul></nav>}</div>
}
