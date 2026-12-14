import en from "./books-en.json";
import de from "./books-de.json";
import type {Locale} from "../i18n";

export function localizedBooks(world:string,locale:Locale){
 if(locale==="tr"||!Object.hasOwn(en,world))return [];
 return {en,de}[locale][world as keyof typeof en];
}
