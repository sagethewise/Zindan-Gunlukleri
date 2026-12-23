import type {CatalogQuery} from "@/lib/content-kind";
import {articleMetadata,pageMetadata,HOME_TITLE,gamesIndexMetadata} from "@/lib/seo";
import {notFound,redirect} from "next/navigation";
import type {Metadata} from "next";
import {localizedPath,messages,locales,type Locale,type Section} from "@/lib/i18n";
import {getAllPostsByType} from "@/lib/posts";
import {getTranslatedContent} from "@/lib/translated-content";
import {guideTranslation} from "@/lib/guide-translations";
import {findHub} from "@/lib/game-hubs";
import {hubSearchTitle} from "@/lib/search-titles";
import {DungeonHome,GameIndex,GameHub} from "@/components/DungeonExperience";
import {DungeonAbout,DungeonContact} from "@/components/DungeonPages";
import GuideReader from "@/components/GuideReader";
import BuildFirini from "@/components/builds/BuildFirini";
import {getBuildsBySeason} from "@/lib/builds";
import {CURRENT_D4_SEASON} from "@/lib/constants";
import BuildDetailPage from "@/components/builds/BuildDetailContent";
import {buildText} from "@/lib/build-i18n";
const sections:Section[]=["home","games","forge","videos","about","contact"];
function resolve(locale:Locale,parts:string[]=[]){
 const section=sections.find(s=>localizedPath(locale,s)==="/"+[locale,parts[0]].filter(Boolean).join("/"));
 if(!section)notFound();
 const suffix=parts.slice(1);
 if(suffix.length&&!["games","forge"].includes(section))notFound();
 if(section==="games"&&suffix.length>1&&(suffix.length!==2||suffix[0]!=="hub"||!findHub(suffix[1])))notFound();
 if(section==="forge"&&suffix.length>1&&(suffix.length!==2||suffix[0]!==(locale==="de"?"saison":"season")||!/^\d+$/.test(suffix[1])))notFound();
 return {locale,section,suffix};
}
/** Metadata for the English and German routes. */
export function localizedMetadata(lang:Locale,parts:string[]=[]):Metadata{
 const {locale,section,suffix}=resolve(lang,parts);const m=messages[locale];const path=localizedPath(locale,section,suffix.join("/"));
 const languages=Object.fromEntries(locales.map(l=>[l,localizedPath(l,section,suffix.map((s,i)=>section==="forge"&&i===0&&suffix.length===2?(l==="de"?"saison":"season"):s).join("/"))]));
 if(section==="games"&&!suffix.length)return gamesIndexMetadata(locale);
 if(section==="games"&&suffix.length===2){const hub=findHub(suffix[1]);if(!hub)notFound();return pageMetadata({title:hubSearchTitle(hub.id,hub.name,locale),description:hub.text[locale],locale,path,languages,image:hub.image})}
 if(section==="games"&&suffix.length===1){const post=getAllPostsByType("oyun").find(p=>p.slug===suffix[0]);if(!post)notFound();const translated=getTranslatedContent(locale,post.slug);const t=guideTranslation(post,locale);const metadata=articleMetadata({post,title:t.title,description:t.summary,locale,path:translated?path:localizedPath("tr","games",post.slug),authorPath:localizedPath(locale,"about"),languages:Object.fromEntries(locales.filter(l=>l==="tr"||getTranslatedContent(l,post.slug)).map(l=>[l,localizedPath(l,"games",post.slug)]))});return translated?metadata:{...metadata,robots:{index:false,follow:true},alternates:{canonical:localizedPath("tr","games",post.slug)}}}
 return pageMetadata({title:section==="home"?HOME_TITLE:m[section],description:m.description,locale,path,languages});
}
/** Pages without query parameters: prerendered or cached per address. */
export async function LocalizedPage({lang,parts}:{lang:Locale;parts?:string[]}){
 const {locale,section,suffix}=resolve(lang,parts);
 if(section==="home")return <DungeonHome locale={locale}/>;
 if(section==="games"){const post=suffix.length===1?getAllPostsByType("oyun").find(p=>p.slug===suffix[0]):undefined;if(!post)notFound();return <GuideReader locale={locale} post={post}/>;}
 if(section==="videos")redirect(localizedPath(locale,"home"));
 if(section==="about")return <DungeonAbout locale={locale}/>;
 if(section==="contact")return <DungeonContact locale={locale}/>;
 if(section==="forge"){if(suffix.length===1)return <div><p className="max-w-6xl mx-auto px-4 py-3 text-sm text-gray-600">{buildText[locale].data}</p><BuildDetailPage locale={locale} params={Promise.resolve({slug:suffix[0]})}/></div>;const season=suffix.length===2?Number(suffix[1]):CURRENT_D4_SEASON;return <BuildFirini builds={await getBuildsBySeason(season)} season={season} isCurrent={season===CURRENT_D4_SEASON} locale={locale}/>;}
 notFound();
}

export function LocalizedGames({locale,query}:{locale:Locale;query:CatalogQuery}){return <GameIndex locale={locale} query={query}/>}
export function LocalizedHub({locale,id,query}:{locale:Locale;id:string;query:CatalogQuery}){const hub=findHub(id);if(!hub)notFound();return <GameHub locale={locale} hub={hub} query={query}/>}
