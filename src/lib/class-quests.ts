import type {ClassQuest,ClassTrainer} from "./class-data";

/** Separate quests that share one name inside a chain. */
export type QuestLine={name:string;quests:ClassQuest[]};
export type QuestSide={side:string;chains:QuestLine[][]};
const setTwo=["An Earnest Proposition","Just Compensation","Saving the Best for Last","Anthion's Parting Words"];
const within=(id:number,...ranges:[number,number][])=>ranges.some(([a,b])=>id>=a&&id<=b);
/** Repeatable or raid-bound turn-ins at 58+ that would bury the real class quests of those levels. */
export const rewardKinds=["set2","zulgurub","ahnqiraj","atiesh"] as const;
export function rewardKind([id,name]:ClassQuest):typeof rewardKinds[number]|undefined{
 if(setTwo.includes(name))return "set2";
 if(within(id,[8041,8119],[8141,8148]))return "zulgurub";
 if(within(id,[8316,8316],[8376,8382],[8556,8558],[8689,8712]))return "ahnqiraj";
 if(name.startsWith("Atiesh"))return "atiesh";
}
export function questLines(quests:ClassQuest[]):QuestLine[]{
 return [...new Set(quests.map(q=>q[1]))].map(name=>({name,quests:quests.filter(q=>q[1]===name)}));
}
/** Levels in order (0 = not recorded, last), then faction, then chains in play order. */
export function questLevels(quests:ClassQuest[]):{level:number;sides:QuestSide[]}[]{
 const rest=quests.filter(q=>!rewardKind(q)),levels=[...new Set(rest.map(q=>q[2]))].sort((a,b)=>(a||99)-(b||99));
 return levels.map(level=>({level,sides:["A","H",""].flatMap(side=>{
  const own=rest.filter(q=>q[2]===level&&q[3]===side),groups=[...new Set(own.map(q=>q[6]))].map(c=>own.filter(q=>q[6]===c));
  // Single quests with one name are the same quest from different givers.
  const single=questLines(groups.filter(g=>g.length===1).flat()).map(line=>[line]),chains=[...groups.filter(g=>g.length>1).map(questLines),...single];
  return own.length?[{side,chains}]:[];
 })}));
}
export const questRewards=(quests:ClassQuest[])=>rewardKinds.flatMap(kind=>{const lines=questLines(quests.filter(q=>rewardKind(q)===kind));return lines.length?[{kind,lines}]:[]});

export const capitals:Record<"A"|"H",string[]>={A:["Stormwind City","Ironforge","Darnassus"],H:["Orgrimmar","Thunder Bluff","Undercity"]};
export type TrainerZone={zone:string;places:{place:string;trainers:ClassTrainer[]}[]};
const zones=(list:ClassTrainer[]):TrainerZone[]=>[...new Set(list.map(n=>n.zone))].map(zone=>{const own=list.filter(n=>n.zone===zone);return {zone,places:[...new Set(own.map(n=>n.place))].map(place=>({place,trainers:own.filter(n=>n.place===place)}))}});
/** A faction's trainers, capitals first and always listed, so a capital without one is visible too. */
export function trainerZones(list:ClassTrainer[],side:"A"|"H"){
 const own=zones(list.filter(n=>n.side===side));
 return {cities:capitals[side].map(zone=>own.find(z=>z.zone===zone)??{zone,places:[]}),other:own.filter(z=>!capitals[side].includes(z.zone))};
}
export const neutralZones=(list:ClassTrainer[])=>zones(list.filter(n=>!n.side));
