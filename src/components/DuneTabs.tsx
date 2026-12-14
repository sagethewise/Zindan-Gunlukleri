"use client";
import {useState,useEffect,useRef} from "react";
import Image from "next/image";
import Link from "next/link";
import {Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2,ChevronLeft,ChevronRight,Search,ArrowUpRight} from "lucide-react";
import styles from "./Universe.module.css";
import type {Locale} from "@/lib/i18n";
const icons=[Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2];
type Row={title:string;body:string;group:number;id:number;href:string;image:string};
export default function DuneTabs({locale,labels,keysList,rows}:{locale:Locale;labels:string[];keysList:string[];rows:Row[]}){
 const [index,set]=useState(0),[q,search]=useState(""),[topic,filter]=useState(-1),[sort,order]=useState("default");
 const nav=useRef<HTMLElement>(null);
 const [edges,change]=useState([false,false]);
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const all=t("Tümü","All","Alle"),placeholder=t("Başlık veya konuda ara...","Search titles or topics…","Titel oder Thema suchen…");
 const reset=()=>{search("");filter(-1);order("default")};
 useEffect(()=>{
  const sync=()=>{set(Math.max(0,keysList.indexOf(location.hash.slice(1))));reset()};
  sync();window.addEventListener("hashchange",sync);
  return ()=>window.removeEventListener("hashchange",sync);
 },[keysList]);
 useEffect(()=>{
  const el=nav.current;if(!el)return;
  const refresh=()=>change([el.scrollLeft>1,el.scrollLeft+el.clientWidth<el.scrollWidth-1]);
  const active=el.children[index] as HTMLElement;
  if(active){
   const box=active.getBoundingClientRect(),rail=el.getBoundingClientRect();
   if(box.left<rail.left||box.right>rail.right)el.scrollLeft+=box.left-rail.left-(rail.width-box.width)/2;
  }
  refresh();const watcher=new ResizeObserver(refresh);watcher.observe(el);
  el.addEventListener("scroll",refresh);
  return ()=>{watcher.disconnect();el.removeEventListener("scroll",refresh)};
 },[index]);
 const move=(dir:number)=>nav.current?.scrollBy({left:dir*240,behavior:"smooth"});
 const subjects=[0,1,2,0,0,3,3,0,3,3,3,3,3,1,1,1,2,2,2];
 const pool=rows.filter(r=>!index||r.group===index);
 const normalize=(s:string)=>s.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
 const matches=pool.filter(r=>(topic<0||topic===subjects[r.id])&&normalize(r.title+" "+r.body+" "+labels[r.group]).includes(normalize(q.trim())));
 if(sort!=="default")matches.sort((a,b)=>(sort==="az"?1:-1)*a.title.localeCompare(b.title,locale));
 const date=new Date("2026-12-14T12:00:00Z").toLocaleDateString(locale,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
 return <section id="articles" className="dd-section dd-content-catalog dd-warcraft-catalog" aria-label="Dune">
 <div className="dd-section-head"><h2>{index?labels[index]:t("Dune içerikleri","Dune articles","Dune-Beiträge")}</h2><span className="dd-kicker" aria-live="polite">{matches.length} / {pool.length} {t("İçerik","Articles","Beiträge")}</span></div>
 <div className="dd-tabrail">
 <button type="button" className="dd-tabrail-arrow" aria-label={t("Önceki sekmeler","Previous tabs","Vorherige Tabs")} disabled={!edges[0]} onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
 <nav ref={nav} className="dd-content-switch dd-wow-scrollnav" aria-label="Dune">
 {labels.map((label,i)=>{const Icon=icons[i];return <a key={label} href={"#"+keysList[i]} aria-current={i===index?"page":undefined}><Icon size={20} aria-hidden/>{label}<span>{i?rows.filter(r=>r.group===i).length:rows.length}</span></a>})}
 </nav>
 <button type="button" className="dd-tabrail-arrow" aria-label={t("Sonraki sekmeler","Next tabs","Weitere Tabs")} disabled={!edges[1]} onClick={()=>move(1)}><ChevronRight size={18}/></button></div>
 {!index&&<div className={"dd-forever-quick-topics "+styles.duneTopics} role="group" aria-label={all}>
 {[all,t("Arrakis ve Fremenler","Arrakis & Fremen","Arrakis und Fremen"),t("Uyarlamalar","Adaptations","Adaptionen"),t("Oyun dünyası","Gaming","Spielwelten"),t("İktidar ve hanedanlar","Power & houses","Macht und Häuser")].map((name,k)=><button type="button" key={name} aria-pressed={topic===k-1} onClick={()=>filter(k-1)}>{name}<span>{k?rows.filter(r=>subjects[r.id]===k-1).length:rows.length}</span></button>)}</div>}
 <div className="dd-filter">
 <label className="dd-search" style={{flex:"1 1 280px",minWidth:0}}><Search size={18}/><input aria-label={placeholder} placeholder={placeholder} value={q} onChange={e=>search(e.target.value)}/></label>
 <select aria-label={t("Sırala","Sort","Sortieren")} value={sort} onChange={e=>order(e.target.value)}><option value="default">{index===3?t("Okuma sırası","Reading order","Lesereihenfolge"):t("Önerilen sıra","Recommended","Empfohlen")}</option><option value="az">A – Z</option><option value="za">Z – A</option></select></div>
 {(q||topic!==-1||sort!=="default")&&<button type="button" className="dd-text-link dd-topic-reset" onClick={reset}>{t("Filtreleri temizle","Reset filters","Filter löschen")}</button>}
 <div className="dd-warcraft-rows">{matches.map(r=><Link key={r.id} href={r.href} className="dd-warcraft-row group">
 <div className="dd-warcraft-row-art"><Image src={r.image} alt="" fill sizes="(max-width:700px) 34vw, 360px" className="object-cover"/></div>
 <div className="dd-warcraft-row-copy"><span className="dd-warcraft-row-kind"><ArrowUpRight size={17} aria-hidden/>{labels[r.group]}</span><h3>{r.title}</h3><p>{r.body.length>130?r.body.slice(0,128).replace(/\s+\S*$/,"")+"…":r.body}</p><time dateTime="2026-12-14">{date}</time></div>
 <ArrowUpRight className="dd-warcraft-watermark" size={100} aria-hidden/></Link>)}</div>
 {!matches.length&&<div className="dd-empty">{t("Eşleşen içerik bulunamadı.","No matches.","Keine Treffer.")}</div>}
 </section>
}