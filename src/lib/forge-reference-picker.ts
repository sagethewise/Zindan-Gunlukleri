import type {CatalogEntry,Lang} from "./forge-catalog";
import type {Gear,Skill,Board,RunePair} from "./forge-planner";
export type PickerKind="item"|"aspect"|"skill"|"paragon_board"|"glyph"|"rune";
export function pickerResults(entries:CatalogEntry[],kind:PickerKind,locale:Lang,classKey:string,allClasses:boolean,query:string){
 const q=query.trim().toLocaleLowerCase(locale);
 return entries.filter(e=>e.reference===true&&e.channel==="historical"&&e.kind===kind&&!!e.texts[locale]&&(allClasses||e.classKey===classKey||(kind!=="skill"&&(!e.classKey||["all","generic","any"].includes(e.classKey))))&&(!q||[e.texts[locale]!.name,...(e.aliases??[]),e.equipmentReference?.itemType??"",e.equipmentReference?.category??""].some(s=>s.toLocaleLowerCase(locale).includes(q)))).sort((a,b)=>a.texts[locale]!.name.localeCompare(b.texts[locale]!.name,locale));
}
export function referenceGearSelection(entry:CatalogEntry,locale:Lang):Partial<Gear>|undefined{
 if(!entry.reference||entry.channel!=="historical"||!entry.id.startsWith("reference:")||!entry.texts[locale])return;
 const name=entry.texts[locale]!.name.slice(0,160);
 if(entry.kind==="item")return {item:name,itemReference:entry.id,archiveRef:undefined,archiveStats:undefined};
 if(entry.kind==="aspect")return {aspect:name,aspectReference:entry.id,archiveRef:undefined};
}
export function referenceSkillSelection(entry:CatalogEntry,locale:Lang):Skill|undefined{
 if(!entry.reference||entry.channel!=="historical"||entry.kind!=="skill"||!entry.id.startsWith("reference:")||!entry.texts[locale])return;
 return {name:entry.texts[locale]!.name.slice(0,120),rank:"",reference:entry.id};
}

export function referenceBoardSelection(entry:CatalogEntry,locale:Lang,kind:"paragon_board"|"glyph"):Partial<Board>|undefined{
 if(!entry.reference||entry.channel!=="historical"||entry.kind!==kind||!entry.id.startsWith("reference:")||!entry.texts[locale])return;
 const name=entry.texts[locale]!.name.slice(0,120);
 return kind==="paragon_board"?{name,boardReference:entry.id}:{glyph:name,glyphReference:entry.id};
}
export function referenceRuneSelection(entry:CatalogEntry,locale:Lang,position:"first"|"second"):Partial<RunePair>|undefined{
 if(!entry.reference||entry.channel!=="historical"||entry.kind!=="rune"||!entry.id.startsWith("reference:")||!entry.texts[locale])return;
 const name=entry.texts[locale]!.name.slice(0,120);
 return position==="first"?{first:name,firstReference:entry.id}:{second:name,secondReference:entry.id};
}

// Manual edits detach historical provenance without discarding user-entered affixes.
export function manualGearEdit(field:"item"|"aspect",value:string):Partial<Gear>{
 return field==="item"?{item:value,itemReference:undefined,archiveRef:undefined,archiveStats:undefined}:{aspect:value,aspectReference:undefined,archiveRef:undefined};
}
