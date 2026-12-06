"use client";
import {useEffect,useState} from "react";
import {Hammer,Compass,Shield,LockKeyhole,Minus,Plus,RotateCcw,Undo2,Link2,ChevronDown,ChevronRight} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import {LEGACY_CAP,TREES,PERKS,rank,spent,treeSpent,gateSpent,prerequisite,changeRank,effectText,encodePlan,decodePlan,type Allocation} from "@/lib/legacy-calculator";
const copy={
 tr:{title:"Legacy Calculator",intro:"Karakterin için puanları üç ağaçta dağıt. + ve − ile rank değiştir; gerekli koşullar otomatik kontrol edilir.",budget:"Kullanılabilir puan",used:"Harcanan",left:"Kalan",reset:"Sıfırla",undo:"Geri al",share:"Build linkini kopyala",copied:"Link kopyalandı",copyFail:"Linki aşağıdan kopyala",invalid:"Geçersiz build bağlantısı; boş plan açıldı.",tier:"Ağaç eşiği",need:"Gerekli alt kademe puanı",req:"Ön koşul",current:"Mevcut etki",next:"Sonraki rank",max:"Maksimum rank",locked:"Kilitli",remove:"Bağımlı perk'leri önce geri al.",add:"Puan ekle",refund:"Puan çıkar",full:"Puan kalmadı",source:"Veri: 21 perk, 16 puan sınırı; 6 Aralık 2026 kaynak kontrolü. 5/10 puan eşiğinde alt kademeler sayılır ve bağlı perk maksimum rank ister. İstemci güncellemeleriyle değişebilir; oyun içi tooltip son referanstır.",trees:["Professions","Adventure","Resourcefulness"],desc:["Üretim ve gathering","Leveling ve yolculuk","Reputation ve günlük kullanım"]},
 en:{title:"Legacy Calculator",intro:"Allocate points across three trees. Use + and − to change ranks; prerequisites are checked automatically.",budget:"Available points",used:"Spent",left:"Remaining",reset:"Reset",undo:"Undo",share:"Copy build link",copied:"Link copied",copyFail:"Copy the link below",invalid:"Invalid build link; opened an empty plan.",tier:"Tree gate",need:"Required lower-tier points",req:"Prerequisite",current:"Current effect",next:"Next rank",max:"Max rank",locked:"Locked",remove:"Refund dependent perks first.",add:"Add point",refund:"Refund point",full:"No points left",source:"Data: 21 perks, 16-point cap; sources reviewed December 6, 2026. Gates count lower tiers and linked perks must be maxed. Client changes may alter rules; check in-game tooltips.",trees:["Professions","Adventure","Resourcefulness"],desc:["Crafting and gathering","Leveling and travel","Reputation and utility"]},
 de:{title:"Legacy-Rechner",intro:"Punkte auf drei Bäume verteilen. Mit + und − Ränge ändern; Voraussetzungen werden automatisch geprüft.",budget:"Verfügbare Punkte",used:"Verteilt",left:"Übrig",reset:"Zurücksetzen",undo:"Rückgängig",share:"Build-Link kopieren",copied:"Link kopiert",copyFail:"Link unten kopieren",invalid:"Ungültiger Build-Link; leerer Plan geöffnet.",tier:"Baumschwelle",need:"Benötigte Punkte in niedrigeren Stufen",req:"Voraussetzung",current:"Aktueller Effekt",next:"Nächster Rang",max:"Maximalrang",locked:"Gesperrt",remove:"Zuerst abhängige Boni entfernen.",add:"Punkt hinzufügen",refund:"Punkt entfernen",full:"Keine Punkte übrig",source:"Daten: 21 Boni, 16-Punkte-Limit; Quellenprüfung 6. Dezember 2026. Schwellen zählen niedrigere Stufen, verknüpfte Boni müssen voll ausgebaut sein. Änderungen möglich; Tooltips im Spiel prüfen.",trees:["Berufe","Abenteuer","Ressourcen"],desc:["Handwerk und Sammeln","Stufenaufstieg und Reisen","Ruf und Alltag"]}
} as const;
const compactCopy={
 tr:{open:"Hesaplayıcıyı aç",close:"Hesaplayıcıyı kapat",summary:"3 ağaç · 21 perk · 16 puan",choose:"Legacy ağacını seç",tier0:"Başlangıç",tier5:"5 puan gerekli",tier10:"10 puan gerekli",unlocked:"Açık",locked:"Kilitli",details:"Perk detayları",hint:"Puan eklemek için +, geri almak için −. Perk adına tıklayarak etkilerini ve koşullarını gör.",sources:"Kurallar ve kaynaklar",treePoints:"Ağaç puanı",need:"Alt kademelerde gereken puan"},
 en:{open:"Open calculator",close:"Close calculator",summary:"3 trees · 21 perks · 16 points",choose:"Choose a Legacy tree",tier0:"Starting perks",tier5:"Requires 5 points",tier10:"Requires 10 points",unlocked:"Unlocked",locked:"Locked",details:"Perk details",hint:"Use + to spend and − to refund. Select a perk name to see its effects and requirements.",sources:"Rules and sources",treePoints:"Tree points",need:"Required lower-tier points"},
 de:{open:"Rechner öffnen",close:"Rechner schließen",summary:"3 Bäume · 21 Boni · 16 Punkte",choose:"Legacy-Baum wählen",tier0:"Startboni",tier5:"5 Punkte benötigt",tier10:"10 Punkte benötigt",unlocked:"Freigeschaltet",locked:"Gesperrt",details:"Bonusdetails",hint:"+ verteilt einen Punkt, − entfernt ihn. Auf einen Bonusnamen klicken, um Effekte und Voraussetzungen zu sehen.",sources:"Regeln und Quellen",treePoints:"Baumpunkte",need:"Benötigte Punkte in niedrigeren Stufen"}
} as const;
type Plan={allocation:Allocation;budget:number};
const icons=[Hammer,Compass,Shield];
export default function LegacyCalculator({locale}:{locale:Locale}){
 const t=copy[locale],ui=compactCopy[locale],lang=locale==="tr"?0:locale==="en"?1:2;
 const [plan,setPlan]=useState<Plan>({allocation:{},budget:LEGACY_CAP}),[history,setHistory]=useState<Plan[]>([]),[message,setMessage]=useState(""),[shareUrl,setShareUrl]=useState("");
 const [open,setOpen]=useState(false),[activeTree,setActiveTree]=useState(0),[selected,setSelected]=useState<string|null>(null);
 useEffect(()=>{
  const code=new URLSearchParams(window.location.search).get("legacy");
  if(code){const parsed=decodePlan(code);if(parsed){setPlan(parsed);const first=TREES.findIndex(tree=>treeSpent(parsed.allocation,tree)>0);if(first>=0)setActiveTree(first)}else setMessage(copy[locale].invalid);setOpen(true)}
  const onHash=()=>{if(window.location.hash==="#legacy-calculator")setOpen(true)};
  const onLink=(event:MouseEvent)=>{if(event.target instanceof Element&&event.target.closest('a[href="#legacy-calculator"]'))setOpen(true)};
  onHash();window.addEventListener("hashchange",onHash);document.addEventListener("click",onLink);
  return()=>{window.removeEventListener("hashchange",onHash);document.removeEventListener("click",onLink)}
 },[locale]);
 const a=plan.allocation,total=spent(a),left=plan.budget-total,tree=TREES[activeTree];
 function apply(next:Plan){setHistory(h=>[...h,plan]);setPlan(next);setMessage("");setShareUrl("")}
 function step(id:string,delta:1|-1){const next=changeRank(a,id,delta,plan.budget);if(next){apply({...plan,allocation:next})}}
 function undo(){if(!history.length)return;setPlan(history[history.length-1]);setHistory(h=>h.slice(0,-1));setMessage("");setShareUrl("")}
 async function share(){const url=new URL(window.location.href);url.searchParams.set("legacy",encodePlan(a,plan.budget));url.hash="legacy-calculator";setShareUrl(url.toString());try{await navigator.clipboard.writeText(url.toString());setMessage(t.copied)}catch{setMessage(t.copyFail)}}
 return <section id="legacy-calculator" className={"dd-legacy-calculator"+(open?" is-open":"")} aria-label={t.title}>
 <button type="button" className="dd-legacy-launch" aria-expanded={open} aria-controls="legacy-planner-body" onClick={()=>setOpen(v=>!v)}>
 <span className="dd-legacy-launch-icon"><Compass size={23} aria-hidden="true"/></span><span className="dd-legacy-launch-copy"><strong>{t.title}</strong><small>{ui.summary}{total>0?" · "+total+"/"+plan.budget:""}</small></span><span className="dd-legacy-launch-action">{open?ui.close:ui.open}{open?<ChevronDown size={18} aria-hidden="true"/>:<ChevronRight size={18} aria-hidden="true"/>}</span>
 </button>
 {open&&<div id="legacy-planner-body" className="dd-legacy-body">
 <div className="dd-legacy-toolbar"><label>{t.budget}<select value={plan.budget} onChange={e=>apply({...plan,budget:Number(e.target.value)})}>{Array.from({length:17},(_,n)=>n).map(n=><option key={n} value={n} disabled={n<total}>{n}</option>)}</select></label><div className="dd-legacy-counter" aria-live="polite"><span>{t.used} <strong>{total}/{plan.budget}</strong></span><span>{t.left} <strong>{left}</strong></span></div><div className="dd-legacy-actions"><button type="button" onClick={undo} disabled={!history.length}><Undo2 size={14}/>{t.undo}</button><button type="button" onClick={()=>apply({...plan,allocation:{}})} disabled={!total}><RotateCcw size={14}/>{t.reset}</button><button type="button" onClick={share}><Link2 size={14}/>{t.share}</button></div></div>
 <progress max={plan.budget||1} value={total} aria-label={t.used}/><p aria-live="polite" className="dd-legacy-feedback">{message}</p>{shareUrl&&<input className="dd-legacy-share" aria-label={t.share} readOnly value={shareUrl} onFocus={e=>e.target.select()}/>}
 <div className="dd-legacy-tree-tabs" role="group" aria-label={ui.choose}>{TREES.map((name,i)=>{const Icon=icons[i];return <button type="button" key={name} className={name} aria-pressed={activeTree===i} onClick={()=>{setActiveTree(i);setSelected(null)}}><Icon size={16} aria-hidden="true"/><span>{t.trees[i]}</span><strong>{treeSpent(a,name)}</strong></button>})}</div>
 <p className="dd-legacy-hint">{ui.hint}</p>
 <div className={"dd-legacy-tree "+tree}>
 {[0,5,10].map(gate=>{const tierPerks=PERKS.filter(p=>p.tree===tree&&p.gate===gate),lower=PERKS.filter(p=>p.tree===tree&&p.gate<gate).reduce((sum,p)=>sum+rank(a,p.id),0),tierLocked=lower<gate;return <div key={gate} className="dd-legacy-tier"><div className="dd-legacy-tier-label"><span>{gate===0?ui.tier0:gate===5?ui.tier5:ui.tier10}</span>{gate>0&&<small>{tierLocked?<LockKeyhole size={12} aria-hidden="true"/>:null}{Math.min(lower,gate)}/{gate} · {tierLocked?ui.locked:ui.unlocked}</small>}</div>
 {tierPerks.map(p=>{
 const r=rank(a,p.id),req=prerequisite(p),add=changeRank(a,p.id,1,plan.budget)!==null,remove=changeRank(a,p.id,-1,plan.budget)!==null;
 const locked=gateSpent(a,p)<p.gate||Boolean(req&&rank(a,req.id)<req.max),expanded=selected===p.id;
 return <article key={p.id} className={"dd-legacy-perk"+(r===p.max?" maxed":r?" selected":locked?" locked":"")}><div className="dd-legacy-perk-row">
 <button type="button" className="dd-legacy-perk-name" aria-expanded={expanded} aria-controls={"legacy-detail-"+p.id} onClick={()=>setSelected(expanded?null:p.id)}>{locked?<LockKeyhole size={14} aria-hidden="true"/>:<ChevronRight size={14} className={expanded?"is-expanded":""} aria-hidden="true"/>}<span><strong>{p.name}</strong>{locked&&req&&rank(a,req.id)<req.max&&<small>{req.name} {rank(a,req.id)}/{req.max}</small>}</span></button>
 <div className="dd-legacy-rank-controls"><button type="button" aria-label={t.refund+" "+p.name} title={r&&!remove?t.remove:t.refund} disabled={!remove} onClick={()=>step(p.id,-1)}><Minus size={15}/></button><strong className="dd-legacy-rank">{r}/{p.max}</strong><button type="button" aria-label={t.add+" "+p.name} title={locked?t.locked:left===0?t.full:r===p.max?t.max:t.add} disabled={!add} onClick={()=>step(p.id,1)}><Plus size={15}/></button></div></div>
 {expanded&&<div id={"legacy-detail-"+p.id} className="dd-legacy-perk-detail"><p>{r?t.current:t.next}: {effectText(p,r||1,lang)}</p>{r>0&&r<p.max&&<p className="dd-legacy-next">{t.next}: {effectText(p,r+1,lang)}</p>}{(p.gate>0||req)&&<small className="dd-legacy-requirement">{p.gate>0&&<span>{ui.need}: {gateSpent(a,p)}/{p.gate}</span>}{req&&<span>{t.req}: {req.name} {rank(a,req.id)}/{req.max}</span>}</small>}{r>0&&!remove&&<small>{t.remove}</small>}</div>}
 </article>
 })}</div>})}
 </div>
 <details className="dd-legacy-sources"><summary>{ui.sources}</summary><p>{t.source}</p><div><a href="https://wowforevercompass.com/legacy/" target="_blank" rel="noreferrer">Forever Atlas · 1.60.1.71037</a> · <a href="https://www.foreverdb.app/en/forever/talent-calculator/legacy" target="_blank" rel="noreferrer">ForeverDB</a> · <a href="https://foreverwow.com/legacy/" target="_blank" rel="noreferrer">ForeverWoW</a></div></details>
 </div>}
 </section>
}
