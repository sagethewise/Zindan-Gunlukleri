import "server-only";
import data from "./character-sheet-details.json";
type SheetRecord={n:number;title:string;set:number;role:string;general:string;nuances:string;note:string;sourceSpoiler:boolean};
type SheetDetails=SheetRecord&{variants:(SheetRecord&{portrait:string|null})[]};
const details:Record<string,Record<string,SheetDetails>>=data;
export const sheetDetails=(world:string,slug:string)=>details[world]?.[slug];
