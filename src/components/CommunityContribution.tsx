"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {HeartHandshake,ChevronLeft,ChevronRight,X,Send} from "lucide-react";
import type {Locale} from "@/lib/i18n";
const copy={
tr:{label:"Katkıda bulun",title:"Oyunculardan, oyuncular için.",body:"Dungeon Diaries bağımsız bir fan projesi. Keşfettiğin boss mekaniklerini, loot bilgilerini, rehber düzeltmelerini ve oyun deneyimlerini paylaşarak gelişmemize yardımcı ol.",send:"Bilgini bizimle paylaş",close:"Kapat",note:"E-posta uygulaman açılır. Kişisel veya hesap bilgilerini paylaşma.",subject:"Dungeon Diaries · Topluluk katkısı",template:"Oyun / Raid / Boss:\nBulgu veya düzeltme:\nRealm / tarih (varsa):\nEk açıklama:"},
en:{label:"Contribute",title:"By players, for players.",body:"Dungeon Diaries is an independent fan project. Help us improve by sharing boss mechanics, loot discoveries, guide corrections and your gaming experiences.",send:"Share your findings",close:"Close",note:"Opens your email app. Do not share personal or account details.",subject:"Dungeon Diaries · Community contribution",template:"Game / Raid / Boss:\nFinding or correction:\nRealm / date (if applicable):\nAdditional notes:"},
de:{label:"Mitwirken",title:"Von Spielern, für Spieler.",body:"Dungeon Diaries ist ein unabhängiges Fanprojekt. Hilf uns mit Bossmechaniken, Beutefunden, Guide-Korrekturen und deinen Spielerfahrungen.",send:"Entdeckungen teilen",close:"Schließen",note:"Öffnet dein E-Mail-Programm. Teile keine persönlichen Daten oder Kontodaten.",subject:"Dungeon Diaries · Community-Beitrag",template:"Spiel / Raid / Boss:\nFund oder Korrektur:\nRealm / Datum (falls zutreffend):\nWeitere Hinweise:"}
};
const KEY="dd-community-dismissed-v1";
export default function CommunityContribution({locale}:{locale:Locale}){
 const [open,setOpen]=useState(false),[ready,setReady]=useState(false);const pathname=usePathname(),t=copy[locale];
 useEffect(()=>{let dismissed=false;try{dismissed=localStorage.getItem(KEY)==="1"}catch{}setOpen(!dismissed);setReady(true)},[]);
 function close(){setOpen(false);try{localStorage.setItem(KEY,"1")}catch{}}
 useEffect(()=>{
   if(!open)return;
   const timer=window.setTimeout(()=>setOpen(false),5000);
   return ()=>window.clearTimeout(timer);
 },[open]);
 useEffect(()=>{if(!open)return;const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);try{localStorage.setItem(KEY,"1")}catch{}}};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[open]);
 if(!ready)return null;
 const href="mailto:info.dungeondiaries@zindangunlukleri.com?subject="+encodeURIComponent(t.subject)+"&body="+encodeURIComponent("Page: "+pathname+"\n\n"+t.template);
 return <aside className={"community-drawer"+(open?" is-open":"")} aria-label={t.label}>
 <button type="button" className="community-tab" aria-expanded={open} aria-controls="community-panel" onClick={()=>open?close():setOpen(true)}><HeartHandshake size={18} aria-hidden="true"/><span>{t.label}</span>{open?<ChevronRight size={15}/>:<ChevronLeft size={15}/>}</button>
 <section id="community-panel" hidden={!open} className="community-panel"><div className="community-head"><HeartHandshake size={24} aria-hidden="true"/><small>COMMUNITY · DUNGEON DIARIES</small><button type="button" aria-label={t.close} onClick={close}><X size={19}/></button></div><h2>{t.title}</h2><p>{t.body}</p><a href={href}><Send size={16} aria-hidden="true"/>{t.send}</a><small>{t.note}</small></section>
 <style jsx>{`
 .community-drawer{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:45;display:flex;align-items:center;max-width:calc(100vw - 12px);font-size:14px}.community-tab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-width:42px;padding:12px 9px;border:1px solid #659c7b;border-right:0;border-radius:10px 0 0 10px;background:#203c30;color:#d8f4df;box-shadow:-3px 4px 18px #0004;cursor:pointer}.community-tab span{writing-mode:vertical-rl;transform:rotate(180deg);font-weight:650;white-space:nowrap}.community-panel{width:320px;max-width:calc(100vw - 62px);padding:19px;background:#162720;color:#e1f0e6;border:1px solid #4f956b;border-right:0;border-radius:12px 0 0 12px;box-shadow:-8px 12px 36px #0006;box-sizing:border-box;max-height:75dvh;overflow:auto;animation:appear .2s ease-out}.community-panel[hidden]{display:none}.community-head{display:flex;align-items:center;gap:8px;color:#9ad7ad}.community-head small{flex:1;font-size:10px;letter-spacing:.06em}.community-head button{display:grid;place-items:center;min-width:36px;min-height:36px;border-radius:6px;cursor:pointer}.community-panel h2{font-size:21px;line-height:1.25;font-weight:700;margin:12px 0 8px}.community-panel p{line-height:1.6;color:#c5d9ce;margin:0 0 16px}.community-panel a{display:flex;gap:8px;align-items:center;justify-content:center;min-height:44px;padding:10px;border:1px solid #66b683;border-radius:8px;background:#284a36;color:#e0f9e6;text-decoration:none;font-weight:650}.community-panel>small{display:block;color:#afc6b7;font-size:11px;margin-top:10px}.community-drawer :global(button:focus-visible),.community-drawer :global(a:focus-visible){outline:2px solid #a8ffc0;outline-offset:2px}@keyframes appear{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}@media(max-width:600px){.community-drawer{top:auto;bottom:calc(72px + env(safe-area-inset-bottom,0px));transform:none;align-items:flex-end}.community-panel{padding:14px;max-height:60dvh}.community-tab{min-width:36px;padding:9px 7px}.community-panel h2{font-size:18px}}@media(prefers-reduced-motion:reduce){.community-panel{animation:none}}
 `}</style></aside>
}
