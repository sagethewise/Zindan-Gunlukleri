"use client";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import type {CensusCell,EverlootCensus} from "@/lib/everloot-census";
import styles from "./ClassAnalytics.module.css";
import type {Snapshot} from "@/lib/everloot-trends";
import {history,archiveCopy} from "./EverlootHistory";
const labels={
 tr:{loading:"Everloot verileri yükleniyor…",error:"Everloot şu anda erişilemiyor. Arşiv verileri de şu anda kullanılamıyor.",sample:"GÖZLEMLENEN KARAKTER",installs:"ADDON KURULUMU",leader:"EN YAYGIN SINIF",level:"60. SEVİYE",class:"Class dağılımı",faction:"Faction dağılımı",levels:"Level dağılımı",count:"Karakter sayısı",share:"Oran",note:"Veriler gönüllü eklenti kullanıcılarından haftalık olarak toplanır. Sayılar yuvarlanır. 60. seviye için sınıf dağılımı sunulmuyor. Eksik veya gizlenen hücreler gösterilmez.",updated:"Veri tarihi",stale:"Veri 48 saatten eski"},
 en:{loading:"Loading Everloot census…",error:"Everloot is unavailable. The archive is also unavailable.",sample:"OBSERVED CHARACTERS",installs:"ADDON INSTALLS",leader:"MOST OBSERVED CLASS",level:"LEVEL 60 (ALL CLASSES)",class:"Class distribution",faction:"Faction distribution",levels:"Level distribution",count:"Character count",share:"Share",note:"Weekly voluntary addon sample; counts are rounded. No class-by-level-60 breakdown is provided. Missing or suppressed cells are omitted.",updated:"Data as of",stale:"Data older than 48 hours"},
 de:{loading:"Everloot-Daten werden geladen…",error:"Everloot ist nicht verfügbar. Auch das Archiv ist nicht verfügbar.",sample:"ERFASSTE CHARAKTERE",installs:"ADDON-INSTALLATIONEN",leader:"HÄUFIGSTE KLASSE",level:"STUFE 60 (ALLE KLASSEN)",class:"Klassenverteilung",faction:"Fraktionsverteilung",levels:"Stufenverteilung",count:"Charakterzahl",share:"Anteil",note:"Wöchentliche freiwillige Addon-Stichprobe; Zahlen sind gerundet. Keine Stufe-60-Aufschlüsselung nach Klasse. Fehlende oder unterdrückte Werte werden ausgelassen.",updated:"Datenstand",stale:"Daten älter als 48 Stunden"}
} as const;
const colors:Record<string,string>={Hunter:"#AAD372",Paladin:"#F48CBA",Druid:"#FF7C0A",Warrior:"#C69B6D",Mage:"#3FC7EB",Shaman:"#0070DD",Warlock:"#8788EE",Priest:"#F0F0F0",Rogue:"#FFF468",Alliance:"#6299c7",Horde:"#D65A55"};
const german:Record<string,string>={Hunter:"Jäger",Paladin:"Paladin",Druid:"Druide",Warrior:"Krieger",Mage:"Magier",Shaman:"Schamane",Warlock:"Hexenmeister",Priest:"Priester",Rogue:"Schurke",Alliance:"Allianz",Horde:"Horde"};
export default function EverlootAnalytics({locale,snapshots=history,initialView="class",fixedView=false}:{locale:Locale;snapshots?:Snapshot[];initialView?:"class"|"faction"|"levels";fixedView?:boolean}){
 const [clock,setClock]=useState<number|null>(null);
 useEffect(()=>{setClock(Date.now())},[]);
 const [data,setData]=useState<EverlootCensus|null>(()=>[...snapshots].sort((a,b)=>Date.parse(b.data.dataAsOf)-Date.parse(a.data.dataAsOf))[0]?.data??null),[failed,setFailed]=useState(false),[view,setView]=useState<"class"|"faction"|"levels">(initialView),[metric,setMetric]=useState<"count"|"share">("share");
 useEffect(()=>{const controller=new AbortController();fetch("/api/class-analytics/everloot",{signal:controller.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(!controller.signal.aborted){const latest=[...snapshots].sort((a,b)=>Date.parse(b.data.dataAsOf)-Date.parse(a.data.dataAsOf))[0];setData(latest&&Date.parse(latest.data.dataAsOf)>Date.parse(d.dataAsOf)?latest.data:d);setFailed(false)}}).catch(()=>{if(!controller.signal.aborted){setFailed(true);const latest=[...snapshots].sort((a,b)=>Date.parse(b.data.dataAsOf)-Date.parse(a.data.dataAsOf))[0];if(latest)setData(latest.data)}});return()=>controller.abort()},[snapshots]);
 const t=labels[locale],fmt=new Intl.NumberFormat(locale),pct=new Intl.NumberFormat(locale,{style:"percent",maximumFractionDigits:1}),day=new Intl.DateTimeFormat(locale,{dateStyle:"medium",timeZone:"UTC"}),label=(s:string)=>locale==="de"?(german[s]??s.replace("Level At 60","Stufe 60").replace("Level ","Stufe ")):s;
 if(!data)return <div className={styles.chart} role="status">{failed?t.error:t.loading}</div>;
 const top=[...data.classes].sort((a,b)=>b.count-a.count)[0],cap=data.levels.find(c=>c.label==="Level At 60");
 const cells:CensusCell[]=view==="class"?[...data.classes].sort((a,b)=>b[metric]-a[metric]):view==="faction"?data.factions:data.levels;
 const max=metric==="share"?Math.max(.01,...cells.map(c=>c.share))*1.05:Math.max(1,...cells.map(c=>c.count))*1.05;
 return <>
  {failed&&<p role="status" className={styles.archiveNotice}>{archiveCopy[locale].fallback}</p>}
  <div className={styles.stats}>
   <div><span>{t.sample}</span><strong>{fmt.format(data.characters)}</strong></div>
   <div><span>{t.installs}</span><strong>{fmt.format(data.installs)}</strong></div>
   <div><span>{t.leader}</span><strong style={{color:top?colors[top.label]:undefined}}>{top?label(top.label):"—"}</strong><small>{top?pct.format(top.share):"—"}</small></div>
   <div><span>{t.level}</span><strong>{cap?fmt.format(cap.count):"—"}</strong><small>{cap?pct.format(cap.share):"—"}</small></div>
  </div>
  <div className={styles.chart}>
   <p className={styles.description}>{day.format(new Date(data.from))} – {day.format(new Date(data.to))} · {t.updated}: {day.format(new Date(data.dataAsOf))} UTC {clock!==null&&clock-Date.parse(data.dataAsOf)>172800000?" · "+t.stale:""}</p>
   {!fixedView&&<div className={styles.tabs} role="group" aria-label="Everloot">{(["class","faction","levels"] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)}>{t[v]}</button>)}</div>}
   <div className={styles.tabs} role="group" aria-label={t.share}>{(["share","count"] as const).map(m=><button key={m} type="button" aria-pressed={metric===m} onClick={()=>setMetric(m)}>{t[m]}</button>)}</div>
   <div className={styles.rows} role="list" aria-label={t[metric]} aria-live="polite">{cells.map((c,i)=><div className={styles.row} role="listitem" key={c.label}><span className={styles.rank}>{i+1}</span><span className={styles.name} style={{color:c.label==="Shaman"?"#68B5FF":colors[c.label]??"#c8d6e5"}}>{label(c.label)}</span><div className={styles.track} aria-hidden="true"><div className={styles.bar} style={{width:100*c[metric]/max+"%",background:colors[c.label]??"#6299c7"}}/></div><strong className={styles.value}>{metric==="share"?pct.format(c.share):fmt.format(c.count)}</strong></div>)}</div>
   <p className={styles.description}>{t.note}</p>
   <a className={styles.source} href="https://everloot.app" target="_blank" rel="noreferrer">{({tr:"Everloot katkıcılarının verileri · Dungeon Diaries tarafından düzenlendi ve görselleştirildi",en:"Data from Everloot contributors · normalized and visualized by Dungeon Diaries",de:"Daten der Everloot-Mitwirkenden · aufbereitet und visualisiert von Dungeon Diaries"}[locale])} · CC BY-SA 4.0 ↗</a><a className={styles.source} href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0 ↗</a>
  </div>
 </>;
}
