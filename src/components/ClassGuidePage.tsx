import type {CSSProperties} from "react";
import Link from "next/link";
import {notFound} from "next/navigation";
import type {Locale} from "@/lib/i18n";
import {classGuidePath,findSpec,specTitle} from "@/lib/class-pages";
import {classData,keyAbilities,specSides} from "@/lib/class-data";
import {spellName,treeName} from "@/lib/forever/class-names-de";
import {rotations} from "@/lib/forever/guides/rotation";
import {splitLists} from "@/lib/forever/guides/rotation-layout";
import {statPriority} from "@/lib/forever/guides/stat-priority";
import {stepLevels,talentOrderCaveat,talentOrders} from "@/lib/forever/guides/talent-order";
import type {LocalText,RotationList} from "@/lib/forever/guides/classes/types";
import ClassShell,{everpath} from "./ClassShell";

/** Guide for one specialization: rotation, stats, gear and talent order. */
export default function ClassGuidePage({locale,cls,slug}:{locale:Locale;cls:string;slug:string}){
 const found=findSpec(cls,slug);
 if(!found)notFound();
 const {guide,spec}=found,key=cls+":"+spec.key,lang=locale==="tr"?0:locale==="en"?1:2,local=(v:LocalText)=>v[lang];
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],level=t("Seviye","Level","Stufe"),spell=(name:string)=>spellName(name,locale);
 const rotation=rotations[key],stats=statPriority[key],order=talentOrders[key],data=classData[cls],sides=specSides[key];
 const talents=Object.values(data.trees).flat(),find=(name?:string)=>data.abilities.find(a=>a.name===name);
 const steps=order?stepLevels(order.steps):[],numbers=new Map(steps.map((s,i)=>[s.talent,{number:i+1,ranks:s.ranks}]));
 // Only trees that receive points; the first one shown is the specialization's own.
 const trees=Object.entries(data.trees).map(([name,nodes])=>({name,nodes,points:nodes.reduce((sum,n)=>sum+(numbers.get(n.name)?.ranks??0),0)})).filter(x=>x.points).sort((a,b)=>b.points-a.points);
 const list=(l:RotationList)=><div className="cg-list" key={l.title[1]}><h3>{local(l.title)}</h3><ol className="fg-steps">{l.steps.map((s,i)=>{const known=find(s.spell),at=s.level??known?.ranks[0][0],title=s.spell&&s.title[1]===s.spell?spell(s.spell):local(s.title);return <li key={i}><div><p className="fg-name">{known?<a href={everpath+"/spells/"+known.ranks.at(-1)![1]}>{title}</a>:<strong>{title}</strong>}{at!==undefined?<span>{level} {at}</span>:s.spell&&talents.some(x=>x.name===s.spell)&&<span>Talent</span>}</p><p>{local(s.when)}</p></div></li>})}</ol></div>;
 const columns=rotation&&splitLists(rotation.lists),lines=new Map<string,typeof data.abilities>();
 for(const a of data.abilities)lines.set(a.tree,[...(lines.get(a.tree)??[]),a]);
 const jumps=[rotation&&["rotation","Rotation"],stats&&["stats",t("Stat öncelikleri","Stat priority","Attributpriorität")],stats&&["gear",t("Hangi parçada ne aranır","Gear slots","Ausrüstungsplätze")],order&&["talents",t("Talent sırası","Talent order","Talentreihenfolge")],["abilities",t("Yetenekler","Abilities","Fähigkeiten")]].filter((x):x is string[]=>Boolean(x));
 return <ClassShell locale={locale} cls={cls} slug={slug} title={specTitle(guide.name,spec.name,locale)} kicker={spec.role==="Healer"?t("Healer","Healer","Heiler"):spec.role} summary={rotation&&local(rotation.summary)} jumps={jumps}>
 {sides&&<section id="strengths" className="fg-block"><dl className="fg-roles"><div><dt>{t("Güçlü yönler","Strengths","Stärken")}</dt>{sides.pros.map(x=><dd key={x[1]}>{local(x)}</dd>)}</div><div data-role="melee"><dt>{t("Zayıf yönler","Weaknesses","Schwächen")}</dt>{sides.cons.map(x=><dd key={x[1]}>{local(x)}</dd>)}</div></dl></section>}
 {rotation&&columns&&<section id="rotation" className="fg-block"><h2>Rotation</h2><div className="cg-rotation"><div className="cg-side">{columns.side.map(list)}</div><div className="cg-side">{columns.main.map(list)}</div></div>{rotation.tips.map(x=><p key={x[1]}>{local(x)}</p>)}<p className="fg-note">{local(rotation.caveat)}</p></section>}
 {stats&&<section id="stats" className="fg-block"><h2>{t("Stat öncelikleri","Stat priority","Attributpriorität")}</h2><p>{local(stats.summary)}</p><ol className="fg-steps fg-steps--two">{stats.ranks.map(r=><li key={r.stat[1]}><div><p className="fg-name"><strong>{local(r.stat)}</strong>{r.target&&<span>{local(r.target)}</span>}</p><p>{local(r.why)}</p></div></li>)}</ol><p className="fg-note">{local(stats.caveat)}</p></section>}
 {stats&&<section id="gear" className="fg-block"><h2>{t("Hangi parçada ne aranır","What to look for on each slot","Worauf bei jedem Platz achten")}</h2><dl className="cg-facts">{stats.slots.map(s=><div key={s.slot[1]}><dt>{local(s.slot)}</dt><dd><strong>{local(s.want)}</strong>{local(s.why)}</dd></div>)}</dl></section>}
 {order&&<section id="talents" className="fg-block"><h2>{t("Talent sırası","Talent order","Talentreihenfolge")}</h2><p>{t("10. seviyede 1 numaradan başla, her talent’ı doldurup sıradakine geç. Aşağıdaki ağaçlarda da aynı numaraları görürsün.","Start at level 10 with number 1 and fill each talent before the next. The trees below carry the same numbers.","Auf Stufe 10 mit Nummer 1 beginnen und jedes Talent füllen, bevor ihr weitergeht. Die Bäume unten tragen dieselben Nummern.")}</p>
  <ol className="cg-talents">{steps.map((s,i)=><li key={i}><div><strong>{spell(s.talent)}</strong><span>{level} {s.from===s.to?s.from:s.from+"–"+s.to} · {s.ranks} {s.ranks===1?t("puan","point","Punkt"):t("puan","points","Punkte")}</span></div></li>)}</ol>
  <div className="cg-trees" style={{"--trees":trees.length} as CSSProperties}>{trees.map(tree=><div key={tree.name} className="cg-tree"><h3>{treeName(tree.name,locale)} <span>{tree.points} {t("puan","points","Punkte")}</span></h3><div className="cg-grid">{tree.nodes.map(n=>{const taken=numbers.get(n.name);return <div key={n.name} className={"cg-node"+(taken?" is-taken":"")} style={{gridColumn:n.column,gridRow:n.tier}}>{taken&&<i>{taken.number}</i>}<span>{spell(n.name)}</span><small>{taken?.ranks??0}/{n.ranks}</small></div>})}</div></div>)}</div>
  <p><Link href={classGuidePath(locale,cls,"talents")}>{t("Her talent’ın etkisini oku","Read what every talent does","Wirkung jedes Talents nachlesen")}</Link></p>
  <h3>{t("Neden bu sıra","Why in this order","Warum diese Reihenfolge")}</h3><dl className="cg-facts">{order.notes.map(n=><div key={n.talent}><dt>{spell(n.talent)}</dt><dd>{local(n.why)}</dd></div>)}</dl><p className="fg-note">{local(talentOrderCaveat)}</p></section>}
 <section id="abilities" className="fg-block"><h2>{t("Hangi yetenek kaçıncı seviyede açılır","When each ability unlocks","Ab welcher Stufe welche Fähigkeit kommt")}</h2>
  {keyAbilities[key]&&<p>{t("Bu rolün önemli yetenekleri: ","Important for this role: ","Wichtig für diese Rolle: ")}{keyAbilities[key].map(n=>spell(n)+" ("+find(n)!.ranks[0][0]+")").join(", ")}.</p>}
  <p><Link href={classGuidePath(locale,cls,"abilities")}>{t("Bütün rank’leri ve etkileri gör","See every rank and effect","Alle Ränge und Wirkungen ansehen")}</Link></p>
  <div className="cg-abilities">{[...lines].map(([tree,rows])=><div key={tree}><h3>{treeName(tree,locale)}</h3><ul>{rows.map(a=><li key={a.name}><a href={everpath+"/spells/"+a.ranks[0][1]}>{spell(a.name)}</a><span>{level} {a.ranks[0][0]}</span></li>)}</ul></div>)}</div></section>
 </ClassShell>;
}
