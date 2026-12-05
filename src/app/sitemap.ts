import {allHubs} from "@/lib/game-hubs";
import type {MetadataRoute} from "next";
import {localizedPath,locales,type Section} from "@/lib/i18n";
import {getAllPostsByType} from "@/lib/posts";
import {getTranslatedContent} from "@/lib/translated-content";
import {articleDates} from "@/lib/seo";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
const origin="https://zindangunlukleri.com";
function alternateUrls(available: readonly (typeof locales)[number][], section: Section, suffix = "") {
 const languages = Object.fromEntries(available.map(l => [l, origin + localizedPath(l, section, suffix)]));
 return {...languages, "x-default": origin + localizedPath("tr", section, suffix)};
}
const sections:Section[]=["home","games","videos","about","contact"];
export default function sitemap():MetadataRoute.Sitemap{
 const pages:MetadataRoute.Sitemap=sections.flatMap(section=>locales.map(locale=>({url:origin+localizedPath(locale,section),alternates:{languages:alternateUrls(locales,section)}})));
 for(const l of locales)pages.push({url:origin+foreverAnalyticsPath(l),alternates:{languages:{...Object.fromEntries(locales.map(lang=>[lang,origin+foreverAnalyticsPath(lang)])),"x-default":origin+foreverAnalyticsPath("tr")}}});
 for(const h of allHubs)for(const l of locales)pages.push({url:origin+localizedPath(l,"games","hub/"+h.id),alternates:{languages:alternateUrls(locales,"games","hub/"+h.id)}});
 for(const p of getAllPostsByType("oyun")){
  const available=locales.filter(l=>l==="tr"||getTranslatedContent(l,p.slug));
  const dates=articleDates(p.metadata),lastModified=dates.modified??dates.published;
  for(const l of available)pages.push({url:origin+localizedPath(l,"games",p.slug),...(lastModified?{lastModified}:{}),alternates:{languages:alternateUrls(available,"games",p.slug)}});
 }
 return pages;
}
