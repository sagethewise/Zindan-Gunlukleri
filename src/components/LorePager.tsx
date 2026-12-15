import Link from "next/link";
import {ArrowLeft,ArrowRight,BookOpen} from "lucide-react";
import {isSpoiler} from "@/lib/spoilers";
import type {Locale} from "@/lib/i18n";
import s from "./LorePager.module.css";
type Item={slug:string;title:string;href:string;body?:string};
export default function LorePager({locale,items,slug,back}:{locale:Locale;items:Item[];slug:string;back:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const index=items.findIndex(item=>item.slug===slug);
 if(index<0)return null;
 const previous=items[index-1],next=items[index+1];
 const card=(item:Item,forward:boolean)=>{
 const Arrow=forward?ArrowRight:ArrowLeft;
 return <Link className={s.card} data-direction={forward?"next":"previous"} href={item.href} rel={forward?"next":"prev"}>
 <span className={s.arrow}><Arrow size={20} strokeWidth={1.65}/></span>
 <span className={s.copy}><span className={s.meta}><small>{forward?t("Sonraki yazı","Next article","Nächster Beitrag"):t("Önceki yazı","Previous article","Vorheriger Beitrag")}</small>{isSpoiler(item.href)&&<span className={s.badge}>{t("Spoiler içerir","Spoiler alert","Spoilerwarnung")}</span>}</span><strong title={item.title}>{item.title}</strong></span></Link>
 };
 return <nav aria-label={t("Lore okuma sırası","Lore reading order","Lore-Lesereihenfolge")} className={s.pager}>
 <div className={s.header}><span><BookOpen size={17}/>{t("Okuma yolculuğu","Reading journey","Lesereise")}</span><span className={s.count}>{String(index+1).padStart(2,"0")} / {String(items.length).padStart(2,"0")}</span></div>
 <div className={s.grid}>{previous?card(previous,false):<span className={s.empty}/>} {next?card(next,true):<span className={s.empty}/>}</div>
 <div className={s.footer}><Link href={back}>{t("Tüm lore içeriklerine dön","Back to all lore articles","Zurück zu allen Lore-Beiträgen")}</Link></div>
 </nav>;
}
