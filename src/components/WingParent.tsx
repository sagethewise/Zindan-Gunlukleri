"use client";
import Link from "next/link";
import {ChevronRight,MapPin,Skull} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import {instancePath} from "@/lib/instance-pages";
import {wowName} from "@/lib/wow-names-de";
import {wingsOf} from "@/lib/forever-dungeons";
import {getDungeonDetail} from "@/lib/dungeon-details";
import {getDungeonAccess} from "@/lib/dungeon-guide-audit";
import {mergeInstanceLoot,mergeInstanceQuests,normalizeName} from "@/lib/forever/instance-presentation";
import type {InstanceExtra} from "@/lib/instance-extra";
import {planChains} from "@/lib/quest-chain-plan";
import {useInstanceArchive} from "./ForeverInstanceData";
import ForeverItemDetails from "./ForeverItemDetails";
import InstanceMapPanel from "./InstanceMapPanel";
import {QuestChain,QuestNote,QuestNoteSource} from "./InstanceTactics";

const factionName=(faction:string,locale:Locale)=>faction==="Both"?{tr:"İki taraf",en:"Both factions",de:"Beide Fraktionen"}[locale]:wowName(faction,locale);
/** The page of a dungeon with wings: it leads to the wings and keeps only what belongs to none of them. */
export default function WingParent({id,locale,extra}:{id:string;locale:Locale;extra:InstanceExtra}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],lang=locale==="tr"?0:locale==="en"?1:2;
 const parent=getDungeonDetail(id),access=getDungeonAccess(id),archive=useInstanceArchive(id,"dungeon");
 const wings=wingsOf(id).map(w=>({...w,detail:getDungeonDetail(w.id)}));
 const wingQuests=wings.flatMap(w=>w.detail?.quests??[]),wingBosses=new Set(wings.flatMap(w=>(w.detail?.bosses??[]).map(b=>normalizeName(b.name))));
 const quests=mergeInstanceQuests(id,parent?.quests??[],extra.instanceQuests.map(q=>({...q,status:"detailed",evidence:"editorial-reference"}))).filter(q=>!wingQuests.some(w=>normalizeName(w.name)===normalizeName(q.name)));
 const loot=mergeInstanceLoot(parent?.loot??[],archive?.instance?.loot??[]).filter(l=>!wingBosses.has(normalizeName(l.boss)));
 const plan=planChains(quests.flatMap(q=>q.id?[q.id]:[]),extra.chains);
 return <div className="dd-dalaran">
  {parent&&<p>{parent.note[lang]}</p>}
  <section className="fg-block"><h3>{t("Kanadını seç","Choose a wing","Wähle einen Flügel")}</h3><ul className="wing-list">{wings.map(w=><li key={w.id}><Link href={instancePath(locale,"dungeon",w.id)}><span><strong>{wowName(w.name,locale)}</strong><small>{t("Seviye","Level","Stufe")} {w.min}–{w.max} · {w.group} {t("oyuncu","players","Spieler")}</small></span><ChevronRight size={20} aria-hidden="true"/></Link>{w.detail&&<p><Skull size={14} aria-hidden="true"/>{w.detail.bosses.map(b=>b.name).join(", ")}</p>}</li>)}</ul></section>
  <section className="fg-block"><h3>{t("Giriş","Entrance","Eingang")}</h3>{access&&<p>{access.route[lang]}</p>}{(access?.flight??parent?.flight)&&<p className="fg-place"><MapPin size={14} aria-hidden="true"/>{t("Yakın uçuş noktası","Nearest flight point","Nächster Flugpunkt")}: {access?.flight??parent?.flight}</p>}<InstanceMapPanel slug={id} kind="dungeon" locale={locale}/></section>
  {quests.length>0&&<section className="fg-block"><h3>{t("Tek bir kanada bağlı olmayan görevler","Quests that belong to no single wing","Quests ohne festen Flügel")} · {quests.length}</h3><QuestNoteSource extra={extra} locale={locale}/><div className="dd-dalaran-quests">{quests.map(q=><article key={(q.id??q.name)+q.faction}><p><strong>{q.name}</strong> · {factionName(q.faction,locale)}{q.level!=null?" · Lv. "+q.level:""}{q.minLevel!=null?" · Min. "+q.minLevel:""}{q.className?" · "+wowName(q.className,locale):""}</p><p>{t("Görev veren","Quest giver","Questgeber")}: {q.npc} · {q.where}</p>{q.prerequisite&&<p>{t("Ön görev","Prerequisite","Vorquest")}: {q.prerequisite}</p>}<p>{t("Hedef","Objective","Ziel")}: {q.goal[lang]}</p>{q.turnIn&&<p>{t("Teslim","Turn in","Abgabe")}: {q.turnIn}</p>}{q.rewards?.length?<p>{t("Ödül","Reward","Belohnung")}: {q.rewards.join(", ")}</p>:null}{q.rewardNote&&<p>{q.rewardNote[lang]}</p>}{q.id!=null&&<QuestNote id={q.id} extra={extra}/>}{q.id!=null&&<QuestChain id={q.id} plan={plan} extra={extra} locale={locale}/>}</article>)}</div></section>}
  {loot.length>0&&<section className="fg-block"><h3>{t("Kanadı belli olmayan ganimet","Loot without a known wing","Beute ohne bekannten Flügel")} · {loot.length}</h3><div className="dd-dalaran-table-wrap"><table className="dd-dalaran-table"><thead><tr>{[t("Eşya","Item","Gegenstand"),"Boss",t("Yuva","Slot","Platz")].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{loot.map((l,i)=><tr key={l.name+i}><td>{l.id?<ForeverItemDetails id={l.id} name={l.name} locale={locale}/>:l.name}</td><td>{l.boss||t("Boss dışı","Not from a boss","Nicht von einem Boss")}</td><td>{l.slot??"—"}</td></tr>)}</tbody></table></div></section>}
  {(parent?.prep?.length||parent?.extra.length)?<section className="fg-block"><h3>{t("Hazırlık","Preparation","Vorbereitung")}</h3>{parent.prep?.map(p=><p key={p[1]}>{p[lang]}</p>)}{parent.extra.map(x=><p key={x}>{x}</p>)}</section>:null}
 </div>;
}
