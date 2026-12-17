"use client";
import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {ArrowRight,Search,UserRound,EyeOff} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import type {CharacterCardData} from "@/lib/character-sheet";
import s from "./CharacterGlassGrid.module.css";
const pageSize=24;
export default function CharacterGlassGrid({cards,locale}:{cards:CharacterCardData[];locale:Locale}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const [query,setQuery]=useState(""),[page,setPage]=useState(0);
 const normalize=(v:string)=>v.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
 const filtered=cards.filter(p=>normalize(p.title+" "+p.summary).includes(normalize(query.trim())));
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize)),current=Math.min(page,pages-1);
 const visible=filtered.slice(current*pageSize,(current+1)*pageSize);
 return <section className={s.directory} aria-label={t("Karakterler","Characters","Figuren")}>
 <div className={s.toolbar}><h2>{t("Karakterler","Characters","Figuren")}</h2><label className={s.search}><Search size={17} aria-hidden/><input value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder={t("Karakter ara","Search characters","Figuren suchen")} aria-label={t("Karakter ara","Search characters","Figuren suchen")}/></label><span aria-live="polite">{filtered.length} {t("karakter","characters","Figuren")}</span></div>
 <div className={s.grid}>
 {visible.map(card=><Link key={card.slug} href={card.href} className={s.card} prefetch={false}>
 <div className={s.top}><div className={s.portrait}>{card.image?<Image src={card.image} fill sizes="(max-width: 360px) 60px, (max-width: 560px) 72px, 78px" alt="" loading="lazy" className={s.image}/>:<UserRound aria-hidden size={31}/>}</div>
 <div className={s.copy}><h3>{card.title}</h3><p>{card.summary}</p><div className={s.badgeSlot}>{card.spoiler&&<span className={s.badge}><EyeOff size={12} aria-hidden/>{t("Spoiler içerir","Contains spoilers","Enthält Spoiler")}</span>}</div></div></div>
 <span className={s.cta}>{t("Karakteri keşfet","Explore character","Figur entdecken")} <ArrowRight size={15} aria-hidden/></span>
 </Link>)}
 </div>
 {!visible.length&&<p role="status">{t("Karakter bulunamadı.","No characters found.","Keine Figuren gefunden.")}</p>}
 {pages>1&&<nav className={s.pager} aria-label={t("Karakter sayfaları","Character pages","Figurenseiten")}><button type="button" disabled={!current} onClick={()=>setPage(current-1)}>{t("Önceki","Previous","Zurück")}</button><span aria-live="polite" aria-label={t(`Sayfa ${current+1} / ${pages}`,`Page ${current+1} of ${pages}`,`Seite ${current+1} von ${pages}`)}>{current+1} / {pages}</span><button type="button" disabled={current===pages-1} onClick={()=>setPage(current+1)}>{t("Sonraki","Next","Weiter")}</button></nav>}
 </section>
}
