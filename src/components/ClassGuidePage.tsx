import Link from "next/link";
import type {CSSProperties} from "react";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {localizedPath,type Locale} from "@/lib/i18n";
import {findHub} from "@/lib/game-hubs";
import {pageMetadata} from "@/lib/seo";
import {foreverHubId} from "@/lib/instance-pages";
import {wowName} from "@/lib/wow-names-de";
import {classGuideLanguages,classGuidePath,classGuides,classGuideSeo,findSpec} from "@/lib/class-pages";
import {rotations} from "@/lib/forever/guides/rotation";
import {splitLists} from "@/lib/forever/guides/rotation-layout";
import {statPriority} from "@/lib/forever/guides/stat-priority";
import {stepLevels,talentOrderCaveat,talentOrders} from "@/lib/forever/guides/talent-order";
import type {LocalText,RotationList} from "@/lib/forever/guides/classes/types";
import records from "@/lib/forever/guides/class-records.json";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import HubDock from "./HubDock";
import {foreverTabs} from "./HybridHub";
import "./hybrid-hub.css";
import "./forever-guide.css";

export type ClassGuideProps={params:Promise<{id:string;cls:string;spec:string}>};
type Talent={name:string;tier:number;column:number;ranks:number};
type Records={trees:Record<string,Talent[]>;abilities:Record<string,{name:string;level:number;id:number}[]>};
const everpath="https://everpath.zindangunlukleri.com";
export const classGuideParams=()=>Object.entries(classGuides).flatMap(([cls,c])=>c.specs.map(s=>({id:foreverHubId,cls,spec:s.slug})));
export function classGuideMetadata(locale:Locale,id:string,cls:string,slug:string):Metadata{
 const seo=classGuideSeo(locale,cls,slug),hub=findHub(foreverHubId);
 if(id!==foreverHubId||!seo||!hub)notFound();
 return {...pageMetadata({title:seo.title,description:seo.description,locale,path:classGuidePath(locale,cls,slug),languages:classGuideLanguages(cls,slug),image:hub.image}),title:{absolute:seo.title}};
}
export default function ClassGuidePage({locale,id,cls,slug}:{locale:Locale;id:string;cls:string;slug:string}){
 const hub=findHub(foreverHubId),found=findSpec(cls,slug);
 if(id!==foreverHubId||!hub||!found)notFound();
 const {guide,spec}=found,key=cls+":"+spec.key,lang=locale==="tr"?0:locale==="en"?1:2,local=(v:LocalText)=>v[lang];
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],level=t("Seviye","Level","Stufe");
 const rotation=rotations[key],stats=statPriority[key],order=talentOrders[key],data=(records as Record<string,Records>)[cls] as Records|undefined;
 const abilities=Object.values(data?.abilities??{}).flat(),talents=Object.values(data?.trees??{}).flat();
 const steps=order?stepLevels(order.steps):[],numbers=new Map(steps.map((s,i)=>[s.talent,{number:i+1,ranks:s.ranks}]));
 // Only trees that receive points; the first one shown is the specialization's own.
 const trees=Object.entries(data?.trees??{}).map(([name,nodes])=>({name,nodes,points:nodes.reduce((sum,n)=>sum+(numbers.get(n.name)?.ranks??0),0)})).filter(x=>x.points).sort((a,b)=>b.points-a.points);
 const list=(l:RotationList)=><div className="cg-list" key={l.title[1]}><h3>{local(l.title)}</h3><ol className="fg-steps">{l.steps.map((s,i)=>{const known=abilities.find(a=>a.name===s.spell),at=s.level??known?.level;return <li key={i}><div><p className="fg-name">{known?<a href={everpath+"/spells/"+known.id}>{local(s.title)}</a>:<strong>{local(s.title)}</strong>}{at!==undefined?<span>{level} {at}</span>:s.spell&&talents.some(x=>x.name===s.spell)&&<span>Talent</span>}</p><p>{local(s.when)}</p></div></li>})}</ol></div>;
 const columns=rotation&&splitLists(rotation.lists),className=wowName(guide.name,locale),name=spec.name+" "+className,path=classGuidePath(locale,cls,slug);
 const jumps=[rotation&&["rotation","Rotation"],stats&&["stats",t("Stat öncelikleri","Stat priority","Attributpriorität")],stats&&["gear",t("Hangi parçada ne aranır","Gear slots","Ausrüstungsplätze")],order&&["talents",t("Talent sırası","Talent order","Talentreihenfolge")],data&&["abilities",t("Yetenekler","Abilities","Fähigkeiten")]].filter((x):x is string[]=>Boolean(x));
 return <div id="overview" className="dd-shell hp hp-wow" style={{"--tone":"#86d9b9","--cg":guide.color} as CSSProperties}>
 <Breadcrumbs locale={locale} items={[...gameBreadcrumbs(locale,hub),{name,path}]}/>
 <HubDock tabs={foreverTabs(locale)} locale={locale} active={2}/>
 <div className="hp-detail dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-forever"><section id="articles" className="dd-section dd-content-catalog dd-warcraft-catalog"><article className="cg-page">
 <header className="cg-hero"><span className="cg-kicker">WORLD OF WARCRAFT · FOREVER · {spec.role==="Healer"?t("Healer","Healer","Heiler"):spec.role}</span><h1>{name}</h1>{rotation&&<p>{local(rotation.summary)}</p>}
  <nav className="cg-specs" aria-label={className}>{guide.specs.map(s=><Link key={s.slug} href={classGuidePath(locale,cls,s.slug)} aria-current={s.slug===slug?"page":undefined}>{s.name}<small>{s.role}</small></Link>)}</nav>
  <nav className="cg-jump" aria-label={t("Bu sayfada","On this page","Auf dieser Seite")}>{jumps.map(([anchor,label])=><a key={anchor} href={"#"+anchor}>{label}</a>)}</nav></header>
 {rotation&&columns&&<section id="rotation" className="fg-block"><h2>Rotation</h2><div className="cg-rotation"><div className="cg-side">{columns.side.map(list)}</div><div className="cg-side">{columns.main.map(list)}</div></div>{rotation.tips.map(x=><p key={x[1]}>{local(x)}</p>)}<p className="fg-note">{local(rotation.caveat)}</p></section>}
 {stats&&<section id="stats" className="fg-block"><h2>{t("Stat öncelikleri","Stat priority","Attributpriorität")}</h2><p>{local(stats.summary)}</p><ol className="fg-steps fg-steps--two">{stats.ranks.map(r=><li key={r.stat[1]}><div><p className="fg-name"><strong>{local(r.stat)}</strong>{r.target&&<span>{local(r.target)}</span>}</p><p>{local(r.why)}</p></div></li>)}</ol><p className="fg-note">{local(stats.caveat)}</p></section>}
 {stats&&<section id="gear" className="fg-block"><h2>{t("Hangi parçada ne aranır","What to look for on each slot","Worauf bei jedem Platz achten")}</h2><dl className="cg-facts">{stats.slots.map(s=><div key={s.slot[1]}><dt>{local(s.slot)}</dt><dd><strong>{local(s.want)}</strong>{local(s.why)}</dd></div>)}</dl></section>}
 {order&&<section id="talents" className="fg-block"><h2>{t("Talent sırası","Talent order","Talentreihenfolge")}</h2><p>{t("10. seviyede 1 numaradan başla, her talent’ı doldurup sıradakine geç.","Start at level 10 with number 1 and fill each talent before the next.","Auf Stufe 10 mit Nummer 1 beginnen und jedes Talent füllen, bevor ihr weitergeht.")}{trees.length>0&&" "+t("Aşağıdaki ağaçlarda da aynı numaraları görürsün.","The trees below carry the same numbers.","Die Bäume unten tragen dieselben Nummern.")}</p>
  <ol className="cg-talents">{steps.map((s,i)=><li key={i}><div><strong>{s.talent}</strong><span>{level} {s.from===s.to?s.from:s.from+"–"+s.to} · {s.ranks} {s.ranks===1?t("puan","point","Punkt"):t("puan","points","Punkte")}</span></div></li>)}</ol>
  {trees.length>0&&<div className="cg-trees" style={{"--trees":trees.length} as CSSProperties}>{trees.map(tree=><div key={tree.name} className="cg-tree"><h3>{tree.name} <span>{tree.points} {t("puan","points","Punkte")}</span></h3><div className="cg-grid">{tree.nodes.map(n=>{const taken=numbers.get(n.name);return <div key={n.name} className={"cg-node"+(taken?" is-taken":"")} style={{gridColumn:n.column,gridRow:n.tier}}>{taken&&<i>{taken.number}</i>}<span lang="en">{n.name}</span><small>{taken?.ranks??0}/{n.ranks}</small></div>})}</div></div>)}</div>}
  <h3>{t("Neden bu sıra","Why in this order","Warum diese Reihenfolge")}</h3><dl className="cg-facts">{order.notes.map(n=><div key={n.talent}><dt>{n.talent}</dt><dd>{local(n.why)}</dd></div>)}</dl><p className="fg-note">{local(talentOrderCaveat)}</p></section>}
 {data&&<section id="abilities" className="fg-block"><h2>{t("Hangi yetenek kaçıncı seviyede açılır","When each ability unlocks","Ab welcher Stufe welche Fähigkeit kommt")}</h2><p>{t("Eğitmenden öğrendiğin yeteneklerin ilk seviyeleri. Ada dokununca tüm rank’leri Everpath’te açılır.","The first level at which trainers teach each ability. Its name opens every rank in Everpath.","Die Stufe, ab der Lehrer die Fähigkeit anbieten. Der Name öffnet alle Ränge in Everpath.")}</p><div className="cg-abilities">{Object.entries(data.abilities).map(([tree,rows])=><div key={tree}><h3>{tree}</h3><ul>{rows.map(a=><li key={a.id}><a href={everpath+"/spells/"+a.id}>{a.name}</a><span>{level} {a.level}</span></li>)}</ul></div>)}</div></section>}
 </article>
 <nav className="ig-related" aria-label={t("Devamı","More","Mehr")}><h2>{t("Karakterini hazırla","Get your character ready","Bereite deinen Charakter vor")}</h2><ul><li><Link href={localizedPath(locale,"games","hub/"+foreverHubId)+"?view=dungeon-guides#articles"}>{t("Dungeon rehberleri","Dungeon guides","Dungeon-Guides")}</Link></li><li><a href={everpath+"/items"}>{t("Everpath eşya kataloğu","Everpath item catalogue","Everpath-Gegenstandskatalog")}</a></li></ul></nav>
 </section></div></div>;
}
