import "server-only";
import data from "./character-sheet-details.json";
import localized from "./character-sheet-translated-details.json";
import type {Locale} from "./i18n";
type SheetRecord={n:number;title:string;set:number;role:string;general:string;nuances:string;note:string;sourceSpoiler:boolean};
type SheetDetails=SheetRecord&{variants:(SheetRecord&{portrait:string|null})[]};
const details:Record<string,Record<string,SheetDetails>>=data;
const translations:Record<string,Record<string,Partial<Record<Locale,SheetDetails>>>>=localized;
export const sheetDetails=(world:string,slug:string,locale:Locale="tr")=>locale==="tr"?details[world]?.[slug]:translations[world]?.[slug]?.[locale];
