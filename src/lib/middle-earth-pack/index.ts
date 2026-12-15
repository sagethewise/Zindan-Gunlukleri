import tr from "./tr.json";
import en from "./en.json";
import de from "./de.json";
import type {Locale} from "../i18n";
export const middleEarthPack=(locale:Locale)=>({tr,en,de}[locale]);
export const middleEarthArticle=(locale:Locale,slug:string)=>middleEarthPack(locale).articles.find(a=>a.slug===slug);
