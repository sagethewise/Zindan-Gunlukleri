"use client";
import InstanceAccessPanel from "./InstanceAccessPanel";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import {isWing,type InstanceBundle,type InstanceSummary,type InstanceKind} from "@/lib/forever/instance-model";
import ForeverItemDetails from "./ForeverItemDetails";
import type {QuestRow} from "@/lib/forever/catalogue-model";
import QuestChainPanel from "./QuestChainPanel";
const labels={
 tr:{loading:"Veritabanı okunuyor…",unavailable:"Veritabanı kaydı kullanılamıyor; aşağıdaki editoryal rehber geçerlidir.",missing:"Eşleşen instance kaydı henüz yok.",title:"Supabase instance kaydı",editorial:"Yayımlanmış editoryal rehber",legacy:"Önceki editoryal rehber",players:"Oyuncu",level:"Kayıtlı seviye aralığı",zone:"Giriş konumu",bosses:"Kayıtlı bosslar",loot:"Kayıtlı ganimetler",search:"Eşya veya boss ara",more:"Daha fazla göster",noLoot:"Kayıtlı loot yok.",unknown:"Kaynak belirtilmemiş",trash:"Boss ataması yok",quests:"Görev referansları",prep:"Hazırlık",partial:"Kayıtlı liste, tam drop havuzu garantisi değildir.",noResult:"Aramanla eşleşen kayıt yok."},
 en:{loading:"Reading database…",unavailable:"Database record unavailable; the editorial guide below remains available.",missing:"No matching instance record yet.",title:"Supabase instance record",editorial:"Published editorial guide",legacy:"Previous editorial guide",players:"Players",level:"Recorded level range",zone:"Entrance location",bosses:"Recorded bosses",loot:"Recorded loot",search:"Search item or boss",more:"Show more",noLoot:"No saved loot.",unknown:"Source unspecified",trash:"No boss assignment",quests:"Quest references",prep:"Preparation",partial:"Saved records, not a guarantee of the complete loot pool.",noResult:"No matching records."},
 de:{loading:"Datenbank wird geladen…",unavailable:"Datenbankeintrag nicht verfügbar; der redaktionelle Guide bleibt verfügbar.",missing:"Noch kein passender Instanzeintrag.",title:"Supabase-Instanzeintrag",editorial:"Veröffentlichter redaktioneller Guide",legacy:"Bisheriger redaktioneller Guide",players:"Spieler",level:"Gespeicherter Stufenbereich",zone:"Eingangsposition",bosses:"Gespeicherte Bosse",loot:"Gespeicherte Beute",search:"Gegenstand oder Boss suchen",more:"Mehr anzeigen",noLoot:"Keine gespeicherte Beute.",unknown:"Quelle nicht angegeben",trash:"Keine Bosszuordnung",quests:"Questreferenzen",prep:"Vorbereitung",partial:"Gespeicherte Daten, keine Garantie für den vollständigen Beutepool.",noResult:"Keine passenden Einträge."}
};
export function useInstanceCatalogue(){
 const [rows,setRows]=useState<InstanceSummary[]>([]);
 useEffect(()=>{const ac=new AbortController();fetch("/api/forever/instances",{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.source==="supabase-archive"&&Array.isArray(r.rows))setRows(r.rows)}).catch(()=>{});return()=>ac.abort()},[]);
 return rows;
}
export default function ForeverInstanceData({slug,name,kind,section,locale}:{slug:string;name:string;kind:InstanceKind;section:number;locale:Locale}){
 const t=labels[locale],lang=locale==="tr"?0:locale==="en"?1:2;
 const [mapped,setMapped]=useState<QuestRow[]>([]);
 useEffect(()=>{if(section!==3)return;const ac=new AbortController();setMapped([]);fetch("/api/forever/quests?"+new URLSearchParams({slug}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.slug===slug&&Array.isArray(r.rows))setMapped(r.rows)}).catch(()=>{});return()=>ac.abort()},[slug,section]);
 const [result,setResult]=useState<InstanceBundle|null>(null),[failed,setFailed]=useState(false),[filter,setFilter]=useState(""),[limit,setLimit]=useState(40);
 useEffect(()=>{const ac=new AbortController();setResult(null);setFailed(false);fetch("/api/forever/instances?"+new URLSearchParams({slug,kind}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted)setResult(r)}).catch(()=>{if(!ac.signal.aborted)setFailed(true)});return()=>ac.abort()},[slug,name,kind]);

 if(failed)return <>{(section===0||section===3||kind==="raid"&&section===6)&&<InstanceAccessPanel key={slug} slug={slug} kind={kind} locale={locale}/>}<p role="status" className="dd-dalaran-note">{t.unavailable}</p></>;
 if(!result)return <p role="status" className="dd-dalaran-note">{t.loading}</p>;
 const {instance:i,guide:g}=result;
 const sources:Record<string,Record<Locale,string>>={seen:{tr:"Forever gözlemi",en:"Forever observation",de:"Forever-Beobachtung"},classic:{tr:"Classic referansı",en:"Classic reference",de:"Classic-Referenz"},client:{tr:"İstemci referansı",en:"Client reference",de:"Client-Referenz"}};
 const rows=(i?.loot??[]).filter(q=>(q.name+" "+(q.boss??"")+" "+(q.slot??"")).toLowerCase().includes(filter.trim().toLowerCase()));
 return <div className="dd-forever-db" style={{marginBottom:16}}>
 {(section===0||section===3||kind==="raid"&&section===6)&&<InstanceAccessPanel key={slug} slug={slug} kind={kind} locale={locale}/>}
 {i?<section className="dd-dalaran" aria-label={t.title}><h4>{t.title}{isWing(slug)?" · "+{tr:"Kanat bazlı eşleşmeler",en:"Wing-specific matches",de:"Flügelspezifische Treffer"}[locale]:""}</h4>
 {section===0&&<div className="dd-dalaran-stats">{[[t.players,i.players],[t.level,i.levelRange?.join("–")],[t.bosses,i.bosses.length]].filter(([,v])=>v!==null&&v!==undefined).map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>}
 {isWing(slug)&&<p className="dd-dalaran-note">{{tr:"Yalnızca kanatla kesin eşleşen boss ve ganimetler. Ortak veya atanamayan kayıtlar burada gösterilmez.",en:"Only exact wing boss and loot matches. Shared or unassigned records are not displayed here.",de:"Nur exakt zugeordnete Flügel-Bosse und Beute. Gemeinsame oder nicht zugeordnete Einträge werden hier nicht angezeigt."}[locale]}</p>}{section===1&&<ul>{i.bosses.map((b,n)=><li key={b+n}>{b}</li>)}</ul>}
 {section===2&&<><h5>{t.loot} · {i.loot.length}</h5><p>{t.partial}</p><label>{t.search}<input value={filter} maxLength={100} onChange={e=>{setFilter(e.target.value);setLimit(40)}}/></label>{!i.loot.length?<p>{t.noLoot}</p>:!rows.length?<p>{t.noResult}</p>:<div className="dd-dalaran-items">{rows.slice(0,limit).map((q,n)=><article key={q.id+":"+q.boss+":"+n}><ForeverItemDetails id={q.id} name={q.name} locale={locale}/><small>{q.boss||(q.scope==="trash"?{tr:"Trash loot",en:"Trash loot",de:"Trash-Beute"}[locale]:q.scope==="notable"?{tr:"Öne çıkan loot (boss ataması yok)",en:"Notable loot (no boss assignment)",de:"Besondere Beute (keine Bosszuordnung)"}[locale]:t.trash)}{q.slot?" · "+q.slot:""} · {sources[q.source]?.[locale]??q.source}{q.timesSeen!==null?" · "+q.timesSeen+" "+{tr:"gözlem",en:"observations",de:"Beobachtungen"}[locale]:""}</small></article>)}</div>}{rows.length>limit&&<button type="button" onClick={()=>setLimit(n=>n+40)}>{t.more}</button>}</>}
 {section===3&&<><h5>{t.zone}</h5>{i.entrances.map((e,n)=><p key={e.zone+n}>{e.zone}{e.x!==null&&e.y!==null?" · "+e.x+", "+e.y:""}</p>)}</>}
 <small>Data from ForeverDB.net · {i.build||"Supabase"} · {i.savedAt.slice(0,10)}</small></section>:<p className="dd-dalaran-note">{result.instanceStatus==="unavailable"?t.unavailable:t.missing}</p>}
 {section===3&&mapped.length>0&&<section className="dd-dalaran"><h4>{t.quests} · {mapped.length}</h4>{mapped.map(q=><article key={q.id}><strong>{q.name} · #{q.id}</strong><small> · {q.side} {q.requiredLevel!==null?" · Min. "+q.requiredLevel:""}</small><QuestChainPanel id={q.id} locale={locale}/></article>)}</section>}
 {g&&<section className="dd-dalaran" aria-label={t.editorial}>
 {section===0&&g.note&&<><h4>{t.editorial}</h4><p>{g.note[lang]}</p></>}
 {section===1&&g.bosses.some(b=>b.tip)&&<><h4>{t.editorial}</h4>{g.bosses.filter(b=>b.tip).map((b,n)=><details key={b.name+n}><summary>{b.name}</summary><p>{b.tip?.[lang]}</p>{b.evidence&&<small>{b.evidence}</small>}</details>)}</>}
 {section===3&&g.quests.length>0&&<><h4>{t.quests}</h4>{g.quests.filter(q=>!mapped.some(m=>m.id===q.id)).map((q,n)=><article key={q.name+n}><strong>{q.name}</strong>{q.faction&&<small> · {q.faction}</small>}{q.goal&&<p>{q.goal[lang]}</p>}{q.id!==null&&q.id>0&&<QuestChainPanel key={q.id} id={q.id} locale={locale}/>}</article>)}</>}
 {section===4&&g.prep.length>0&&<><h4>{t.prep}</h4><ul>{g.prep.map((p,n)=><li key={n}>{p[lang]}</li>)}</ul></>}
 </section>}
 </div>
}
