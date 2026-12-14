import {SpoilerAlert} from "./WorldTimeline";
import Link from "next/link";
import {CookingPot,Mountain,ArrowUpRight,BookOpen,Castle,ChevronDown,Compass,Flower2,GraduationCap,Map,Scale,ScrollText,Sparkles,Swords,TreeDeciduous,Users} from "lucide-react";
import s from "./RealmOverview.module.css";

type Props={hub:string;intro:string[];facts:string[][];topics:string[][];articles:{slug:string}[];clover?:boolean};

export default function RealmOverview({hub,intro,facts,topics,articles,clover}:Props){
 const meshi=hub.endsWith("/delicious-in-dungeon");
 const icons=meshi?[Mountain,Sparkles,CookingPot,Users]:clover?[Castle,BookOpen,Swords,TreeDeciduous]:[Sparkles,Map,Scale,GraduationCap];
 const Crest=meshi?CookingPot:clover?Compass:Flower2;
 return <section className={s.wrap} aria-labelledby="realm-intro">
 <header className={s.title}><Crest aria-hidden size={28}/><h2 id="realm-intro">{meshi?"Altın Krallık’ın derinliklerinde":clover?"Yonca Krallığı’nın ötesinde":"Himmel’in izinde"}</h2></header>
 <div className={s.story}>{intro.map(p=><p key={p}>{p}</p>)}</div>
 <details className={s.facts}><summary><ScrollText size={18}/>Diyar künyesi<ChevronDown size={16}/></summary>
 <dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></details>
 <div className={s.row}><h3>Bu diyarda neleri keşfedeceksiniz?</h3>
 <Link href={hub+(meshi?"/karakterler":"#characters")}><Users size={17}/>Karakterler rehberi <ArrowUpRight size={16}/></Link></div>
 <div className={s.deck}>{topics.map(([title,body],i)=>{
 const Icon=icons[i];
 return <Link className={s.card} key={title} href={hub+"/"+articles[i].slug}>
 <span className={s.symbol}><Icon size={25} strokeWidth={1.5}/></span>
 <ArrowUpRight size={20} aria-hidden/>
 <SpoilerAlert locale="tr"/><strong>{title}</strong><span>{body}</span></Link>
 })}</div>
 </section>
}
