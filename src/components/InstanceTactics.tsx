import {Fragment} from "react";
import {AlertTriangle,Crosshair,Heart,MapPin,Shield,Swords,UserRound} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import type {InstanceExtra,Preparation} from "@/lib/instance-extra";
import {MapPreview} from "./InstanceMaps";
import type {ChainPlan} from "@/lib/quest-chain-plan";
import "./forever-guide.css";
const everpath="https://everpath.zindangunlukleri.com";
const pick=(locale:Locale)=>(tr:string,en:string,de:string)=>({tr,en,de})[locale];

/** Which trash enemy dies first, and why. */
export function TrashOrder({trash,locale}:{trash:InstanceExtra["trash"];locale:Locale}){
 if(!trash)return null;
 const t=pick(locale),kind={healer:t("Healer","Healer","Heiler"),caster:t("Caster","Caster","Zauberer"),melee:t("Melee","Melee","Nahkämpfer")};
 return <section className="fg-block"><h4>{t("Trash: önce kimi öldür","Trash: who to kill first","Trash: wen zuerst töten")}</h4><p>{trash.pull}</p>
  <ol className="fg-steps fg-steps--two">{trash.rows.map(x=><li key={x.name}><div><p className="fg-name"><strong>{x.name}</strong><span>{kind[x.kind]}</span>{x.tested&&<span className="is-tested">{t("Denendi","Tested","Erprobt")}</span>}</p><p>{x.tip}</p></div></li>)}</ol></section>;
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
/** One quest's chain in play order. A chain that another quest on the page already shows is only pointed to. */
export function QuestChain({id,plan,extra,locale}:{id:number;plan:ChainPlan;extra:InstanceExtra;locale:Locale}){
 const t=pick(locale),own=plan[id];
 if(!own)return null;
 const link=(root:number)=><a href={"#chain-"+root}>{extra.quests[root].name}</a>;
 if(own.shownAt!==undefined)return <p className="fg-note fg-chain-ref">{t("Bu görev","This quest is step","Diese Quest ist Schritt")} {own.step} {t("numaralı adım, zincir","in the chain shown at","der Kette bei")} {link(own.shownAt)}{t(" görevinde.",".",".")}</p>;
 const {steps,choice,classic}=extra.chains[id],from=own.shared?.steps??0,here=new Set(extra.instanceQuests.map(q=>q.id));
 const names=[...new Set(classic.map(q=>extra.quests[q].name))];
 const quest=(q:number,withSide:boolean)=>{const row=extra.quests[q],side=withSide?sideName(row.side,locale):"";return <Fragment key={q}><p className="fg-name"><a href={everpath+"/quests/"+q}>{row.name}</a>{side&&<span>{side}</span>}{(q===id||here.has(q))&&<span className="fg-here">{t("Bu zindanın görevi","This dungeon’s quest","Quest dieses Dungeons")}</span>}</p>{row.where&&<p className="fg-place"><MapPin size={14} aria-hidden="true"/>{row.where}</p>}{Boolean(row.objectives?.length)&&<p>{t("Hedef","Goal","Ziel")}: {row.objectives!.join(", ")}</p>}{row.turnIn&&<p>{t("Teslim","Turn in","Abgabe")}: {row.turnIn}</p>}</Fragment>};
 return <section className="fg-block" id={"chain-"+id}><h5>{t("Görev zinciri","Quest chain","Questkette")} · {steps.length} {t("adım","steps","Schritte")}</h5>
  {own.shared&&<p>{t("İlk","The first","Die ersten")} {from} {t("adım, zinciri","steps are the same as in the chain at","Schritte sind dieselben wie in der Kette bei")} {link(own.shared.with)}{t(" ile aynı.",".",".")}</p>}
  <ol className={"fg-steps fg-steps--chain"+(steps.length-from>5?" fg-steps--long":"")} start={from+1} style={{counterReset:"fg "+from}}>{steps.slice(from).map((ids,i)=>{const current=ids.includes(id),sides=new Set(ids.map(q=>extra.quests[q].side)).size>1;
   return <li key={ids[0]} className={current?"is-current":undefined} aria-current={current?"step":undefined}><div>{ids.length>1&&<p className="fg-step-note">{choice.includes(from+i)?t("Bunlardan birini bitirmen yeterli","One of these is enough","Eine davon genügt"):sides?t("Tarafına göre","Depends on your faction","Je nach Fraktion"):t("Bu adımın görevleri","Quests in this step","Quests in diesem Schritt")}</p>}{ids.map(q=>quest(q,sides))}</div></li>})}</ol>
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
