"use client";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import styles from "./ClassAnalytics.module.css";
import EverlootAnalytics from "./EverlootAnalytics";
import EverlootHistory,{history} from "./EverlootHistory";
import EverlootTrends from "./EverlootTrends";
import TalentCatalog from "./TalentCatalog";
import type {Snapshot} from "@/lib/everloot-trends";
import {BarChart3,TrendingUp,History,Users,Flag,Globe,Swords,Shield,ArrowUpRight,Layers,BookOpen} from "lucide-react";

const data=[
 {name:"Hunter",de:"Jäger",color:"#AAD372",pop:15.3,rate:4.4,count:55287},
 {name:"Paladin",de:"Paladin",color:"#F48CBA",pop:13.3,rate:6.2,count:68262},
 {name:"Druid",de:"Druide",color:"#FF7C0A",pop:12,rate:6.2,count:61574},
 {name:"Warrior",de:"Krieger",color:"#C69B6D",pop:11.3,rate:6.3,count:59001},
 {name:"Mage",de:"Magier",color:"#3FC7EB",pop:11,rate:4.7,count:42870},
 {name:"Shaman",de:"Schamane",color:"#0070DD",pop:9.6,rate:7.2,count:57051},
 {name:"Warlock",de:"Hexenmeister",color:"#8788EE",pop:9.6,rate:4.8,count:38001},
 {name:"Priest",de:"Priester",color:"#F0F0F0",pop:9.5,rate:6.1,count:48399},
 {name:"Rogue",de:"Schurke",color:"#FFF468",pop:8.4,rate:6.5,count:44823}
] as const;
type Metric="rate"|"pop"|"count";
const copy={
 tr:{title:"WoW Forever · Class Analytics",intro:"Azeroth'un dokuz class'ını keşfet. Popülerlik, level 60 oranı ve karakter sayısı.",snapshot:"2 Aralık 2026 · Census veri kesiti",classes:"CLASS",popular:"EN POPÜLER",leader:"LEVEL 60 ORANI LİDERİ",total:"LEVEL 60 KARAKTER",metrics:{rate:"Level 60 oranı",pop:"Popülerlik",count:"Level 60 sayısı"},desc:{rate:"Her class'ın kendi karakterleri içinde level 60 olanların oranı.",pop:"Census'taki tüm karakterler içinde class'ın payı.",count:"Level 60'a ulaşmış takip edilen karakterlerin sayısı."},source:"Kaynak: AOTC census · Resmî Blizzard oyuncu sayısı veya leveling hızı değildir.",articles:"Class analizleri"},
 en:{title:"WoW Forever · Class Analytics",intro:"Explore all nine classes through popularity, level 60 share and character counts.",snapshot:"December 2, 2026 · Census snapshot",classes:"CLASSES",popular:"MOST POPULAR",leader:"LEVEL 60 RATE LEADER",total:"LEVEL 60 CHARACTERS",metrics:{rate:"Level 60 rate",pop:"Popularity",count:"Level 60 count"},desc:{rate:"Share of each class's tracked characters at level 60.",pop:"Class share of all tracked characters.",count:"Number of tracked characters at level 60."},source:"Source: AOTC census · Not official Blizzard player counts or leveling speed.",articles:"Class insights"},
 de:{title:"WoW Forever · Klassenstatistik",intro:"Neun Klassen im Vergleich: Beliebtheit, Stufe-60-Anteil und Charakterzahlen.",snapshot:"2. Dezember 2026 · Census-Datenstand",classes:"KLASSEN",popular:"BELIEBTESTE KLASSE",leader:"HÖCHSTER STUFE-60-ANTEIL",total:"CHARAKTERE STUFE 60",metrics:{rate:"Stufe-60-Anteil",pop:"Beliebtheit",count:"Stufe-60-Anzahl"},desc:{rate:"Anteil der erfassten Charaktere einer Klasse auf Stufe 60.",pop:"Anteil der Klasse an allen erfassten Charakteren.",count:"Anzahl erfasster Charaktere auf Stufe 60."},source:"Quelle: AOTC-Census · Keine offiziellen Blizzard-Spielerzahlen oder Levelgeschwindigkeiten.",articles:"Klassenanalysen"}
} as const;
const metrics:Metric[]=["rate","pop","count"];
export default function ClassAnalytics({locale,initialSnapshots=history,initialArchiveConnected=false}:{locale:Locale;initialSnapshots?:Snapshot[];initialArchiveConnected?:boolean}){
 const [snapshots,setSnapshots]=useState<Snapshot[]>(initialSnapshots);
 const [archiveStatus,setArchiveStatus]=useState<"loading"|"connected"|"fallback">(initialArchiveConnected?"connected":"loading");
 useEffect(()=>{const controller=new AbortController();fetch("/api/class-analytics/history",{signal:controller.signal}).then(async r=>{if(!r.ok)throw Error();const body=await r.json();if(body.gameVersion!=="forever"||!Array.isArray(body.snapshots)||!body.snapshots.length)throw Error();return body.snapshots as Snapshot[]}).then(rows=>{if(!controller.signal.aborted){setSnapshots(rows);setArchiveStatus("connected")}}).catch(()=>{if(!controller.signal.aborted)setArchiveStatus("fallback")});return()=>controller.abort()},[]);
 const [source,setSource]=useState<"aotc"|"everloot">("everloot");
 const [section,setSection]=useState<"overview"|"trends"|"archive"|"talents">("overview");
 
 const [metric,setMetric]=useState<Metric>("rate");
 const [everView,setEverView]=useState<"class"|"faction"|"levels">("class");
 const [module,setModule]=useState("population");
 const modules=[{id:"population",icon:Users,title:"Class Population",desc:{tr:"Sınıf popülerliği",en:"Class popularity",de:"Klassenbeliebtheit"}},{id:"level",icon:TrendingUp,title:"Level 60 Progression",desc:{tr:"Seviye dağılımı ve tarihsel class oranları",en:"Level bands and historical class rates",de:"Stufenverteilung und historische Klassenanteile"}},{id:"trends",icon:BarChart3,title:"Class Trends",desc:{tr:"7 / 30 / 90 günlük değişimler",en:"7 / 30 / 90-day changes",de:"7 / 30 / 90-Tage-Trends"}},{id:"spec",icon:Swords,title:"Specialization Meta",desc:{tr:"Talent tree tercihleri, hybrid build ve spec dağılımı",en:"Talent tree choices, hybrid builds and spec distribution",de:"Talentbäume, Hybrid-Builds und Spezialisierungen"},pending:true},{id:"faction",icon:Flag,title:"Faction Analysis",desc:{tr:"Horde / Alliance",en:"Horde / Alliance",de:"Horde / Allianz"}},{id:"region",icon:Globe,title:"Regional Statistics",desc:{tr:"EU / US / KR / TW",en:"EU / US / KR / TW",de:"EU / US / KR / TW"},pending:true},{id:"rulesets",icon:Layers,title:"Ruleset Breakdown",desc:{tr:"Normal (PvE) / PvP / RP / RP-PvP",en:"Normal (PvE) / PvP / RP / RP-PvP",de:"Normal (PvE) / PvP / RP / RP-PvP"},pending:true},{id:"raid",icon:Shield,title:"Raid Performance",desc:{tr:"Tank / DPS / Healer",en:"Tank / DPS / Healer",de:"Tank / DPS / Heiler"},pending:true},{id:"talents",icon:BookOpen,title:"Talent Catalog",desc:{tr:"Talent tree yapıları ve Classic Era değişimleri",en:"Talent tree structure and Classic Era changes",de:"Talentbäume und Classic-Era-Änderungen"}},{id:"archive",icon:History,title:"Historical Census",desc:{tr:"Tarihsel veri arşivi",en:"Historical archive",de:"Historisches Archiv"}}];
 function choose(id:string){setModule(id);if(id==="trends"||id==="archive"||id==="talents"){setSection(id);return;}setSection("overview");setSource("everloot");setEverView(id==="faction"?"faction":id==="level"?"levels":"class");setMetric(id==="level"?"rate":"pop");}
 const pendingSources:Record<string,{name:string;url:string}[]>={spec:[{name:"WoWCensus · Talents",url:"https://wowcensus.io/forever/talents"},{name:"ForeverDB · Population",url:"https://foreverdb.net/help/population"}],region:[{name:"Raider.IO · Population",url:"https://forever.raiderio.com/population/all/"},{name:"AOTC · Census",url:"https://www.aotc.gg/forever/population/live"}],rulesets:[{name:"Raider.IO · Rulesets",url:"https://forever.raiderio.com/population/all/"},{name:"60.tools · Population",url:"https://www.60.tools/population"}]};
 const externalLabel={tr:"Dış kaynak · Henüz entegre değil",en:"External source · Not integrated yet",de:"Externe Quelle · Noch nicht integriert"}[locale];
 const pendingText={tr:"Veri kaynağı bekleniyor",en:"Awaiting verified data",de:"Verifizierte Daten ausstehend"}[locale];
 const t=copy[locale],fmt=new Intl.NumberFormat(locale,{maximumFractionDigits:1,minimumFractionDigits:1}),int=new Intl.NumberFormat(locale),name=(c:typeof data[number])=>locale==="de"?c.de:c.name;
 const sorted=[...data].sort((a,b)=>b[metric]-a[metric]),max=metric==="rate"?8:metric==="pop"?16:70000;
 const val=(v:number)=>metric==="count"?int.format(v):locale==="tr"?"%"+fmt.format(v):fmt.format(v)+"%";
 return <section className={styles.panel} aria-label={t.title}>
  <div className={styles.hero}><div className={styles.heroCopy}><span className={styles.kicker}>DUNGEON DIARIES / WORLD OF WARCRAFT FOREVER</span><h2>{t.title}</h2><p>{t.intro}</p><span className={styles.snapshot}>{section==="talents"?"Talents Forever · CC BY 4.0":section==="overview"&&source==="aotc"?t.snapshot:"Everloot · "+({tr:"Haftalık örneklem",en:"Weekly sample",de:"Wöchentliche Stichprobe"}[locale])}</span></div></div>
  <div className={styles.moduleGrid} aria-label={t.title}>{modules.map(m=>{const Icon=m.icon;return m.pending?<div key={m.id} className={styles.modulePending}><Icon size={22} aria-hidden="true"/><strong>{m.title}</strong><span>{m.desc[locale]}</span><small>{pendingText}</small>{pendingSources[m.id]&&<div className={styles.moduleSources}><span>{externalLabel}</span>{pendingSources[m.id].map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.name} <ArrowUpRight size={12} aria-hidden="true"/></a>)}</div>}</div>:<button key={m.id} type="button" aria-pressed={module===m.id} onClick={()=>choose(m.id)}><Icon size={22} aria-hidden="true"/><strong>{m.title}</strong><span>{m.desc[locale]}</span><ArrowUpRight className={styles.moduleArrow} size={15} aria-hidden="true"/></button>})}</div>
  {(section==="trends"||section==="archive")&&archiveStatus!=="connected"&&<p className={styles.archiveNotice} role="status">{archiveStatus==="loading"?({tr:"Arşiv yükleniyor…",en:"Loading archive…",de:"Archiv wird geladen…"}[locale]):({tr:"Veritabanına erişilemedi · Paketlenmiş arşiv gösteriliyor.",en:"Database unavailable · Showing bundled archive.",de:"Datenbank nicht verfügbar · Lokales Archiv wird angezeigt."}[locale])}</p>}
  {section==="talents"?<TalentCatalog locale={locale}/>:section==="trends"?<EverlootTrends locale={locale} history={snapshots}/>:section==="archive"?<EverlootHistory locale={locale} snapshots={snapshots}/>:<>
  <div className={styles.tabs} role="group" aria-label={{tr:"Veri kaynağı",en:"Data source",de:"Datenquelle"}[locale]}><button type="button" aria-pressed={source==="aotc"} onClick={()=>setSource("aotc")}>AOTC · {{tr:"Tarihsel",en:"Historical",de:"Historisch"}[locale]}</button><button type="button" aria-pressed={source==="everloot"} onClick={()=>setSource("everloot")}>Everloot · {{tr:"Haftalık",en:"Weekly",de:"Wöchentlich"}[locale]}</button></div>
  {source==="everloot"?<EverlootAnalytics key={everView} locale={locale} snapshots={snapshots} initialView={everView}/>:<>
  <div className={styles.stats}>
   <div><span>{t.classes}</span><strong>09</strong></div>
   <div><span>{t.popular}</span><strong style={{color:"#AAD372"}}>{locale==="de"?"Jäger":"Hunter"}</strong><small>{locale==="tr"?"%15,3":"15.3%"}</small></div>
   <div><span>{t.leader}</span><strong style={{color:"#68B5FF"}}>{locale==="de"?"Schamane":"Shaman"}</strong><small>{locale==="tr"?"%7,2":"7.2%"}</small></div>
   <div><span>{t.total}</span><strong>{int.format(475268)}</strong></div>
  </div>
  <div className={styles.chart}>
   <div className={styles.tabs} role="group" aria-label={t.title}>{metrics.map(m=><button key={m} type="button" aria-pressed={metric===m} onClick={()=>setMetric(m)}>{t.metrics[m]}</button>)}</div>
   <p className={styles.description}>{t.desc[metric]}</p>
   <div className={styles.rows} aria-live="polite">{sorted.map((c,i)=><div key={c.name} className={styles.row}><span className={styles.rank}>{String(i+1).padStart(2,"0")}</span><span className={styles.name} style={{color:c.name==="Shaman"?"#68B5FF":c.color}}>{name(c)}</span><div className={styles.track}><div className={styles.bar} style={{width:(100*c[metric]/max)+"%",background:c.color}}/></div><strong className={styles.value}>{val(c[metric])}</strong></div>)}</div>
   <a className={styles.source} href="https://www.aotc.gg/forever/population/live" target="_blank" rel="noreferrer">{t.source} ↗</a>
  </div>
  </>}
  </>}
 </section>
}
