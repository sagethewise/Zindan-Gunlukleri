"use client";
import {useState,useId} from "react";
import type {Locale} from "@/lib/i18n";
import {classNames} from "@/lib/everloot-census";
import {dailyTrend,trendDelta,contiguousSegments,type Snapshot} from "@/lib/everloot-trends";
import styles from "./ClassAnalytics.module.css";
const copy={
 tr:{title:"Class Trendleri",sub:"Everloot · Haftalık hareketli örneklem / tüm bölgeler",days:"gün",class:"Class",share:"Popülerlik",count:"Karakter sayısı",records:"Kayıtlı gün",coverage:"Veri aralığı",change:"İlk ve son kayıt farkı",pending:"Trend çizmek için farklı günlerden en az iki geçerli kayıt gerekiyor. Şimdilik ilk gerçek veri noktasını gösteriyoruz.",note:"Eksik günler ve gizlenen hücreler doldurulmaz. Aralık, son arşivli veri tarihine göre hesaplanır. Değişim, gerçek oyuncu sayısı veya leveling hızı değildir.",date:"Tarih",sample:"Örneklem",value:"Değer",none:"Veri yok",pp:"yüzde puan"},
 en:{title:"Class trends",sub:"Everloot · Rolling weekly sample / all regions",days:"days",class:"Class",share:"Popularity",count:"Character count",records:"Recorded days",coverage:"Data coverage",change:"First-to-last observed change",pending:"At least two valid observations on different days are needed for a trend. The first real observation is shown for now.",note:"Missing dates and suppressed cells are not filled. Windows end at the latest archived date. Changes do not measure player counts or leveling speed.",date:"Date",sample:"Sample",value:"Value",none:"Unavailable",pp:"percentage points"},
 de:{title:"Klassentrends",sub:"Everloot · Rollierende Wochenstichprobe / alle Regionen",days:"Tage",class:"Klasse",share:"Beliebtheit",count:"Charakterzahl",records:"Erfasste Tage",coverage:"Datenzeitraum",change:"Änderung zwischen erster und letzter Messung",pending:"Für einen Trend sind mindestens zwei gültige Beobachtungen an verschiedenen Tagen nötig. Vorerst wird der erste echte Messpunkt angezeigt.",note:"Fehlende Tage und unterdrückte Werte werden nicht ergänzt. Zeitfenster enden am letzten Archivdatum. Änderungen messen weder Spielerzahlen noch Leveltempo.",date:"Datum",sample:"Stichprobe",value:"Wert",none:"Nicht verfügbar",pp:"Prozentpunkte"}
} as const;
const names:Record<string,string>={Hunter:"Jäger",Paladin:"Paladin",Druid:"Druide",Warrior:"Krieger",Mage:"Magier",Shaman:"Schamane",Warlock:"Hexenmeister",Priest:"Priester",Rogue:"Schurke"};
const colors:Record<string,string>={Hunter:"#AAD372",Paladin:"#F48CBA",Druid:"#FF7C0A",Warrior:"#C69B6D",Mage:"#3FC7EB",Shaman:"#68B5FF",Warlock:"#8788EE",Priest:"#F0F0F0",Rogue:"#FFF468"};
export default function EverlootTrends({locale,history}:{locale:Locale;history:readonly Snapshot[]}){
 const [day,setDay]=useState("");
 const [period,setPeriod]=useState<7|30|90>(7),[name,setName]=useState<string>("Paladin"),[metric,setMetric]=useState<"share"|"count">("share");
 const id=useId(),t=copy[locale],fmt=new Intl.NumberFormat(locale,{maximumFractionDigits:1}),pct=new Intl.NumberFormat(locale,{style:"percent",maximumFractionDigits:1}),date=new Intl.DateTimeFormat(locale,{dateStyle:"short",timeZone:"UTC"}),label=(n:string)=>locale==="de"?names[n]??n:n;
 const points=dailyTrend(history,name,period,metric),observed=points.filter(p=>p.value!==null),delta=trendDelta(points);
 const selected=observed.find(p=>p.day===day)??observed[observed.length-1];
 const last=points.length?Date.parse(points[points.length-1].day):0,first=last-(period-1)*86400000;
 const max=Math.max(metric==="share"?0.2:1,...observed.map(p=>p.value??0)),ceiling=metric==="share"?Math.min(1,Math.ceil(max*20)/20):Math.ceil(max/1000)*1000;
 const x=(day:string)=>58+(Date.parse(day)-first)/(last-first)*620,y=(v:number)=>174-v/ceiling*150,val=(v:number|null)=>v===null?"—":metric==="share"?pct.format(v):fmt.format(v);
 return <section className={styles.chart} aria-labelledby={id}>
 <h3 id={id} className={styles.archiveTitle}>{t.title}</h3><p className={styles.description}>{t.sub}</p>
 <div className={styles.tabs} role="group" aria-label={t.days}>{([7,30,90] as const).map(n=><button type="button" key={n} aria-pressed={period===n} onClick={()=>{setDay("");setPeriod(n)}}>{n} {t.days}</button>)}</div>
 <div className={styles.trendControls}><label>{t.class}<select value={name} onChange={e=>setName(e.target.value)}>{classNames.map(n=><option key={n} value={n}>{label(n)}</option>)}</select></label><div className={styles.tabs} role="group" aria-label={t.value}>{(["share","count"] as const).map(m=><button key={m} type="button" aria-pressed={metric===m} onClick={()=>setMetric(m)}>{t[m]}</button>)}</div></div>
 <div className={styles.trendStats}><div><span>{t.records}</span><strong>{points.length} / {period}</strong></div><div><span>{t.coverage}</span><strong>{points.length?date.format(new Date(points[0].day))+" – "+date.format(new Date(points[points.length-1].day)):"—"}</strong></div><div><span>{t.change}</span><strong>{delta===null?"—":(delta>0?"+":"")+fmt.format(metric==="share"?delta*100:delta)+(metric==="share"?" "+t.pp:"")}</strong></div></div>
 {observed.length<2&&<p className={styles.archiveNotice} role="status">{t.pending}</p>}
 {selected&&<><div className={styles.pointReadout}><strong>{date.format(new Date(selected.day))} · {label(name)}</strong><output>{val(selected.value)}</output><span>{t.sample} · {fmt.format(selected.sample)}</span></div>
 <div className={styles.plotScroll} tabIndex={0} role="region" aria-label={t.title}><svg className={styles.trendSvg} viewBox="0 0 700 205" role="img" aria-label={label(name)+" · "+t[metric]}>
 {Array.from({length:5},(_,i)=>ceiling*i/4).map(v=><g key={v}><line x1="58" x2="678" y1={y(v)} y2={y(v)} stroke="#344757"/><text x="50" y={y(v)+4} fill="#b8c6d3" textAnchor="end" fontSize="10">{val(v)}</text></g>)}
 {contiguousSegments(points).filter(s=>s.length>1).map((s,i)=><polyline key={i} points={s.map(p=>x(p.day)+","+y(p.value!)).join(" ")} fill="none" stroke={colors[name]} strokeWidth="2.5"/>)}
 {observed.map(p=><circle key={p.day} cx={x(p.day)} cy={y(p.value!)} r={p===selected?6:4} stroke={p===selected?"#fff":"none"} onPointerEnter={()=>setDay(p.day)} onClick={()=>setDay(p.day)} fill={colors[name]}><title>{p.day+": "+val(p.value)}</title></circle>)}
 <text x="58" y="196" fill="#b8c6d3" fontSize="10">{date.format(new Date(first))}</text><text x="678" y="196" fill="#b8c6d3" textAnchor="end" fontSize="10">{date.format(new Date(last))}</text>
 </svg></div>{observed.length>1&&<input className={styles.scrub} type="range" min={0} max={observed.length-1} value={observed.indexOf(selected)} onChange={e=>setDay(observed[Number(e.target.value)].day)} aria-label={t.date} aria-valuetext={date.format(new Date(selected.day))+" · "+val(selected.value)}/>}</>}
 <details className={styles.trendDetails}><summary>{t.date} / {t.value}</summary><div className={styles.archiveScroll} role="region" tabIndex={0} aria-label={t.title}> <table className={styles.archiveTable}><thead><tr><th scope="col">{t.date}</th><th scope="col">{t.value}</th><th scope="col">{t.sample}</th></tr></thead><tbody>{points.map(p=><tr key={p.day}><td>{date.format(new Date(p.day))}</td><td>{val(p.value)}</td><td>{fmt.format(p.sample)}</td></tr>)}</tbody></table></div></details>
 <p className={styles.description}>{t.note}</p></section>
}
