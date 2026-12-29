import "./hybrid-hub.css";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import {findHub} from "@/lib/game-hubs";
import {tagLabel} from "@/lib/tag-translations";
import {localizedPath,type Locale} from "@/lib/i18n";
import {foreverSeo,foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
import {readForeverHistory} from "@/lib/everloot-db";
import archive from "@/lib/everloot-history.json";
import type {Snapshot} from "@/lib/everloot-trends";
import {foreverAnswers} from "@/lib/forever-answers";
import HubDock from "./HubDock";
import ClassAnalytics from "./ClassAnalytics";
import styles from "./ClassAnalytics.module.css";
export default async function ForeverAnalyticsPage({locale,initialModule}:{locale:Locale;initialModule?:string}){
 const t=foreverSeo[locale],hub=localizedPath(locale,"games","hub/world-of-warcraft-forever");
 let snapshots:Snapshot[]=archive as Snapshot[],fallback=true;
 try{const rows=await readForeverHistory();if(rows.length){snapshots=rows;fallback=false;}}catch{}
 const latest=[...snapshots].sort((a,b)=>Date.parse(b.data.dataAsOf)-Date.parse(a.data.dataAsOf))[0]?.data;
 const fmt=new Intl.NumberFormat(locale),pct=new Intl.NumberFormat(locale,{style:"percent",maximumFractionDigits:1});
 const l=(tr:string,en:string,de:string)=>({tr,en,de}[locale]);
 const tabs=[[l("Genel Bakış","Overview","Überblick"),hub],[l("Haberler","News","Neuigkeiten"),hub+"?view=news#articles"],[l("Rehberler","Guides","Guides"),hub+"?view=guides#articles"],["Dungeon",hub+"?view=dungeon-guides#articles"],["Raid",hub+"?view=raid-guides#articles"],[l("İncelemeler","Insights","Einblicke"),hub+"?view=class-insights#articles"],["Analytics","#analytics"]];
 return <main className="dd-shell hp hp-analytics"><Breadcrumbs locale={locale} items={[...gameBreadcrumbs(locale,findHub("world-of-warcraft-forever")),{name:t.heading,path:foreverAnalyticsPath(locale)}]}/><header className="hp-hero"><Image src="/images/games/wow1.webp" alt="" priority fill sizes="(max-width:1440px) 100vw,1376px"/><div><small>WORLD OF WARCRAFT / FOREVER</small><h1>{t.heading}</h1><p>{t.intro}</p><div className="hp-actions"><Link href="#analytics">{l("Verileri incele","Explore data","Daten ansehen")} →</Link><Link href={hub+"?view=class-insights#articles"}>{t.insights} →</Link></div></div></header>
 <HubDock tabs={tabs} active={7} locale={locale}/>
 <div className="hp-meta"><b><small>{t.date}</small>{latest?new Intl.DateTimeFormat(locale,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(latest.dataAsOf)):"—"}</b><b><small>{t.sample}</small>{latest?fmt.format(latest.characters):"—"}</b><span>Everloot · CC BY-SA 4.0 / Talents Forever · CC BY 4.0</span></div>
 <p><Link className="dd-text-link" href={foreverAnalyticsPath(locale)+"/character"}>{l("Karakter ilerlemesi","Character progression","Charakterfortschritt")}</Link></p><div id="analytics"><ClassAnalytics initialModule={initialModule} standalone locale={locale} initialSnapshots={snapshots} initialArchiveConnected={!fallback}/></div>
 {latest&&<section className={styles.chart}><h2 className={styles.archiveTitle}>{t.table}</h2><p className={styles.description}>{t.sample}: {fmt.format(latest.characters)} {t.characters} · {t.date}: <time dateTime={latest.dataAsOf}>{new Intl.DateTimeFormat(locale,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(latest.dataAsOf))}</time>{fallback?" · "+t.fallback:""} · Everloot</p><div className={styles.archiveScroll} role="region" tabIndex={0} aria-label={t.table}> <table className={styles.archiveTable}><thead><tr><th scope="col">{t.class}</th><th scope="col">{t.count}</th><th scope="col">{t.share}</th></tr></thead><tbody>{[...latest.classes].sort((a,b)=>b.count-a.count).map(c=><tr key={c.label}><th scope="row">{tagLabel(c.label,locale)}</th><td>{fmt.format(c.count)}</td><td>{pct.format(c.share)}</td></tr>)}</tbody></table></div></section>}
 {latest&&foreverAnswers(latest,locale).map(item=><section key={item.question} className={styles.chart}><h2 className={styles.archiveTitle}>{item.question}</h2><p className={styles.description}>{item.answer}</p></section>)}
 <p><Link className="dd-text-link" href={localizedPath(locale,"games","wow-forever-class-population-december-2026")}>{l("Sınıf, ırk ve uzmanlık tercihlerinin ayrıntılı incelemesi","Full look at class, race and spec choices","Klassen, Völker und Spezialisierungen im Detail")} →</Link></p>
 <section className={styles.chart}><h2 className={styles.archiveTitle}>{t.method}</h2><p className={styles.description}>{t.methodText}</p><p><a className="dd-text-link" href="https://everloot.app/methodology">Everloot contributors</a>{" · "}<a className="dd-text-link" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>{" · "}<a className="dd-text-link" href="https://talentsforever.com">Talents Forever</a>{" · "}<a className="dd-text-link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p><Link className="dd-text-link" href={hub+"?view=class-insights#articles"}>{t.insights} →</Link></section></main>
}
