import {Fragment} from "react";
import {AlertTriangle,Crosshair,Heart,MapPin,Shield,Swords,UserRound} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import type {InstanceExtra,Preparation} from "@/lib/instance-extra";
import {MapPreview} from "./InstanceMaps";
import {chainPhases,type ChainPhase,type ChainPlan} from "@/lib/quest-chain-plan";
import "./forever-guide.css";
const everpath="https://everpath.zindangunlukleri.com";
const pick=(locale:Locale)=>(tr:string,en:string,de:string)=>({tr,en,de})[locale];

/** Which trash enemy dies first, and why. */
export function TrashOrder({trash,locale}:{trash:InstanceExtra["trash"];locale:Locale}){
 if(!trash.length)return null;
 const t=pick(locale),kind={healer:t("Healer","Healer","Heiler"),caster:t("Caster","Caster","Zauberer"),melee:t("Melee","Melee","Nahkämpfer")};
 return <section className="fg-block"><h4>{t("Trash: önce kimi öldür","Trash: who to kill first","Trash: wen zuerst töten")}</h4>{trash.map(w=><Fragment key={w.part??""}>{w.part&&<h5>{w.part}</h5>}<p>{w.pull}</p>
  <ol className="fg-steps fg-steps--two">{w.rows.map(x=><li key={x.name}><div><p className="fg-name"><strong>{x.name}</strong><span>{kind[x.kind]}</span>{x.tested&&<span className="is-tested">{t("Denendi","Tested","Erprobt")}</span>}</p><p>{x.tip}</p></div></li>)}</ol></Fragment>)}</section>;
}
const roleIcon={Tank:Shield,Healer:Heart,"Melee DPS":Swords,"Ranged DPS":Crosshair};
export function BossRoles({roles,locale}:{roles:InstanceExtra["roles"][string];locale:Locale}){
 return <dl className="fg-roles">{roles.map(r=>{const Icon=roleIcon[r.role];return <div key={r.role} data-role={r.role.split(" ")[0].toLowerCase()}><dt><Icon size={16} aria-hidden="true"/>{locale==="de"?r.role.replace("Healer","Heiler"):r.role}</dt><dd>{r.tip}</dd></div>})}</dl>;
}
/** What a boss does, for raids whose ability list is written by hand. */
export function BossMechanics({mechanics,locale}:{mechanics:InstanceExtra["mechanics"][string];locale:Locale}){
 return <section className="fg-block"><p>{mechanics.summary}</p><h4>{pick(locale)("Yetenekleri","What it does","Fähigkeiten")}</h4><dl className="fg-roles">{mechanics.rows.map(m=><div key={m.name}><dt className="fg-mechanic">{m.name}</dt><dd>{m.text}</dd></div>)}</dl></section>;
}
const sideName=(side:string,locale:Locale)=>side==="alliance"?pick(locale)("Alliance","Alliance","Allianz"):side==="horde"?"Horde":"";
/** What the quest itself does not tell you: who must be summoned, what to bring, where to click. */
export function QuestNote({id,extra}:{id:number;extra:InstanceExtra}){
 return extra.notes[id]?<p className="fg-warning fg-quest-note"><AlertTriangle size={18} aria-hidden="true"/><span>{extra.notes[id]}</span></p>:null;
}
/** Says once per page where those notes come from. */
export function QuestNoteSource({extra,locale}:{extra:InstanceExtra;locale:Locale}){
 if(!Object.keys(extra.notes).length)return null;
 return <p className="dd-dalaran-note">{pick(locale)("Ünlem işaretli notlar görevin kendisinin söylemediği koşulları anlatır. Yazılı rehberlere ve Classic kayıtlarına dayanır; oyunda denemedik, Forever’da farklı olabilir.","Notes with a warning sign tell you what the quest itself does not. They come from written guides and Classic records; we have not played them, and Forever may differ.","Hinweise mit Warnzeichen nennen, was die Quest selbst nicht verrät. Sie stammen aus schriftlichen Guides und Classic-Daten; von uns nicht gespielt, in Forever sind Abweichungen möglich.")}</p>;
}
/** One quest's chain in play order, split into pre-quests, the dungeon's own steps and following quests. A chain that another quest on the page already shows is only pointed to. */
export function QuestChain({id,plan,extra,locale}:{id:number;plan:ChainPlan;extra:InstanceExtra;locale:Locale}){
 const t=pick(locale),own=plan[id];
 if(!own)return null;
 const link=(root:number)=><a href={"#chain-"+root}>{extra.quests[root].name}</a>;
 if(own.shownAt!==undefined)return <p className="fg-note fg-chain-ref">{t("Bu görev","This quest is step","Diese Quest ist Schritt")} {own.step} {t("numaralı adım, zincir","in the chain shown at","der Kette bei")} {link(own.shownAt)}{t(" görevinde.",".",".")}</p>;
 const {steps,choice,classic}=extra.chains[id],from=own.shared?.steps??0,phases=chainPhases(steps,extra.inside,extra.onTheWay,extra.atEntrance);
 const names=[...new Set(classic.map(q=>extra.quests[q].name))];
 const place=extra.raid?t("Raid","raid","Raid"):t("Zindan","dungeon","Dungeon");
 const title:Record<ChainPhase,string>={before:t("Ön görevler (pre-quest)","Pre-quests: before the "+place,"Vorquests: vor dem "+place),inside:t(place+" içinde","Inside the "+place,"Im "+place),entrance:t(place+" girişinin önünde","Just outside the "+place,"Vor dem Eingang des "+place+"s"),way:t(place+" görevi açıkken, içeri girmeden önce","With the "+place+" quest open, before you go in","Mit offener "+place+"-Quest, bevor du hineingehst"),between:t("Arada: "+place.toLowerCase()+" dışında","In between: outside the "+place,"Dazwischen: außerhalb des "+place+"s"),after:t("Sonraki görevler (following quest)","Following quests: after the "+place,"Folgequests: nach dem "+place)};
 const count=(phase:ChainPhase)=>phases?.filter(p=>p===phase).length??0,insideSteps=phases?.flatMap((p,i)=>p==="inside"||p==="entrance"?[i+1]:[])??[];
 const amount=(n:number)=>n?n+" "+(n===1?t("adım","step","Schritt"):t("adım","steps","Schritte")):t("yok","none","keine");
 // Steps that stand next to each other in the same phase share one heading.
 const groups:{phase:ChainPhase|null;start:number;steps:number[][]}[]=[];
 steps.slice(from).forEach((ids,i)=>{const phase=phases?.[from+i]??null,last=groups.at(-1);if(last&&last.phase===phase)last.steps.push(ids);else groups.push({phase,start:from+i,steps:[ids]})});
 const quest=(q:number,withSide:boolean,noted:boolean)=>{const row=extra.quests[q],side=withSide?sideName(row.side,locale):"";return <Fragment key={q}><p className="fg-name"><a href={everpath+"/quests/"+q}>{row.name}</a>{side&&<span>{side}</span>}{q===id&&<span className="fg-here">{t("Bu görev","This quest","Diese Quest")}</span>}</p>{row.where&&<p className="fg-place"><MapPin size={14} aria-hidden="true"/>{row.where}</p>}{Boolean(row.objectives?.length)&&<p>{t("Hedef","Goal","Ziel")}: {row.objectives!.join(", ")}</p>}{row.turnIn&&<p>{t("Teslim","Turn in","Abgabe")}: {row.turnIn}</p>}{noted&&<QuestNote id={q} extra={extra}/>}</Fragment>};
 return <section className="fg-block" id={"chain-"+id}><h5>{t("Görev zinciri","Quest chain","Questkette")} · {amount(steps.length)}</h5>
  {phases&&<dl className="fg-chain-facts"><div><dt>{t("Ön görev","Pre-quests","Vorquests")}</dt><dd>{amount(count("before"))}</dd></div><div className="is-inside"><dt>{count("inside")?t(place+" içinde yapılan","Done inside the "+place,"Im "+place+" erledigt"):t(place+" girişinde yapılan","Done outside the "+place+" entrance","Vor dem "+place+" erledigt")}</dt><dd>{t(insideSteps.join(", ")+". adım",(insideSteps.length>1?"steps ":"step ")+insideSteps.join(", "),(insideSteps.length>1?"Schritte ":"Schritt ")+insideSteps.join(", "))}</dd></div>{(["way","between"] as const).map(p=>count(p)>0&&<div key={p}><dt>{p==="way"?t("İçeri girmeden önce","Before you go in","Bevor du hineingehst"):t("Arada, dışarıda","In between, outside","Dazwischen, außerhalb")}</dt><dd>{amount(count(p))}</dd></div>)}<div><dt>{t("Sonraki görev","Following quests","Folgequests")}</dt><dd>{amount(count("after"))}</dd></div></dl>}
  {own.shared&&<p>{t("İlk","The first","Die ersten")} {from} {t("adım, zinciri","steps are the same as in the chain at","Schritte sind dieselben wie in der Kette bei")} {link(own.shared.with)}{t(" ile aynı.",".",".")}</p>}
  {groups.map(g=><Fragment key={g.start}>{g.phase&&<h6 className={"fg-phase"+(g.phase==="inside"||g.phase==="entrance"?" is-inside":"")}>{title[g.phase]}</h6>}<ol className={"fg-steps fg-steps--chain"+(g.steps.length>5?" fg-steps--long":"")+(g.phase==="inside"||g.phase==="entrance"?" is-inside":"")} start={g.start+1} style={{counterReset:"fg "+g.start}}>{g.steps.map((ids,i)=>{const current=ids.includes(id),sides=new Set(ids.map(q=>extra.quests[q].side)).size>1,perSide=sides&&new Set(ids.map(q=>extra.quests[q].side)).size===ids.length&&ids.every(q=>extra.quests[q].side!=="both");
   return <li key={ids[0]} className={current?"is-current":undefined} aria-current={current?"step":undefined}><div>{ids.length>1&&<p className="fg-step-note">{choice.includes(g.start+i)&&!perSide?t("Bunlardan birini bitirmen yeterli","One of these is enough","Eine davon genügt"):sides?t("Tarafına göre","Depends on your faction","Je nach Fraktion"):t("Bu adımın görevleri","Quests in this step","Quests in diesem Schritt")}</p>}{ids.map((q,n)=>quest(q,sides,!ids.includes(id)&&extra.notes[q]!==extra.notes[ids[n+1]]))}</div></li>})}</ol></Fragment>)}
  {names.length>0&&<p className="fg-note">{t("Şu adımların sırası Classic kayıtlarına dayanıyor","The order of these steps comes from Classic records","Die Reihenfolge dieser Schritte stammt aus Classic-Daten")}: {names.join(", ")}.</p>}</section>;
}
/** Hand-written steps for the few quests the game does not explain. */
export function QuestGuide({guide,quest,locale}:{guide:Preparation;quest:number;locale:Locale}){
 const t=pick(locale);
 return <section className="fg-block"><h5>{guide.title}</h5><p className="fg-warning"><AlertTriangle size={18} aria-hidden="true"/><span>{guide.warning}</span></p><p>{guide.intro}</p>
  <div className={guide.map?"fg-with-map":undefined}><ol className="fg-steps">{guide.steps.map(s=><li key={s.questId??s.title} className={s.questId===quest?"is-current":undefined}><div><p className="fg-name">{s.questId?<a href={everpath+"/quests/"+s.questId}>{s.title}</a>:<strong>{s.title}</strong>}{s.questId===quest&&<span className="fg-here">{t("Bu zindanın görevi","This dungeon’s quest","Quest dieses Dungeons")}</span>}</p>
   {s.npcs&&<p className="fg-place"><UserRound size={14} aria-hidden="true"/>{s.npcs}</p>}<p className="fg-place"><MapPin size={14} aria-hidden="true"/>{s.where}</p><p>{s.text}{s.item&&<> <a href={everpath+"/items/"+s.item.id}>{s.item.name}</a></>}</p>
   {s.optional&&<p><strong>{t("İsteğe bağlı","Optional","Optional")}:</strong> {s.optional.text} <a href={everpath+"/quests/"+s.optional.questId}>{s.optional.questName}</a></p>}</div></li>)}</ol>
  {guide.map&&<div className="fg-map"><MapPreview src={guide.map.src} alt={guide.map.title} onError={()=>{}} locale={locale}/><p className="fg-note">{guide.map.note}</p></div>}</div></section>;
}
