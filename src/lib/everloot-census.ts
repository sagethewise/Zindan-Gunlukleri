export const classNames=["Hunter","Paladin","Druid","Warrior","Mage","Shaman","Warlock","Priest","Rogue"] as const;
export type CensusCell={label:string;count:number;share:number};
export type EverlootCensus={source:"everloot";dataAsOf:string;from:string;to:string;characters:number;installs:number;classes:CensusCell[];factions:CensusCell[];levels:CensusCell[];licence:"CC BY-SA 4.0"};
const obj=(v:unknown):Record<string,unknown>|null=>v!==null&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:null;
const date=(v:unknown):v is string=>typeof v==="string"&&Number.isFinite(Date.parse(v));
const count=(v:unknown):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0;
const share=(v:unknown):v is number=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1;
export function normalizeEverloot(body:unknown):EverlootCensus|null{
 const root=obj(body),answer=obj(root?.answer),page=obj(answer?.page),window=obj(page?.window),scope=obj(page?.scope);
 if(!answer||answer.connected!==true||!date(answer.dataAsOf)||!page||scope?.id!=="all"||window?.id!=="week"||!date(window.from)||!date(window.to)||Date.parse(window.from)>Date.parse(window.to)||!count(page.characters)||page.characters===0||!count(page.installs)||!Array.isArray(page.cells)||page.licence!=="CC BY-SA 4.0")return null;
 const cells=page.cells.map(obj).filter((v):v is Record<string,unknown>=>v!==null);
 function select(slice:string,labels:readonly string[]):CensusCell[]{
  const seen=new Set<string>(),out:CensusCell[]=[];
  for(const c of cells){if(c.slice!==slice||typeof c.label!=="string"||!labels.includes(c.label)||!count(c.count)||!share(c.share))continue;
   if(seen.has(c.label))return [];seen.add(c.label);out.push({label:c.label,count:c.count,share:c.share});}
  return out;
 }
 const classes=select("class",classNames),factions=select("faction",["Alliance","Horde"]),levels=select("level",["Level 1–9","Level 10–19","Level 20–29","Level 30–39","Level 40–49","Level 50–59","Level At 60"]);
 if(!classes.length)return null;
 return {source:"everloot",dataAsOf:answer.dataAsOf,from:window.from,to:window.to,characters:page.characters,installs:page.installs,classes,factions,levels,licence:"CC BY-SA 4.0"};
}
