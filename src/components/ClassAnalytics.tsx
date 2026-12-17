"use client";
import {useEffect,useId,useRef,useState} from "react";
import type {Locale} from "@/lib/i18n";
import styles from "./ClassAnalytics.module.css";
import EverlootAnalytics from "./EverlootAnalytics";
import EverlootHistory,{history} from "./EverlootHistory";
import EverlootTrends from "./EverlootTrends";
import TalentCatalog from "./TalentCatalog";
import type {Snapshot} from "@/lib/everloot-trends";
import {BarChart3,TrendingUp,History,Users,Flag,ArrowDown,ArrowUp,BookOpen} from "lucide-react";

const modules=[
 {id:"population",icon:Users,title:{tr:"Class Population",en:"Class Population",de:"Klassenverteilung"},desc:{tr:"Sınıf popülerliği",en:"Class popularity",de:"Klassenbeliebtheit"}},
 {id:"level",icon:TrendingUp,title:{tr:"Level 60 Statistics",en:"Level 60 Statistics",de:"Stufe-60-Statistik"},desc:{tr:"Genel seviye dağılımı ve level 60 oranı",en:"Overall level distribution and level 60 share",de:"Stufenverteilung und Stufe-60-Anteil"}},
 {id:"trends",icon:BarChart3,title:{tr:"Class Trends",en:"Class Trends",de:"Klassentrends"},desc:{tr:"7 / 30 / 90 günlük değişimler",en:"7 / 30 / 90-day changes",de:"7 / 30 / 90-Tage-Trends"}},
 {id:"faction",icon:Flag,title:{tr:"Faction Analysis",en:"Faction Analysis",de:"Fraktionsanalyse"},desc:{tr:"Horde / Alliance",en:"Horde / Alliance",de:"Horde / Allianz"}},
 {id:"talents",icon:BookOpen,title:{tr:"Talent Catalog",en:"Talent Catalog",de:"Talentkatalog"},desc:{tr:"Talent tree yapıları ve Classic Era değişimleri",en:"Talent tree structure and Classic Era changes",de:"Talentbäume und Classic-Era-Änderungen"}},
 {id:"archive",icon:History,title:{tr:"Historical Census",en:"Historical Census",de:"Census-Archiv"},desc:{tr:"Tarihsel veri arşivi",en:"Historical archive",de:"Historisches Archiv"}}
] as const;
type ModuleId=typeof modules[number]["id"];
const copy={
 tr:{title:"WoW Forever · Class Analytics",intro:"Dokuz class, seviye ve faction dağılımı, tarihsel trendler ve talent kataloğu.",navigation:"Analiz bölümleri",back:"Analiz bölümlerine dön",loading:"Arşiv yükleniyor…",fallback:"Veritabanına erişilemedi · Paketlenmiş arşiv gösteriliyor.",sample:"Everloot · Haftalık örneklem"},
 en:{title:"WoW Forever · Class Analytics",intro:"Nine classes, level and faction distribution, historical trends and talent catalog.",navigation:"Analytics modules",back:"Back to analytics modules",loading:"Loading archive…",fallback:"Database unavailable · Showing bundled archive.",sample:"Everloot · Weekly sample"},
 de:{title:"WoW Forever · Klassenstatistik",intro:"Neun Klassen, Stufen- und Fraktionsverteilung, historische Trends und Talentkatalog.",navigation:"Statistikbereiche",back:"Zurück zu den Statistikbereichen",loading:"Archiv wird geladen…",fallback:"Datenbank nicht verfügbar · Lokales Archiv wird angezeigt.",sample:"Everloot · Wöchentliche Stichprobe"}
} as const;
export default function ClassAnalytics({locale,standalone=false,initialSnapshots=history,initialArchiveConnected=false}:{locale:Locale;standalone?:boolean;initialSnapshots?:Snapshot[];initialArchiveConnected?:boolean}){
 const [snapshots,setSnapshots]=useState<Snapshot[]>(initialSnapshots);
 const [archiveStatus,setArchiveStatus]=useState<"loading"|"connected"|"fallback">(initialArchiveConnected?"connected":"loading");
 const [active,setActive]=useState<ModuleId>("population");
 const [navigationRequest,setNavigationRequest]=useState(0);
 const navRef=useRef<HTMLDivElement>(null),resultRef=useRef<HTMLElement>(null);
 const panelId=useId(),headingId=useId();
 const t=copy[locale],selected=modules.find(m=>m.id===active)??modules[0];
 useEffect(()=>{const controller=new AbortController();fetch("/api/class-analytics/history",{signal:controller.signal}).then(async r=>{if(!r.ok)throw Error();const body=await r.json();if(body.gameVersion!=="forever"||!Array.isArray(body.snapshots)||!body.snapshots.length)throw Error();return body.snapshots as Snapshot[]}).then(rows=>{if(!controller.signal.aborted){setSnapshots(rows);setArchiveStatus("connected")}}).catch(()=>{if(!controller.signal.aborted)setArchiveStatus("fallback")});return()=>controller.abort()},[]);
 function reveal(node:HTMLElement|null){if(!node)return;node.focus({preventScroll:true});node.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});}
 useEffect(()=>{if(navigationRequest>0)reveal(resultRef.current)},[navigationRequest]);
 function choose(id:ModuleId){setActive(id);setNavigationRequest(n=>n+1);}
 return <section className={styles.panel} aria-label={t.title}>
  {!standalone&&<div className={styles.hero}><div className={styles.heroCopy}><span className={styles.kicker} lang="en">DUNGEON DIARIES / WORLD OF WARCRAFT FOREVER</span><h2>{t.title}</h2><p>{t.intro}</p><span className={styles.snapshot}>Everloot · CC BY-SA 4.0 / Talents Forever · CC BY 4.0</span></div></div>}
  <div ref={navRef} tabIndex={-1} className={styles.moduleGrid} role="group" aria-label={t.navigation}>{modules.map(m=>{const Icon=m.icon;return <button key={m.id} type="button" aria-pressed={active===m.id} aria-controls={panelId} onClick={()=>choose(m.id)}><Icon size={22} aria-hidden="true"/><strong>{m.title[locale]}</strong><span>{m.desc[locale]}</span><ArrowDown className={styles.moduleArrow} size={16} aria-hidden="true"/></button>})}</div>
  <section id={panelId} ref={resultRef} tabIndex={-1} aria-labelledby={headingId} className={styles.resultPanel}>
   <div className={styles.resultHeader}><div><p className={styles.kicker}>{active==="talents"?"Talents Forever · CC BY 4.0":t.sample}</p><h3 id={headingId}>{selected.title[locale]}</h3></div><button type="button" className={styles.backModules} onClick={()=>reveal(navRef.current)}><ArrowUp size={15} aria-hidden="true"/>{t.back}</button></div>
   {(active==="trends"||active==="archive")&&archiveStatus!=="connected"&&<p className={styles.archiveNotice} role="status">{archiveStatus==="loading"?t.loading:t.fallback}</p>}
   {active==="talents"?<TalentCatalog locale={locale}/>:active==="trends"?<EverlootTrends locale={locale} history={snapshots}/>:active==="archive"?<EverlootHistory locale={locale} snapshots={snapshots}/>:<EverlootAnalytics key={active} locale={locale} snapshots={snapshots} initialView={active==="faction"?"faction":active==="level"?"levels":"class"} fixedView/>}
  </section>
 </section>
}
