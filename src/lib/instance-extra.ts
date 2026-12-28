import type {Locale} from "./i18n";
import {wowName} from "./wow-names-de";
import {bossTactic,wingTactics,type LocalText,type TacticRole,type TrashTarget} from "./forever/guides/dungeon-tactics";
import {interiorMap,isDrawnMap,mapBucket,sharedInteriorMap} from "./forever/guides/interior-maps";
import {questPreparation} from "./forever/guides/quest-preparation";
import chains from "./forever/guides/quest-chains.json";

export type ChainStep={id:number;name:string;side:string;level:number;where:string;classic:boolean};
export type Preparation={quests:number[];bosses:string[];title:string;warning:string;intro:string;map?:{src:string;title:string;note:string};
 steps:{questId?:number;title:string;npcs:string;where:string;text:string;item?:{id:number;name:string};optional?:{text:string;questId:number;questName:string}}[]};
export type InstanceExtra={trash:{pull:string;rows:{name:string;kind:TrashTarget["kind"];tested:boolean;tip:string}[]}|null;
 roles:Record<string,{role:TacticRole;tip:string}[]>;chains:Record<string,ChainStep[]>;preparation:Preparation[];interior:{path:string;drawn:boolean;shared:boolean}|null};

type SavedQuest={name:string;side:string;level:number;npc:string;zone:string;x:number;y:number};
const quests=chains.quests as Record<string,SavedQuest>,saved=chains.chains as Record<string,Record<string,number[]>>;

/** Everything a dungeon page shows beyond the shared guide, in one language, so the browser receives only its own page's text. */
export function instanceExtra(slug:string,bosses:string[],locale:Locale):InstanceExtra{
 const lang=locale==="tr"?0:locale==="en"?1:2,local=(v:LocalText)=>v[lang];
 const wing=wingTactics(slug),own=saved[slug]??{},map=interiorMap(slug);
 const place=(...parts:(string|undefined)[])=>parts.filter(Boolean).join(" · ");
 return {
  trash:wing&&{pull:local(wing.pull),rows:wing.trash.map(x=>({name:x.name,kind:x.kind,tested:Boolean(x.tested),tip:local(x.tip)}))},
  roles:Object.fromEntries(bosses.flatMap(name=>{const found=bossTactic(name);return found?[[name,found.roles.map(r=>({role:r.role,tip:local(r.tip)}))]]:[]})),
  chains:Object.fromEntries(Object.entries(own).map(([root,ids])=>[root,ids.map(id=>{const q=quests[id];return {id,name:q.name,side:q.side,level:q.level,where:place(q.npc,wowName(q.zone,locale),q.x+", "+q.y),classic:chains.classicLinks.includes(id)}})])),
  preparation:questPreparation.filter(g=>g.quests.some(id=>own[id])).map(g=>({quests:g.quests,bosses:g.bosses,title:local(g.title),warning:local(g.warning),intro:local(g.intro),
   map:g.map&&{src:mapBucket+g.map.file+".webp",title:local(g.map.title),note:local(g.map.note)},
   steps:g.steps.map(s=>({questId:s.questId,title:local(s.title),npcs:s.npcs?.join(", ")??"",where:place(s.place,s.zone&&wowName(s.zone,locale),s.coordinates?.join(", ")),text:local(s.text),
    item:s.itemId?{id:s.itemId,name:s.itemName??""}:undefined,optional:s.optional&&{text:local(s.optional.text),questId:s.optional.questId,questName:s.optional.questName}}))})),
  interior:map?{path:map,drawn:isDrawnMap(slug),shared:sharedInteriorMap(slug)}:null};
}
