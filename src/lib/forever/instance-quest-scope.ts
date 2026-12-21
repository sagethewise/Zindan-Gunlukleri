// A relationship in a quest graph is not evidence of an instance objective.
// Explicitly reviewed chain-only steps stay in their anchor's expandable details.
export const reviewedFollowups:Record<string,Record<number,{id:number;name:string}[]>>={
 "kroldok-stronghold":{94983:[{id:94997,name:"Lingering Essence"},{id:94998,name:"Curios of Curiosity"}]},
 "ruins-of-lordaeron":{97288:[{id:97289,name:"Unending Torment · 2"},{id:97290,name:"Unending Torment · intermediate"},{id:97291,name:"Unending Torment · 3"},{id:97292,name:"Unending Torment · 4"}]},
 "alcaz-prison":{95262:[{id:95263,name:"Somber News"},{id:95264,name:"Shaw Needs To Know"}],95309:[{id:95483,name:"Thrall Needs to Know"}]},
};
const chainOnlyByInstance:Record<string,{id:number;name:string}[]>={...Object.fromEntries(Object.entries(reviewedFollowups).map(([slug,anchors])=>[slug,Object.values(anchors).flat()])), "razorfen-downs":[{id:93604,name:"Agamaggan's Blood"},{id:93606,name:"Not on Squealing Terms"}]};
export const normalizeName=(name:string)=>name.trim().toLowerCase().replace(/[’‘]/g,"'");
export function isChainOnly(slug:string,q:{id?:number|null;name:string}){
 if(slug==="blackmaw-hold"&&q.id===96246)return true; // Superseded identity, retained in the historical archive.
 return Boolean(chainOnlyByInstance[slug]?.some(r=>r.id===q.id||normalizeName(r.name)===normalizeName(q.name)));
}
export function followupsFor(slug:string,id:number|undefined){return id==null?[]:reviewedFollowups[slug]?.[id]??[]}
