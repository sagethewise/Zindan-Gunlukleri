"use client";
import Link from "next/link";
import {useState} from "react";
import type {Locale} from "@/lib/i18n";
import {categories,profiles,entries,geography,metadataFor,sources} from "./dune-registry";
import s from "./DuneDiscover.module.css";

export default function DuneIndex({locale,hub,articles}:{locale:Locale;hub:string;articles:{slug:string;title:string}[]}){
 const [query,setQuery]=useState("");
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const lang={tr:0,en:1,de:2}[locale];
 const groups=categories(locale).map(title=>({title,items:[] as {name:string;href:string;kind:string}[]}));
 function add(topic:number,name:string,path:string,kind:string){groups[topic-1].items.push({name,href:hub+path,kind})}
 for(const a of articles){
  const meta=metadataFor(a.slug);
  for(const topic of meta.topics)add(topic,a.title,"/"+a.slug,meta.sources.map(i=>sources(locale)[i]).join(" · "));
 }
 for(const p of profiles(locale))add(5,p.title,"/"+p.slug,p.house);
 const {houses,factions,planets}=geography(locale);
 houses.forEach(([name],i)=>add(6,name,"?entry=house"+i+"#houses",groups[5].title));
 factions.forEach(([name],i)=>add(7,name,"?entry=power"+i+"#powers",groups[6].title));
 planets.forEach(([name],i)=>add(8,name,"?entry=planet"+i+"#atlas",groups[7].title));
 entries.forEach(([g,n],i)=>{if(+g<4)add([9,10,13,11][+g],n.split("/")[lang]??n,"?entry=entry"+i+"#encyclopedia",t("Ansiklopedi","Encyclopedia","Lexikon"))});
 const fold=(x:string)=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
 const term=fold(query.trim());
 const hint=t("İndekste ara","Search index","Index durchsuchen");
 const visible=groups.map(({title,items})=>({title,items:items.filter(item=>fold([item.name,item.kind,title].join(" ")).includes(term))}));
 return <section className={s.realmPanel}><div className={s.codexSearch}><input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label={hint} placeholder={hint}/><span aria-live="polite">{new Set(visible.flatMap(g=>g.items.map(i=>i.href))).size} {t("kayıt","entries","Einträge")}</span></div>
 {visible.map(({title,items},i)=>!items.length&&term?null:<details key={title+Boolean(term)} open={!!term} style={{borderBottom:"1px solid #ffffff24",paddingBlock:16}}>
 <summary style={{cursor:"pointer",fontSize:18}}><span style={{color:"#edbd83",marginRight:16}}>{String(i+1).padStart(2,"0")}</span>{title}<span style={{float:"right",color:"#edbd83"}}>{items.length}</span></summary>
 {items.length?items.map(item=><Link key={item.href} href={item.href} style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:8,padding:"12px 8px"}}><span>{item.name} ↗</span><small style={{color:"#b9c2cf"}}>{item.kind}</small></Link>):<p>{t("Bu başlıkta henüz içerik yok.","No entries yet.","Noch keine Einträge.")}</p>}
 </details>)}</section>
}