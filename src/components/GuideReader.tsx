import "./hybrid-hub.css";
import {BuildPatchBadge,BuildPatchHistory,isD4Build} from "./BuildPatchStatus";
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
import BuildComparisonPreview from "./BuildComparisonPreview";
import GuideCards from "./GuideCards";
import LegacyCalculator from "./LegacyCalculator";
import RecipeFinder from "./RecipeFinder";
import LegacyChallengeTracker from "./LegacyChallengeTracker";
import {getBuildComparison} from "@/lib/build-comparisons";
import {relatedGuides,guideTool} from "@/lib/related-guides";
import {dungeonOverviewTable} from "@/lib/dungeon-overview";
import {READER_COVER_SIZES} from "@/lib/image-sizes";
/** A 3:1 banner with lettering near its right edge, so the reader shows it whole. */
const POISONS_COVER="/images/professions/profession-poisons-cover.webp";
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
 const comparison=getBuildComparison(post.slug),tool=guideTool(post.slug,locale);
 const recipeProfession=({"alchemy":"Alchemy","blacksmithing":"Blacksmithing","enchanting":"Enchanting","engineering":"Engineering","leatherworking":"Leatherworking","tailoring":"Tailoring","herbalism":"Herbalism","mining":"Mining","skinning":"Skinning","cooking":"Cooking","first-aid":"First Aid","fishing":"Fishing"} as Record<string,string>)[post.slug.replace(/^wow-forever-/,"").replace(/-guide$/,"")];
 const relatedTitle={tr:"İlgili içerikler",en:"Related reading",de:"Weiterführende Beiträge"}[locale];
 return <div className="dd-shell dd-editorial-reader hp-reader" data-dd-build-id={isD4Build(post)?post.slug:undefined}>{content&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>}<div className="dd-reader-head"><Breadcrumbs locale={locale} items={breadcrumbs.map((item,i)=>i===breadcrumbs.length-2?{...item,href:item.path+"?view="+contentKind(post)+"#articles"}:item)} structured={!content}/><div className="hp-story"><div className="hp-story-copy"><div className="dd-kicker mt-5">{contentLabel(post,locale)} · {!isD4Build(post)&&<><time dateTime={dates.published??post.metadata.date}>{new Date(dates.published??post.metadata.date).toLocaleDateString(locale,{year:"numeric",month:"long",day:"numeric"})}</time>{dates.modified&&dates.modified!==dates.published&&<> · {({tr:"Güncellendi",en:"Updated",de:"Aktualisiert"}[locale])}: <time dateTime={dates.modified}>{new Date(dates.modified).toLocaleDateString(locale,{year:"numeric",month:"long",day:"numeric"})}</time></>} · </>}{mins} {d.minutes} · Dungeon Diaries</div><div className="dd-reader-tags">{isGossip(post)&&<span className="dd-gossip-badge">{contentText[locale].gossip}</span>}{post.metadata.tags?.filter(tag=>isGossip(post)?!["News","Gossip"].includes(tag):!isLore(post)||tag!=="News").map(tag=><span key={tag}>{tagLabel(tag,locale)}</span>)}</div><h1>{t.title}</h1><BuildPatchBadge post={post} locale={locale}/><BuildPatchHistory post={post} locale={locale}/><p>{t.summary.replace(/\*\*/g,"")}</p>{isGossip(post)&&<aside className="dd-gossip-note" aria-label={contentText[locale].gossip}>{contentText[locale].notice}</aside>}</div>{post.metadata.coverImage&&<div className={"dd-reader-cover"+(post.metadata.coverImage===POISONS_COVER?" dd-banner-cover":post.slug==="bg3-shadowheart-novel-2027"?" dd-shadowheart-cover":post.metadata.coverImage==="/images/wow-forever-cover.webp"?" dd-forever-cover":post.metadata.coverImage==="/images/wow-world-map.webp"?" dd-azeroth-cover":post.metadata.coverImage==="/images/wow-midnight-logo.webp"?" dd-midnight-cover":post.metadata.coverImage==="/images/wow-twitch-grrgle.webp"?" dd-twitch-cover":post.metadata.coverImage==="/images/poe2-death-recap.webp"?" dd-poe-news-cover":post.metadata.coverImage.startsWith("/images/mtg-")?" dd-mtg-news-cover":"")}><Image priority fill src={post.metadata.coverImage} alt={post.metadata.coverImage===POISONS_COVER?"Poisons":t.title} sizes={post.metadata.coverImage===POISONS_COVER?"(max-width: 1440px) 100vw, 1440px":READER_COVER_SIZES} className="object-cover"/></div>}</div></div>
 <div className="dd-reader-layout"><GuideReaderNav label={d.contents} articleId={post.slug} locale={locale}/><div className="dd-reader-body">{comparison&&<BuildComparisonPreview key={post.slug} locale={locale} guide={comparison}/>}{post.slug==="wow-forever-legacy-system-guide"&&content&&<LegacyCalculator locale={locale}/>}{content&&(recipeProfession||post.slug==="wow-forever-professions-starter-guide")&&<RecipeFinder locale={locale} initialProfession={recipeProfession??""}/>}{html?<article id="dd-article" className="markdown-body" dangerouslySetInnerHTML={{__html:html}}/>:<p>{m.source}</p>}{post.slug==="wow-forever-legacy-system-guide"&&content&&<LegacyChallengeTracker locale={locale}/>}{content&&tool&&<p className="dd-guide-tool-link">{tool.lead} <a href={tool.href}>{tool.label}</a>.</p>}{hub?.id==="dungeons-dragons"&&<Questionnaire locale={locale}/>}{locale!=="tr"&&<Link className="dd-text-link" href={localizedPath("tr","games",post.slug)}>{m.original} ↗</Link>}</div></div>
 {related.length>0&&<section className="dd-section hp-related" aria-label={relatedTitle}><div className="dd-section-head"><h2>{relatedTitle}</h2></div><GuideCards posts={related} locale={locale}/></section>}</div>
}
