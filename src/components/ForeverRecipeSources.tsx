"use client";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import ForeverNpcDetails from "./ForeverNpcDetails";
import QuestChainPanel from "./QuestChainPanel";
type Row={kind:string;id:number|null;name:string;zone:string|null;seenInForever:boolean;origin:string|null};
export default function ForeverRecipeSources({profession,id,name,locale}:{profession:string;id:number;name:string;locale:Locale}){
 const [open,setOpen]=useState(false),[rows,setRows]=useState<Row[]|null>(null),[error,setError]=useState(false);
 const t={tr:{title:"Trainer, görev ve drop kaynakları",loading:"Kaynaklar okunuyor…",missing:"Eşleşen kaynak yok.",error:"Kaynaklara erişilemiyor.",seen:"Forever gözlemi",reference:"Kaynak referansı"},en:{title:"Trainer, quest and drop sources",loading:"Reading sources…",missing:"No matching sources.",error:"Sources unavailable.",seen:"Forever observation",reference:"Source reference"},de:{title:"Lehrer-, Quest- und Beutequellen",loading:"Quellen werden geladen…",missing:"Keine passenden Quellen.",error:"Quellen nicht verfügbar.",seen:"Forever-Beobachtung",reference:"Quellenreferenz"}}[locale];
 useEffect(()=>{if(!open)return;const ac=new AbortController();setError(false);fetch("/api/forever/professions?"+new URLSearchParams({profession,id:String(id),name}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(ac.signal.aborted)return;if(r.recipe!==null&&r.recipe?.id!==id)throw Error();setRows((r.recipe?.sources??[]).filter((x:Row)=>x.kind!=="vendors"))}).catch(()=>{if(!ac.signal.aborted)setError(true)});return()=>ac.abort()},[open,profession,id,name]);
 return <details onToggle={e=>setOpen(e.currentTarget.open)}><summary>{t.title}</summary>{open&&(error?<p>{t.error}</p>:rows===null?<p role="status">{t.loading}</p>:!rows.length?<p>{t.missing}</p>:<ul>{rows.map((r,i)=><li key={i}>{r.kind==="trainers"&&r.id?<ForeverNpcDetails id={r.id} name={r.name} locale={locale} role="trainer"/>:r.name} · {r.kind}{r.zone?" · "+r.zone:""} · {r.seenInForever?t.seen:t.reference}{r.kind==="quests"&&r.id&&<QuestChainPanel showCatalogueLink id={r.id} locale={locale}/>}</li>)}</ul>)}</details>
}
