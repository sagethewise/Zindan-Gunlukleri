"use client";
import {useMemo,useSyncExternalStore} from "react";
import {usePathname} from "next/navigation";
import {Search} from "lucide-react";
import {messages,type Locale} from "@/lib/i18n";
import {designText,hubs} from "@/lib/game-hubs";
import type {PostSummary} from "@/lib/types";
import {guideTranslation} from "@/lib/guide-translations";
import {catalogQueryString,catalogView,contentInView,contentText,contentViews,isGossip,type CatalogQuery,type ContentView} from "@/lib/content-kind";
import GuideCards from "./GuideCards";

function subscribe(listener:()=>void) {
 window.addEventListener("popstate",listener);
 window.addEventListener("dd-catalog-change",listener);
 return()=>{window.removeEventListener("popstate",listener);window.removeEventListener("dd-catalog-change",listener)};
}
const currentSearch=()=>window.location.search.slice(1);

export default function GuideCatalog({posts,locale,hubId,query={}}:{posts:PostSummary[];locale:Locale;hubId?:string;query?:CatalogQuery}){
 const pathname=usePathname(),initialSearch=catalogQueryString(query);
 const searchString=useSyncExternalStore(subscribe,currentSearch,()=>initialSearch);
 const params=useMemo(()=>new URLSearchParams(searchString),[searchString]);
 const d=designText[locale],m=messages[locale],copy=contentText[locale];
 const requestedGame=params.get("game")??"";
 const filter=hubId??(hubs.some(h=>h.id===requestedGame)?requestedGame:""),search=params.get("q")??"",sort=params.get("sort")==="oldest"?"oldest":"newest";
 const pool=useMemo(()=>posts.filter(p=>!filter||hubs.some(h=>h.id===filter&&(h.slugs as readonly string[]).includes(p.slug))),[posts,filter]);
 const view=catalogView(pool,params),gossipOnly=view==="news"&&params.get("gossip")==="1";
 const counts={guides:contentInView(pool,"guides").length,news:contentInView(pool,"news").length,lore:contentInView(pool,"lore").length,"class-insights":contentInView(pool,"class-insights").length};
 const hasGossip=pool.some(isGossip);
 const filtered=useMemo(()=>contentInView(pool,view,gossipOnly).filter(p=>{const t=guideTranslation(p,locale);return (t.title+" "+t.summary+" "+(p.metadata.tags??[]).join(" ")).toLocaleLowerCase(locale).includes(search.toLocaleLowerCase(locale));}).sort((a,b)=>sort==="newest"?Date.parse(b.metadata.date)-Date.parse(a.metadata.date):Date.parse(a.metadata.date)-Date.parse(b.metadata.date)),[pool,locale,view,gossipOnly,search,sort]);
 function update(values:Record<string,string|null>,replace=false){
  const url=new URL(window.location.href);
  for(const [key,value] of Object.entries(values)){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key)}
  window.history[replace?"replaceState":"pushState"](window.history.state,"",url.pathname+url.search+url.hash);
  window.dispatchEvent(new Event("dd-catalog-change"));
 }
 function viewHref(next:ContentView){const url=new URLSearchParams(searchString);url.set("view",next);if(next!=="news")url.delete("gossip");return pathname+"?"+url.toString()+"#articles"}
 return <section id="articles" className="dd-section dd-content-catalog" aria-label={copy.all}>
  <div className="dd-section-head"><h2>{copy.all}</h2><span className="dd-kicker" aria-live="polite" aria-atomic="true">{filtered.length} / {pool.length} {copy.count}</span></div>
  <nav className="dd-content-switch" aria-label={copy.viewLabel}>{contentViews.filter(next=>next!=="class-insights"||counts[next]>0||view===next).map(next=><a key={next} href={viewHref(next)} aria-current={view===next?"page":undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();update({view:next,gossip:next!=="news"?null:params.get("gossip")})}}>{copy[next]} <span>{counts[next]}</span></a>)}</nav>
  <div className="dd-filter"><label className="dd-search"><Search size={18}/><input aria-label={copy.search} placeholder={copy.search} value={search} onChange={e=>update({q:e.target.value||null},true)}/></label>{!hubId&&<select aria-label={d.filter} value={filter} onChange={e=>update({game:e.target.value||null,view,gossip:gossipOnly?"1":null})}><option value="">{m.all}</option>{hubs.filter(h=>h.slugs.length).map(h=><option key={h.id} value={h.id}>{h.name}</option>)}</select>}<select aria-label={d.latest} value={sort} onChange={e=>update({sort:e.target.value==="newest"?null:e.target.value})}><option value="newest">{d.latest}</option><option value="oldest">{d.oldest}</option></select>{view==="news"&&hasGossip&&<label className="dd-gossip-filter"><input type="checkbox" checked={gossipOnly} onChange={e=>update({view:"news",gossip:e.target.checked?"1":null})}/>{copy.onlyGossip}</label>}</div>
  {filtered.length?<GuideCards posts={filtered} locale={locale}/>:<div className="dd-empty"><p>{view==="lore"&&!counts.lore?copy.loreEmpty:copy.empty}</p>{(search||gossipOnly||filter&&!hubId)&&<button type="button" className="dd-text-link" onClick={()=>update({q:null,gossip:null,game:null,sort:null,view:null})}>{copy.reset}</button>}</div>}
 </section>
}
