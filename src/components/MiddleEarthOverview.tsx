import Link from "next/link";
import {BookOpen,ChevronDown,Compass,ScrollText,Sparkles,Users,Swords,Map,Landmark,History,ArrowUpRight} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import {middleEarthPack} from "@/lib/middle-earth-pack";
import {SpoilerAlert} from "./WorldTimeline";
import s from "./RealmOverview.module.css";
export default function MiddleEarthOverview({locale,hub}:{locale:Locale;hub:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const {hub:info,articles}=middleEarthPack(locale);
 const icons=[Sparkles,Users,Swords,Landmark,History,Map,BookOpen];
 return <section className={s.wrap} aria-labelledby="middle-earth-intro">
 <header className={s.title}><Compass size={28} aria-hidden/><h2 id="middle-earth-intro">{info.heading}</h2></header>
 <div className={s.story}>{info.intro.map(p=><p key={p}>{p}</p>)}</div>
 <details className={s.facts}><summary><ScrollText size={18}/>{t("Diyar künyesi","World at a glance","Die Welt im Überblick")}<ChevronDown size={16}/></summary><dl>{info.facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></details>
 <div className={s.row}><h3>{t("Orta Dünya rehber serisi · Okuma sırası","Middle-earth guide series · Reading order","Mittelerde-Leitfaden · Lesereihenfolge")}</h3></div>
 <div className={s.deck}>{info.topics.map(([title,body],i)=>{
  const Icon=icons[i],article=articles[i],number=String(i+1).padStart(2,"0");
  const inside=<><span className={s.symbol}><Icon size={25} strokeWidth={1.5}/></span><small>{number}</small>{article?<SpoilerAlert locale={locale}/>:<small>{t("Sonraki paket","Upcoming chapter","Folgt in einem späteren Paket")}</small>}<strong>{title}</strong><span>{body}</span></>;
  return article?<Link key={number} className={s.card} href={hub+"/"+article.slug}><ArrowUpRight size={20} aria-hidden/>{inside}</Link>:<div key={number} className={s.card} style={{opacity:.68}}>{inside}</div>;
 })}</div></section>;
}
