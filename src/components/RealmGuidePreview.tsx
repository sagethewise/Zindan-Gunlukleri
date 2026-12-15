import Image from "next/image";
import Link from "next/link";
import {BookOpen,ArrowUpRight,Users,WandSparkles} from "lucide-react";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";
type Item={href:string;title:string;image:string};
export default function RealmGuidePreview({locale,rows,characterLink,title,world}:{locale:Locale;rows:Item[];characterLink?:boolean;title?:string;world?:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 if(!rows.length)return null;
 const Icon=world==="harry-potter"?WandSparkles:BookOpen;
 return <section className={s.realmPanel+" "+s.sharedGuidePreview}>
 <div className={s.panelHeading}><h2><Icon size={23}/><span>{title??t("Hikâye ve lore rehberleri","Story and lore guides","Geschichte und Lore-Leitfäden")}</span></h2><div className={s.previewActions}>{characterLink&&<a href="#characters"><Users size={15}/>{t("Karakterler","Characters","Figuren")}</a>}<a href="#lore">{t("Tümünü gör","View all","Alle anzeigen")} <ArrowUpRight size={14}/></a></div></div>
 <div className={s.guideLoreGrid+" "+s.sharedGuideGrid}>{rows.slice(0,4).map(r=><Link key={r.href} href={r.href} className={s.houseCard+" "+s.guideLoreCard+" "+s.sharedGuideCard}>
 <div className={s.hogwartsLoreArt}><Image src={r.image} fill sizes="(max-width:620px) 48vw,(max-width:1050px) 33vw,25vw" alt="" className="object-cover"/></div>
 <strong>{r.title}</strong>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}<ArrowUpRight size={15} className={s.hogwartsGuideArrow} aria-hidden/>
 </Link>)}</div>
 </section>
}
