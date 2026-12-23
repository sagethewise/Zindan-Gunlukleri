import {realmIntro} from "./realm-intros";
import {leadSentences} from "./universe-seo";
import type {Metadata} from "next";
import {localizedPath,locales,messages,universePaths,type Locale,type Section} from "./i18n";
import {BRAND_ICON,HOME_TITLE,SITE_NAME,pageMetadata} from "./seo";

const sections:Section[]=["home","games","videos","about","contact"];
const icons:Metadata["icons"]={icon:[{url:BRAND_ICON,type:"image/png",sizes:"144x144"}],apple:[{url:BRAND_ICON,sizes:"144x144",type:"image/png"}]};

/** Site-wide defaults for a language's root layout. The layout does not know
 * the current path, so canonical, hreflang and og:url belong to the pages. */
export function layoutMetadata(locale:Locale):Metadata{
 const metadata=pageMetadata({title:SITE_NAME,description:messages[locale].description,locale,path:"/"});
 delete metadata.alternates;
 delete metadata.openGraph?.url;
 return {...metadata,icons};
}

/** Default metadata for a known path: use it directly, or spread it and
 * override the fields a page defines itself. */
export function pathMetadata(locale:Locale,path:string):Metadata{
 const section=sections.find(s=>localizedPath(locale,s)===path);
 const base=universePaths[locale];
 const suffix=path===base||path.startsWith(base+"/")?path.slice(base.length):null;
 const languages=suffix!==null?Object.fromEntries(locales.map(l=>[l,universePaths[l]+suffix])):section?Object.fromEntries(locales.map(l=>[l,localizedPath(l,section)])):undefined;
 const intro=suffix===null?undefined:realmIntro(suffix===""?undefined:suffix.replace(/^\/hub\//,""),locale);
 return pageMetadata({title:section==="home"?HOME_TITLE:SITE_NAME,description:intro?leadSentences(intro.lead):messages[locale].description,locale,path,languages});
}
