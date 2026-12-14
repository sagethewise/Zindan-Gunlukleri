"use client";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import "./analytics-consent.css";
const ID="G-KTBX5CLFVR", KEY="dd-analytics-consent-v1";
type Choice="granted"|"denied";
type GAWindow=Window & {__ddAnalyticsAllowed?:boolean;dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;__ddGAConfigured?:boolean;__ddGALastPage?:string};
const copy={
tr:{title:"Gizlilik tercihleri",body:"İçeriklerimize gösterilen ilgiyi anlamak için yalnızca izninizle Google Analytics kullanıyoruz. Reklam çerezlerini etkinleştirmiyoruz.",accept:"Analitiğe izin ver",reject:"Reddet",manage:"Çerez tercihleri",close:"Kapat",preview:"Önizleme: analitik veri gönderilmez."},
en:{title:"Privacy preferences",body:"With your permission, we use Google Analytics to understand how our content is used. We do not enable advertising cookies.",accept:"Allow analytics",reject:"Decline",manage:"Cookie preferences",close:"Close",preview:"Preview: no analytics data is sent."},
de:{title:"Datenschutzeinstellungen",body:"Mit deiner Einwilligung nutzen wir Google Analytics, um die Nutzung unserer Inhalte zu verstehen. Werbe-Cookies werden nicht aktiviert.",accept:"Analyse erlauben",reject:"Ablehnen",manage:"Cookie-Einstellungen",close:"Schließen",preview:"Vorschau: Es werden keine Analysedaten gesendet."}
};
function applyConsent(choice:Choice,enabled:boolean){
 if(!enabled)return;
 const w=window as GAWindow;
 w.__ddAnalyticsAllowed=choice==="granted";
 if(choice==="denied"){
  w.gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  for(const cookie of document.cookie.split(";")){const name=cookie.split("=")[0].trim();if(/^_ga(?:_|$)/.test(name)){for(const domain of ["",location.hostname,".zindangunlukleri.com"]){document.cookie=name+"=; Max-Age=0; path=/"+(domain?"; domain="+domain:"")+"; SameSite=Lax";}}}
  return;
 }
 w.dataLayer=w.dataLayer||[];
 // Google gtag requires the Arguments object, not a rest-parameter Array.
 // eslint-disable-next-line prefer-rest-params
 if(!w.gtag)w.gtag=function(){w.dataLayer!.push(arguments)};
 if(!w.__ddGAConfigured){
  w.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  w.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  w.gtag("js",new Date());
  w.gtag("config",ID,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,...(new URLSearchParams(location.search).get("dd_ga_debug")==="1"?{debug_mode:true}:{})});
  const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+ID;script.id="dd-ga4";script.onerror=()=>{w.__ddGAConfigured=false;script.remove();console.warn("[DD Analytics] Google tag failed to load; check browser tracking protection or network.");};document.head.appendChild(script);
  w.__ddGAConfigured=true;
 }else w.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 window.dispatchEvent(new Event("dd-analytics-ready"));
}
export default function AnalyticsConsent({locale,enabled}:{locale:Locale;enabled:boolean}){
 const t=copy[locale];
 const [choice,setChoice]=useState<Choice|null>(null),[ready,setReady]=useState(false),[open,setOpen]=useState(false);
 useEffect(()=>{let saved:string|null=null;try{saved=localStorage.getItem(KEY)}catch{}if(saved==="granted"||saved==="denied"){setChoice(saved);applyConsent(saved,enabled)}else setOpen(true);setReady(true)},[enabled]);
 // GA4 Enhanced Measurement handles browser history page views; avoid duplicate manual events.
 function choose(next:Choice){try{localStorage.setItem(KEY,next)}catch{}applyConsent(next,enabled);setChoice(next);setOpen(false);if(next==="denied"&&enabled&&(window as GAWindow).__ddGAConfigured)location.reload()}
 if(!ready)return null;
 return <><button type="button" className="dd-consent-manage" onClick={()=>setOpen(true)}>{t.manage}</button>{open&&<aside className="dd-consent-panel" aria-label={t.title}><div className="dd-consent-heading"><h2>{t.title}</h2>{choice&&<button type="button" aria-label={t.close} onClick={()=>setOpen(false)}>×</button>}</div><p>{t.body}</p>{!enabled&&<p className="dd-consent-note">{t.preview}</p>}<div className="dd-consent-actions"><button type="button" onClick={()=>choose("denied")}>{t.reject}</button><button type="button" onClick={()=>choose("granted")}>{t.accept}</button></div></aside>}</>
}
