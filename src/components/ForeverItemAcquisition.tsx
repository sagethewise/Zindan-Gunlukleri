"use client";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import type {ItemAcquisition} from "@/lib/forever/catalogue-model";
const labels={
 tr:{title:"Nereden bulunur?",vendor:"Satıcılar",gathering:"Toplama",addon:"Addon gözlemleri",vendor_listing:"Kayıtlı satıcı listesi; stok doğrulanmadı.",gathering_reference:"Toplama referansı; kesin spawn değil.",catch_observation:"Balık tutma gözlemi.",loot_window_context:"Loot penceresi gözlemi; edinme doğrulanmadı."},
 en:{title:"Where to find",vendor:"Vendors",gathering:"Gathering",addon:"Addon observations",vendor_listing:"Saved vendor listing; stock not confirmed.",gathering_reference:"Gathering reference; not a verified spawn.",catch_observation:"Catch observation.",loot_window_context:"Loot-window context; acquisition not verified."},
 de:{title:"Bezugsorte",vendor:"Händler",gathering:"Sammeln",addon:"Addon-Beobachtungen",vendor_listing:"Gespeichertes Händlerangebot; Bestand nicht bestätigt.",gathering_reference:"Sammelreferenz; kein bestätigter Spawn.",catch_observation:"Fangbeobachtung.",loot_window_context:"Beutefenster-Kontext; Erwerb nicht bestätigt."}
};
/** Where the item comes from. Shown only when the archive has something to say. */
export default function ForeverItemAcquisition({id,locale}:{id:number;locale:Locale}){
 const t=labels[locale],[data,setData]=useState<ItemAcquisition[]>([]);
 useEffect(()=>{const ac=new AbortController();setData([]);fetch("/api/forever/items?id="+id+"&sources=1",{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.source==="supabase-archive"&&(r.item===null||r.item?.id===id)&&Array.isArray(r.sources))setData(r.sources)}).catch(()=>{});return()=>ac.abort()},[id]);
 if(!data.length)return null;
 return <section><h5>{t.title}</h5>{(["vendor","gathering","addon"] as const).map(kind=>{const rows=data.filter(s=>s.kind===kind);return rows.length>0&&<div key={kind}><p><strong>{t[kind]}</strong> ({rows.length})</p><ul>{rows.map((s,i)=><li key={i}><strong>{s.name}</strong> · {s.zone}{s.kind==="vendor"&&s.sourceId!==null&&<> · <a href={"https://everpath.zindangunlukleri.com/npcs/"+s.sourceId+"?"+new URLSearchParams({name:s.name})}>NPC #{s.sourceId}</a></>}<br/><small>{t[s.evidence as keyof typeof t]}</small></li>)}</ul></div>})}</section>
}
