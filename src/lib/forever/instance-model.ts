import wingDefinitions from "./instance-wings.json";
export type InstanceKind="dungeon"|"raid";
export type InstanceSummary={id:number;name:string;kind:InstanceKind;players:number|null;levelRange:[number,number]|null;zones:string[];status:string;announced:boolean};
export type LootRow={id:number;name:string;boss:string|null;encounterId:number|null;slot:string|null;quality:string|null;source:string;scope:"boss"|"trash"|"notable";itemLevel:number|null;requiredLevel:number|null;timesSeen:number|null;dropChanceKills:number|null;dropChancePercent:number|null};
export type InstanceDetail=InstanceSummary&{bosses:string[];loot:LootRow[];entrances:{zone:string;x:number|null;y:number|null}[];savedAt:string;build:string|null};
export type Guide={name:string;note:string[]|null;prep:string[][];bosses:{name:string;tip:string[]|null;evidence:string|null;wing:string|null}[];quests:{id:number|null;name:string;goal:string[]|null;faction:string|null}[];updatedAt:string};
export type InstanceBundle={instance:InstanceDetail|null;guide:Guide|null;instanceStatus:"available"|"missing"|"unavailable";guideStatus:"available"|"missing"|"unavailable"};
export type InstanceCard={id:string;name:string;kind:"new"|"classic";min:number;max:number;zone:string;group:number};
/** Maraudon is one instance with two entrances, so its three parts share one page. Old addresses and archive records still name the parts. */
const mergedWings:Record<string,string>={"maraudon-foulspore":"maraudon","maraudon-wicked":"maraudon","maraudon-earth":"maraudon"};
export const currentSlug=(slug:string)=>Object.hasOwn(mergedWings,slug)?mergedWings[slug]:slug;
export const wingDefinition=(slug:string)=>wingDefinitions.find(w=>w.slug===slug);
export const parentSlug=(slug:string)=>wingDefinition(slug)?.parentSlug??slug;
export const wingLabel=(slug:string)=>wingDefinition(slug)?.wing??null;
export const guideSlugFor=(slug:string)=>wingDefinition(slug)?.guideSlug??slug;
export const isWing=(slug:string)=>Boolean(wingDefinition(slug));
const normalize=(s:string)=>s.toLowerCase().replace(/^the\s+/,"").replace(/[^a-z0-9]/g,"");
const aliases:Record<string,string>={"stockade":"stormwindstockade","sunken-temple":"sunkentemple","zulfarrak":"zulfarrak"};
export function matchInstance(rows:InstanceSummary[],slug:string,name:string,kind:InstanceKind){
 const parent=parentSlug(slug),key=aliases[parent]??normalize(parent),nameKey=normalize(name);
 const matches=rows.filter(r=>r.kind===kind&&(normalize(r.name)===key||!isWing(slug)&&normalize(r.name)===nameKey));
 return matches.length===1?matches[0]:null;
}
export function mergeDungeonCards<T extends InstanceCard>(cards:T[],rows:InstanceSummary[]):T[]{
 return cards.map(c=>{const row=matchInstance(rows,c.id,c.name,"dungeon");if(!row||!row.announced||isWing(c.id))return c;
 // Editorial level recommendations and faction/wing data may differ from provider game fields; do not overwrite them.
 return {...c,group:row.players??c.group};});
}
