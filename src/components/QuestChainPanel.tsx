"use client";
import QuestEligibilityPanel from "./QuestEligibilityPanel";
import QuestGraphPanel from "./QuestGraphPanel";
import ArchiveRelationshipPanel from "./ArchiveRelationshipPanel";
import {useEffect,useState,type ReactNode} from "react";
import type {Locale} from "@/lib/i18n";
import {QuestReputationPanel} from "./ForeverReputation";
import ForeverNpcDetails from "./ForeverNpcDetails";
import type {QuestDetail} from "@/lib/forever/catalogue-model";
type Result={source:string;quest:QuestDetail|null};
const copy={
 tr:{title:"Görev zinciri",previous:"Önceki görevler",next:"Sonraki görevler",loading:"Veritabanı okunuyor…",error:"Veritabanına erişilemiyor.",missing:"Doğrulanmış katalog kaydı yok.",empty:"Kayıtlı bağlantı yok.",retry:"Tekrar dene",legacy:"Arşivlenmiş editoryal rehber",catalogue:"Everpath'te aç"},
 en:{title:"Quest chain",previous:"Previous quests",next:"Next quests",loading:"Reading database…",error:"Database unavailable.",missing:"No verified catalogue entry.",empty:"No saved links.",retry:"Retry",legacy:"Archived editorial guide",catalogue:"Open in Everpath"},
 de:{title:"Questkette",previous:"Vorherige Quests",next:"Nächste Quests",loading:"Datenbank wird geladen…",error:"Datenbank nicht verfügbar.",missing:"Kein bestätigter Katalogeintrag.",empty:"Keine gespeicherten Verknüpfungen.",retry:"Erneut versuchen",legacy:"Archivierter redaktioneller Guide",catalogue:"In Everpath öffnen"}
};
const relations:Record<string,Record<Locale,string>>={
 "Complete first":{tr:"Önce tamamla",en:"Complete first",de:"Zuerst abschließen"},
 "One of these first":{tr:"Önce bunlardan biri",en:"One of these first",de:"Zuerst eine davon"},
 "Must be active":{tr:"Aktif olmalı",en:"Must be active",de:"Muss aktiv sein"},
 "Next quest":{tr:"Sonraki görev",en:"Next quest",de:"Nächste Quest"},
 "Offered after":{tr:"Sonrasında sunulur",en:"Offered after",de:"Danach verfügbar"},
 "Quest line":{tr:"Görev dizisi",en:"Quest line",de:"Questreihe"},
 "Chain link":{tr:"Zincir bağlantısı",en:"Chain link",de:"Kettenverknüpfung"}
};
export default function QuestChainPanel({id,locale,fallback,related}:{id:number;locale:Locale;fallback?:ReactNode;related?:ReactNode}){
 const t=copy[locale], [open,setOpen]=useState(false),[result,setResult]=useState<Result|null>(null),[error,setError]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{if(!open)return;const ac=new AbortController();setError(false);
  fetch("/api/forever/quests?id="+id,{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json() as Promise<Result>}).then(r=>{if(ac.signal.aborted)return;if(r.source!=="supabase-archive"||r.quest!==null&&r.quest.id!==id)throw Error();setResult(r)}).catch(()=>{if(!ac.signal.aborted)setError(true)});return()=>ac.abort()
 },[id,open,retry]);
 const url=(qid:number)=>"https://everpath.zindangunlukleri.com/#/quests/"+qid;
 return <details className="dd-quest-chain-fold" onToggle={e=>setOpen(e.currentTarget.open)}><summary>{t.title}</summary>{open&&<div>
  {error?<p role="alert">{t.error} <button type="button" onClick={()=>setRetry(x=>x+1)}>{t.retry}</button></p>:!result?<p role="status">{t.loading}</p>:!result.quest?<p>{t.missing}</p>:<>{!result.quest.detailAvailable&&<p>{{tr:"Görev katalogda kayıtlı; tam detayları henüz alınmadı.",en:"Quest is indexed; full details are pending.",de:"Quest ist katalogisiert; vollständige Details stehen noch aus."}[locale]}</p>}{(["starts","ends"] as const).map(dir=>result.quest!.starts&&result.quest![dir].length>0?<section key={dir}><h5>{dir==="starts"?{tr:"Görev veren",en:"Starts at",de:"Start bei"}[locale]:{tr:"Teslim",en:"Turn in",de:"Abgabe bei"}[locale]}</h5><ul>{result.quest![dir].map((n,i)=><li key={n.id+":"+i}>{n.type==="npc"&&n.id?<ForeverNpcDetails id={n.id} name={n.name} locale={locale}/>:n.name}{(n.instance||n.zone)?" · "+(n.instance||n.zone):""}{n.x!==null&&n.y!==null?" · "+n.x+", "+n.y:""}{n.source?" · "+n.source:""}</li>)}</ul></section>:null)}{(["previous","next"] as const).map(dir=><section key={dir}><h5>{t[dir]}</h5>{result.quest!.chain[dir].length?<ul>{result.quest!.chain[dir].map(q=><li key={q.id+"-"+q.relation}><a href={url(q.id)}>{q.name||"#"+q.id}</a> · {relations[q.relation]?.[locale]||q.relation} · #{q.id}{q.source?" · "+q.source:""}</li>)}</ul>:<p>{t.empty}</p>}</section>)}<QuestEligibilityPanel key={"eligibility:"+id} id={id} locale={locale}/><QuestGraphPanel key={"graph:"+id} id={id} locale={locale}/><ArchiveRelationshipPanel key={id} id={id} kind="quest" locale={locale}/><QuestReputationPanel id={id} locale={locale}/><p><a href={url(id)}>{t.catalogue}</a> · Data from ForeverDB.net</p></>}
  {related}
  {fallback&&(error||result?.quest===null)&&<details><summary>{t.legacy}</summary>{fallback}</details>}
 </div>}</details>
}
