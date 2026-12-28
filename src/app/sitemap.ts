import {sheetProfile,sheetLanguages} from "@/lib/character-sheet";
import {hogwartsNewSlugs} from "@/lib/hogwarts-content";
import {allHubs} from "@/lib/game-hubs";
import type {MetadataRoute} from "next";
import {localizedPath,locales,universePaths,type Section} from "@/lib/i18n";
import {getAllPostsByType} from "@/lib/posts";
import {getTranslatedContent} from "@/lib/translated-content";
import {articleDates} from "@/lib/seo";
import {dungeonPages,instancePath,raidPages} from "@/lib/instance-pages";
import {classLanguages,classRoutes} from "@/lib/class-pages";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
import {categories,pairs} from "@/lib/universe-catalog";
import {guide,worlds} from "@/lib/world-guide";
import {starCatalog} from "@/lib/star-catalog";
import {slugs as duneSlugs} from "@/components/DuneHub";
import {reviewSlug,reviewDates,editorialUpdate} from "@/lib/dune-review-news";
const origin="https://zindangunlukleri.com";
function alternateUrls(available: readonly (typeof locales)[number][], section: Section, suffix = "") {
 const languages = Object.fromEntries(available.map(l => [l, origin + localizedPath(l, section, suffix)]));
 return {...languages, "x-default": origin + localizedPath("tr", section, suffix)};
}
const sections:Section[]=["home","games","about","contact"];
export const revalidate = 3600;
export default function sitemap():MetadataRoute.Sitemap{
 const pages:MetadataRoute.Sitemap=sections.flatMap(section=>locales.map(locale=>({url:origin+localizedPath(locale,section),alternates:{languages:alternateUrls(locales,section)}})));
 for(const [kind,slugs] of [["dungeon",dungeonPages.map(d=>d.id)],["raid",raidPages.map(r=>r.slug)]] as const)for(const slug of slugs){
  const urls=Object.fromEntries(locales.map(l=>[l,origin+instancePath(l,kind,slug)]));
  for(const l of locales)pages.push({url:urls[l],alternates:{languages:{...urls,"x-default":urls.tr}}});
 }
 for(const route of [[],...classRoutes]){
  const urls=Object.fromEntries(Object.entries(classLanguages(route)).map(([l,path])=>[l,origin+path]));
  for(const l of locales)pages.push({url:urls[l],alternates:{languages:{...urls,"x-default":urls.tr}}});
 }
 for(const l of locales)pages.push({url:origin+foreverAnalyticsPath(l),alternates:{languages:{...Object.fromEntries(locales.map(lang=>[lang,origin+foreverAnalyticsPath(lang)])),"x-default":origin+foreverAnalyticsPath("tr")}}});
 for(const h of allHubs)for(const l of locales)pages.push({url:origin+localizedPath(l,"games","hub/"+h.id),alternates:{languages:alternateUrls(locales,"games","hub/"+h.id)}});
 for(const p of getAllPostsByType("oyun")){
  const available=locales.filter(l=>l==="tr"||getTranslatedContent(l,p.slug));
  const dates=articleDates(p.metadata),lastModified=dates.modified??dates.published;
  for(const l of available)pages.push({url:origin+localizedPath(l,"games",p.slug),...(lastModified?{lastModified}:{}),alternates:{languages:alternateUrls(available,"games",p.slug)}});
 }
 // Index only worlds exposed in the public catalog, not deferred/hidden worlds.
 const suffixes=["",...categories.map(c=>"/hub/"+c.id)];
 for(const {id,world} of pairs){
  const prefix="/hub/"+id+"/"+world;
  suffixes.push(prefix);
  const slugs=world==="dune"?duneSlugs:world==="star-wars"?starCatalog("tr").rows.map(r=>r.slug):worlds.includes(world)?guide(world,"tr").rows.map(r=>r.slug):[];
  for(const slug of slugs)suffixes.push(prefix+"/"+slug);
 }
 for(const suffix of new Set(suffixes)){
  const parts=suffix.split("/");const sheet=sheetProfile(parts[parts.length-2],parts[parts.length-1]);
  const available=sheet?sheetLanguages(parts[parts.length-2],parts[parts.length-1]):suffix.startsWith("/hub/fantastik/harry-potter/")&&hogwartsNewSlugs.some(slug=>suffix.endsWith("/"+slug))?locales.filter(l=>l==="tr"):locales;
  const languages={...Object.fromEntries(available.map(l=>[l,origin+universePaths[l]+suffix])),"x-default":origin+universePaths.tr+suffix};
  for(const l of available)pages.push({url:origin+universePaths[l]+suffix,...(suffix==="/hub/bilimkurgu/dune/"+reviewSlug?{lastModified:editorialUpdate(reviewDates)??reviewDates.publishedAt}:{}),alternates:{languages}});
 }
 return Array.from(new Map(pages.map(page=>[page.url,page] as const)).values());
}
