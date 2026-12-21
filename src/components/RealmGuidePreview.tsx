import Image from "next/image";
import Link from "next/link";
import {BookOpen,ArrowUpRight,ArrowRight,WandSparkles,ScrollText,Mountain,Sparkles,Swords,FlaskConical,Newspaper,type LucideIcon} from "lucide-react";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";
import EditorialNewsDates from "./EditorialNewsDates";
import type {EditorialDates} from "@/lib/dune-review-news";
type Item={href:string;title:string;image:string}&EditorialDates;
export default function RealmGuidePreview({locale,rows,newsRows=[],title,world}:{locale:Locale;rows:Item[];newsRows?:Item[];title?:string;world?:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 if(!rows.length&&!newsRows.length)return null;
 const Icon=world==="harry-potter"?WandSparkles:world==="lord-of-the-rings"?ScrollText:world==="dune"?FlaskConical:world==="star-wars"?Sparkles:world==="warcraft"?Swords:world==="delicious-in-dungeon"?Mountain:BookOpen;
 const panel=(items:Item[],heading:string,href:string,HeadingIcon:LucideIcon,limit:number)=>{
 if(!items.length)return null;
 return <section className={s.editorialColumn}>
 <div className={s.panelHeading}><h2><HeadingIcon size={23}/><span>{heading}</span></h2><a className={s.editorialViewAll} href={href}>{t("Tümünü gör","View all","Alle anzeigen")} <ArrowUpRight size={14} aria-hidden/></a></div>
 <div className={s.editorialList}>{items.slice(0,limit).map(r=><Link key={r.href} href={r.href} className={s.editorialRow}>
 <div className={s.editorialThumb}><Image src={r.image} fill sizes="(max-width:620px) 100px, 160px" alt="" className="object-cover"/></div>
 <div className={s.editorialCopy}><strong>{r.title}</strong>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>} {r.publishedAt&&<EditorialNewsDates locale={locale} publishedAt={r.publishedAt} updatedAt={r.updatedAt}/>}</div>
 <ArrowRight className={s.editorialArrow} size={18} aria-hidden/>
 </Link>)}</div>
 </section>;
 };
 return <div className={s.editorialSplit} data-single={!rows.length||!newsRows.length}>
 {panel(rows,title??t("Hikâye ve lore rehberleri","Story and lore guides","Geschichte und Lore-Leitfäden"),"#lore",Icon,4)}
 {panel(newsRows,t("Son gelişmeler","Latest news","Aktuelles"),"#news",Newspaper,4)}
 </div>;
}
