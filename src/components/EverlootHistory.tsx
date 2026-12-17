"use client";
import {tagLabel} from "@/lib/tag-translations";
import type {Locale} from "@/lib/i18n";
import type {EverlootCensus} from "@/lib/everloot-census";
import type {Snapshot} from "@/lib/everloot-trends";
import archive from "@/lib/everloot-history.json";
import styles from "./ClassAnalytics.module.css";
export const history=archive as {capturedAt:string;scope:string;window:string;data:EverlootCensus}[];
const copy={
 tr:{title:"Census arşivi",first:"İlk doğrulanmış veri kaydı",date:"Veri tarihi",sample:"Karakter",leader:"En çok gözlemlenen class",cap:"Level 60",note:"Trend için farklı günlerden en az iki kayıt gerekir. Haftalık hareketli örneklemler karşılaştırılır; sayılar gerçek oyuncu sayısı değildir.",fallback:"API erişilemiyor · Son arşivlenmiş veri gösteriliyor."},
 en:{title:"Census archive",first:"First verified snapshot",date:"Data as of",sample:"Characters",leader:"Most observed class",cap:"Level 60",note:"Trends require at least two distinct daily snapshots. Comparisons use rolling weekly samples, not actual player counts.",fallback:"API unavailable · Showing the last archived snapshot."},
 de:{title:"Census-Archiv",first:"Erster verifizierter Datenstand",date:"Datenstand",sample:"Charaktere",leader:"Häufigste Klasse",cap:"Stufe 60",note:"Trends benötigen mindestens zwei Datenstände verschiedener Tage. Verglichen werden rollierende Wochenstichproben, keine tatsächlichen Spielerzahlen.",fallback:"API nicht verfügbar · Letzter archivierter Datenstand wird angezeigt."}
} as const;
export const archiveCopy=copy;
export default function EverlootHistory({locale,snapshots=history}:{locale:Locale;snapshots?:Snapshot[]}){
 const t=copy[locale],fmt=new Intl.NumberFormat(locale),pct=new Intl.NumberFormat(locale,{style:"percent",maximumFractionDigits:1}),date=new Intl.DateTimeFormat(locale,{dateStyle:"medium",timeZone:"UTC"});
 const rows=[...snapshots].sort((a,b)=>Date.parse(b.data.dataAsOf)-Date.parse(a.data.dataAsOf));
 return <section className={styles.chart} aria-label={t.title}><h3 className={styles.archiveTitle}>{t.title}</h3><p className={styles.description}>{rows.length===1?t.first:rows.length+" "+({tr:"kayıt",en:"snapshots",de:"Datenstände"}[locale])} · Everloot / {({tr:"haftalık / tüm bölgeler",en:"weekly / all regions",de:"wöchentlich / alle Regionen"}[locale])}</p>
 <div className={styles.archiveScroll} role="region" tabIndex={0} aria-label={t.title}> <table className={styles.archiveTable}><thead><tr><th scope="col">{t.date}</th><th scope="col">{t.sample}</th><th scope="col">{t.leader}</th><th scope="col">{t.cap}</th></tr></thead><tbody>{rows.map(row=>{const d=row.data,top=[...d.classes].sort((a,b)=>b.count-a.count)[0],cap=d.levels.find(c=>c.label==="Level At 60");return <tr key={d.dataAsOf}><td>{date.format(new Date(d.dataAsOf))}</td><td>{fmt.format(d.characters)}</td><td>{top?tagLabel(top.label,locale)+" · "+pct.format(top.share):"—"}</td><td>{cap?fmt.format(cap.count):"—"}</td></tr>})}</tbody></table></div><p className={styles.description}>{t.note}</p><a className={styles.source} href="https://everloot.app">Everloot contributors · CC BY-SA 4.0</a></section>
}
