import Image from "next/image";
import RealmArchive from "./RealmArchive";
import {hogwartsArticleImages} from "@/lib/hogwarts-media";
import type {Locale} from "@/lib/i18n";
import {SpoilerAlert} from "./WorldTimeline";
import Link from "next/link";
import {CookingPot,Mountain,ArrowUpRight,BookOpen,Castle,ChevronDown,Compass,Flower2,GraduationCap,Map,Scale,ScrollText,Sparkles,Swords,TreeDeciduous,Users} from "lucide-react";
import s from "./RealmOverview.module.css";

type Props={heading?:string;locale?:Locale;hub:string;intro:string[];facts:string[][];topics:string[][];articles:{slug:string}[];clover?:boolean;compact?:boolean;introOnly?:boolean};

export default function RealmOverview({hub,intro,facts,topics,articles,clover,locale="tr",heading,compact=false,introOnly=false}:Props){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const meshi=hub.endsWith("/delicious-in-dungeon");
 const hogwarts=hub.endsWith("/harry-potter");
 const icons=meshi?[Mountain,Sparkles,CookingPot,Users]:clover?[Castle,BookOpen,Swords,TreeDeciduous]:[Sparkles,Map,Scale,GraduationCap];
 const Crest=hogwarts?Castle:meshi?CookingPot:clover?Compass:Flower2;
 const world=hub.split("/").pop()??"";
 if(introOnly)return <RealmArchive world={world} locale={locale} content={{heading:heading??(meshi?"Altın Krallık’ın derinliklerinde":clover?"Yonca Krallığı’nın ötesinde":"Himmel’in izinde"),intro,facts}}/>;
 return <section className={s.wrap+(introOnly?" "+s.introPanel:"")} aria-labelledby={compact?"realm-topics":"realm-intro"}>
 {!compact&&<><header className={s.title}><Crest aria-hidden size={28}/><h2 id="realm-intro">{heading??(meshi?"Altın Krallık’ın derinliklerinde":clover?"Yonca Krallığı’nın ötesinde":"Himmel’in izinde")}</h2></header>
 <div className={s.story}>{intro.map(p=><p key={p}>{p}</p>)}</div>
 <details className={s.facts}><summary><ScrollText size={18}/>{t("Diyar künyesi","World at a glance","Die Welt im Überblick")}<ChevronDown size={16}/></summary>
 <dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></details></>}
 {!introOnly&&<><div className={s.row}><h3 id="realm-topics">{t("Bu diyarda neleri keşfedeceksiniz?","Explore this world","Entdecke diese Welt")}</h3>
 <Link href={hub+(meshi||hogwarts?"/karakterler":"#characters")}><Users size={17}/>{t("Karakterler rehberi","Character guide","Figurenübersicht")} <ArrowUpRight size={16}/></Link></div>
 <div className={s.deck}>{topics.map(([title,body],i)=>{
 const Icon=icons[i],cover=hogwarts?hogwartsArticleImages[articles[i].slug]:undefined;
 return <Link className={s.card+(cover?" "+s.illustrated:"")} key={title} href={hub+"/"+articles[i].slug}>
 {cover?<div className={s.cover}><Image src={cover} fill sizes="(max-width:530px) 100vw,(max-width:1000px) 50vw,25vw" alt="" className="object-cover"/></div>:<span className={s.symbol}><Icon size={25} strokeWidth={1.5}/></span>}
 <ArrowUpRight size={20} aria-hidden/>
 <SpoilerAlert locale={locale}/><strong>{title}</strong><span>{body}</span></Link>
 })}</div></>}
 </section>
}
