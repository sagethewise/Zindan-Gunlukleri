import {AlertTriangle,Crosshair,Heart,MapPin,Shield,Swords,UserRound} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import type {ChainStep,InstanceExtra,Preparation} from "@/lib/instance-extra";
import {MapPreview} from "./InstanceMaps";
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
/** The whole chain in play order; the quest that leads into the dungeon is marked. */
export function QuestSteps({steps,current,locale}:{steps:ChainStep[];current:number;locale:Locale}){
 const t=pick(locale);
 return <section className="fg-block"><h5>{t("Görev zinciri","Quest chain","Questkette")} · {steps.length} {t("görev","quests","Quests")}</h5>
  <ol className="fg-steps fg-steps--chain">{steps.map(s=><li key={s.id} className={s.id===current?"is-current":undefined} aria-current={s.id===current?"step":undefined}><div><p className="fg-name"><a href={everpath+"/quests/"+s.id}>{s.name}</a>{s.id===current&&<span className="fg-here">{t("Bu zindanın görevi","This dungeon’s quest","Quest dieses Dungeons")}</span>}</p><p className="fg-place"><MapPin size={14} aria-hidden="true"/>{s.where}</p></div></li>)}</ol>
  {steps.some(s=>s.classic)&&<p className="fg-note">{t("Bazı adımların sırası Classic kayıtlarına dayanıyor","The order of some steps comes from Classic records","Die Reihenfolge einiger Schritte stammt aus Classic-Daten")}: {steps.filter(s=>s.classic).map(s=>s.name).join(", ")}.</p>}</section>;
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
