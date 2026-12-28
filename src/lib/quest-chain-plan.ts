import type {SavedChain} from "./instance-extra";

/** Where each quest's chain is written out: under the quest itself, or under another one that already includes every step. */
export type ChainPlan=Record<number,{shownAt?:number;step?:number;shared?:{with:number;steps:number}}>;
const sameStep=(a:number[]|undefined,b:number[])=>a?.length===b.length&&b.every(id=>a.includes(id));

/** Quests of one dungeon often sit on the same chain, so each chain is written once and the others point to it. */
export function planChains(ids:number[],chains:Record<number,SavedChain>):ChainPlan{
 const plan:ChainPlan={},shown:number[]=[],size=(id:number)=>chains[id].steps.flat().length;
 for(const id of [...new Set(ids)].filter(x=>chains[x]).sort((a,b)=>size(b)-size(a))){
  const own=chains[id].steps,covers=(root:number)=>{const all=new Set(chains[root].steps.flat());return own.flat().every(q=>all.has(q))};
  const host=shown.find(covers);
  if(host!==undefined){plan[id]={shownAt:host,step:chains[host].steps.findIndex(s=>s.includes(id))+1};continue}
  const start=(root:number)=>{let n=0;while(n<own.length&&!own[n].includes(id)&&sameStep(chains[root].steps[n],own[n]))n++;return n};
  const best=shown.map(root=>({with:root,steps:start(root)})).sort((a,b)=>b.steps-a.steps)[0];
  plan[id]=best&&best.steps>2&&!plan[best.with].shared?{shared:best}:{};
  shown.push(id);
 }
 return plan;
}

export type ChainPhase="before"|"inside"|"entrance"|"way"|"between"|"after";
/** Splits a chain at the dungeon: what comes first, what is done inside, and what follows. Without a step inside there is nothing to split. */
export function chainPhases(steps:number[][],inside:number[],onTheWay:number[]=[],atEntrance:number[]=[]):ChainPhase[]|null{
 const done=steps.map(s=>s.some(id=>inside.includes(id))),first=done.indexOf(true),last=done.lastIndexOf(true);
 if(first<0)return null;
 return steps.map((s,i)=>done[i]?s.filter(id=>inside.includes(id)).every(id=>atEntrance.includes(id))?"entrance":"inside":s.some(id=>onTheWay.includes(id))?"way":i<first?"before":i>last?"after":"between");
}
