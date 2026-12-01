import type {CatalogEntry,Lang} from "./forge-catalog";
export function skillDescription(entry:CatalogEntry,locale:Lang){
 if(!entry.reference||!entry.skillReference)return undefined;
 const d=entry.skillReference.descriptions;
 if(locale==="tr"&&d.tr)return {text:d.tr,language:"tr" as const};
 if(d.en)return {text:d.en,language:"en" as const};
 if(d.tr)return {text:d.tr,language:"tr" as const};
}
export function skillClassCounts(entries:CatalogEntry[],classes:readonly string[]){
 return Object.fromEntries(classes.map(key=>[key,entries.filter(e=>e.reference&&e.skillReference&&e.classKey===key).length]));
}
