import {createForeverRepository} from "./repository";
export const journeySlugs:Record<string,string[]>={class:['druid','hunter','mage','paladin','priest','rogue','shaman','warlock','warrior'],profession:['alchemy','blacksmithing','cooking','enchanting','engineering','first-aid','fishing','herbalism','leatherworking','mining','skinning','tailoring','lockpicking']};
const id=(v:unknown)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>0&&v<=999999999;
const text=(v:unknown)=>typeof v==='string'&&v.trim().length>0;
const num=(v:unknown)=>v===null||typeof v==="number"&&Number.isSafeInteger(v)&&v>=0&&v<=9999;
const nullableText=(v:unknown)=>v===null||typeof v==='string';
export function validJourney(kind:string,slug:string){return Object.hasOwn(journeySlugs,kind)&&journeySlugs[kind].includes(slug)}
export function parseJourney(r:any,kind:string,slug:string){
 if(!validJourney(kind,slug)||r?.source!=='supabase-archive'||r.kind!==kind||r.slug!==slug||r.valid!==true||!Array.isArray(r.rows)||r.rows.length>250||!Number.isSafeInteger(r.total)||r.total<r.rows.length||r.rows.length!==Math.min(r.total,250))throw Error('Invalid journey archive');
 const ids=new Set();
 for(const x of r.rows){
  if(!id(x?.id)||ids.has(x.id)||!text(x.name)||!['indexed','detailed'].includes(x.status)||!num(x.requiredLevel)||!nullableText(x.faction)||!nullableText(x.zone)||!num(x.candidateSkill)||!Array.isArray(x.candidateVersions)||x.candidateVersions.length>5||x.candidateVersions.some((v:unknown)=>v!=='1.1.15')||!Array.isArray(x.curatedSources)||x.curatedSources.length>20||x.curatedSources.some((v:unknown)=>!text(v))||!Array.isArray(x.recipes)||x.recipes.length>30||(!x.candidateVersions.length&&!x.curatedSources.length&&!x.recipes.length)||x.candidateSkill!==null&&(!x.candidateVersions.length||kind!=='profession')||kind==='class'&&x.recipes.length||kind==='profession'&&x.curatedSources.length)throw Error('Invalid journey quest');
  ids.add(x.id);
  for(const y of x.recipes){if(!id(y?.spellId)||!text(y.name)||!num(y.learnAtSkill)||!nullableText(y.skillSource)||y.inForeverClient!==null&&typeof y.inForeverClient!=='boolean')throw Error('Invalid journey recipe')}
 }
 return r;
}
export function createJourneyService(repo=createForeverRepository()){return async (kind:string,slug:string)=>{if(!validJourney(kind,slug))throw Error("Invalid journey query");return parseJourney(await repo.journeyQuests(kind,slug),kind,slug)}}
