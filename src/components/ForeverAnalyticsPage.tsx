import Link from "next/link";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import {findHub} from "@/lib/game-hubs";
import {tagLabel} from "@/lib/tag-translations";
import {localizedPath,type Locale} from "@/lib/i18n";
import {foreverSeo,foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
import {readForeverHistory} from "@/lib/everloot-db";
import archive from "@/lib/everloot-history.json";
import type {Snapshot} from "@/lib/everloot-trends";
import ClassAnalytics from "./ClassAnalytics";
import styles from "./ClassAnalytics.module.css";
export default async function ForeverAnalyticsPage({locale}:{locale:Locale}){
 const t=foreverSeo[locale],hub=localizedPath(locale,"games","hub/world-of-warcraft-forever");
 let snapshots:Snapshot[]=archive as Snapshot[],fallback=true;
 try{const rows=await readForeverHistory();if(rows.length){snapshots=rows;fallback=false;}}catch{}
 const latest=[...snapshots].sort((a,b)=>Date.parse(b.data.dataAsOf)-Date.parse(a.data.dataAsOf))[0]?.data;
 const fmt=new Intl.NumberFormat(locale),pct=new Intl.NumberFormat(locale,{style:"percent",maximumFractionDigits:1});
 return <main className="dd-shell dd-games-hub"><Breadcrumbs locale={locale} items={[...gameBreadcrumbs(locale,findHub("world-of-warcraft-forever")),{name:t.heading,path:foreverAnalyticsPath(locale)}]}/><header className="dd-page-head"><p className="dd-kicker">DUNGEON DIARIES / WORLD OF WARCRAFT FOREVER</p><h1>{t.heading}</h1><p>{t.intro}</p></header>
 <ClassAnalytics locale={locale} initialSnapshots={snapshots} initialArchiveConnected={!fallback}/>
 {latest&&<section className={styles.chart}><h2 className={styles.archiveTitle}>{t.table}</h2><p className={styles.description}>{t.sample}: {fmt.format(latest.characters)} {t.characters} · {t.date}: <time dateTime={latest.dataAsOf}>{new Intl.DateTimeFormat(locale,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(latest.dataAsOf))}</time>{fallback?" · "+t.fallback:""} · Everloot</p><div className={styles.archiveScroll}><table className={styles.archiveTable}><thead><tr><th>{t.class}</th><th>{t.count}</th><th>{t.share}</th></tr></thead><tbody>{[...latest.classes].sort((a,b)=>b.count-a.count).map(c=><tr key={c.label}><th scope="row">{tagLabel(c.label,locale)}</th><td>{fmt.format(c.count)}</td><td>{pct.format(c.share)}</td></tr>)}</tbody></table></div></section>}
 <section className={styles.chart}><h2 className={styles.archiveTitle}>{t.method}</h2><p className={styles.description}>{t.methodText}</p><p><a className="dd-text-link" href="https://everloot.app/methodology">Everloot contributors</a>{" · "}<a className="dd-text-link" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>{" · "}<a className="dd-text-link" href="https://talentsforever.com">Talents Forever</a>{" · "}<a className="dd-text-link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p><Link className="dd-text-link" href={hub+"?view=class-insights#articles"}>{t.insights} →</Link></section></main>
}
