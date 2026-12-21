// A relationship in a quest graph is not evidence of an instance objective.
// Explicitly reviewed chain-only steps stay in their anchor's expandable details.
export const reviewedFollowups:Record<string,Record<number,{id:number;name:string}[]>>={
 "kroldok-stronghold":{94983:[{id:94997,name:"Lingering Essence"},{id:94998,name:"Curios of Curiosity"}]},
 "alcaz-prison":{95262:[{id:95263,name:"Somber News"},{id:95264,name:"Shaw Needs To Know"}],95309:[{id:95483,name:"Thrall Needs to Know"}]},
};
const chainOnlyByInstance:Record<string,{id:number;name:string}[]>={...Object.fromEntries(Object.entries(reviewedFollowups).map(([slug,anchors])=>[slug,Object.values(anchors).flat()])), "razorfen-downs":[{id:93604,name:"Agamaggan's Blood"},{id:93606,name:"Not on Squealing Terms"}]};
export const normalizeName=(name:string)=>name.trim().toLowerCase().replace(/[’‘]/g,"'");
export function isChainOnly(slug:string,q:{id?:number|null;name:string}){
 return Boolean(chainOnlyByInstance[slug]?.some(r=>r.id===q.id||normalizeName(r.name)===normalizeName(q.name)));
}
export function followupsFor(slug:string,id:number|undefined){return id==null?[]:reviewedFollowups[slug]?.[id]??[]}
