"use client";
import {useMemo,useState} from "react";
import {Search} from "lucide-react";
import {messages,type Locale} from "@/lib/i18n";
import {designText,hubs} from "@/lib/game-hubs";
import type {PostSummary} from "@/lib/types";
import {guideTranslation} from "@/lib/guide-translations";
import GuideCards from "./GuideCards";

export default function GuideCatalog({posts,locale,initialHub=""}:{posts:PostSummary[];locale:Locale;initialHub?:string}){
 const [search,setSearch]=useState(""),[filter,setFilter]=useState(initialHub),[sort,setSort]=useState("newest");
 const d=designText[locale],m=messages[locale];
 const filtered=useMemo(()=>posts.filter(p=>{const t=guideTranslation(p,locale);return (!filter||hubs.some(h=>h.id===filter&&(h.slugs as readonly string[]).includes(p.slug)))&& (t.title+" "+t.summary+" "+(p.metadata.tags??[]).join(" ")).toLocaleLowerCase(locale).includes(search.toLocaleLowerCase(locale));}).sort((a,b)=>sort==="newest"?Date.parse(b.metadata.date)-Date.parse(a.metadata.date):Date.parse(a.metadata.date)-Date.parse(b.metadata.date)),[posts,locale,filter,search,sort]);
 return <section className="dd-section"><div className="dd-section-head"><div><p className="dd-kicker">{d.guideLabel}</p><h2>{d.allGuides}</h2></div><span className="dd-kicker">{filtered.length} / {posts.length}</span></div><div className="dd-filter"><label className="dd-search"><Search size={18}/><input aria-label={d.search} placeholder={d.search} value={search} onChange={e=>setSearch(e.target.value)}/></label><select aria-label={d.filter} value={filter} onChange={e=>setFilter(e.target.value)}><option value="">{m.all}</option>{hubs.filter(h=>h.slugs.length).map(h=><option key={h.id} value={h.id}>{h.name}</option>)}</select><select aria-label={d.latest} value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">{d.latest}</option><option value="oldest">{d.oldest}</option></select></div>{filtered.length?<GuideCards posts={filtered} locale={locale}/>:<div className="dd-empty">{d.noResults}</div>}</section>
}
