"use client";
import {useEffect,useState,useRef} from "react";
import {ShieldCheck,SlidersHorizontal,X} from "lucide-react";
import Link from "next/link";
import type {Locale} from "@/lib/i18n";
import "./analytics-consent.css";
const ID="G-KTBX5CLFVR", KEY="dd-analytics-consent-v1";
type Choice="granted"|"denied";
type GAWindow=Window & {__ddAnalyticsAllowed?:boolean;dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;__ddGAConfigured?:boolean;__ddGALastPage?:string};
const copy={
tr:{title:"Gizlilik ve çerez tercihleri",body:"İçeriklerimize gösterilen ilgiyi anlamak için yalnızca izninizle Google Analytics kullanıyoruz. Reklam çerezleri kapalıdır. Tercihinizi dilediğiniz zaman değiştirebilirsiniz.",accept:"Kabul et",reject:"Reddet",manage:"Çerez tercihleri",close:"Kapat",policy:"Çerez politikası",customize:"Tercihleri düzenle",essential:"Zorunlu depolama",always:"Her zaman etkin",analytics:"Google Analytics",analyticsNote:"Ziyaret ve içerik etkileşimi ölçümü",save:"Tercihleri kaydet",preview:"Önizleme: analitik veri gönderilmez."},
en:{title:"Privacy and cookie preferences",body:"With your permission, we use Google Analytics to understand how our content is used. Advertising cookies are disabled. You can change your preference at any time.",accept:"Accept",reject:"Decline",manage:"Cookie preferences",close:"Close",policy:"Cookie policy",customize:"Manage preferences",essential:"Essential storage",always:"Always active",analytics:"Google Analytics",analyticsNote:"Visitor and content engagement measurement",save:"Save preferences",preview:"Preview: no analytics data is sent."},
de:{title:"Datenschutz und Cookie-Einstellungen",body:"Mit deiner Einwilligung nutzen wir Google Analytics, um die Nutzung unserer Inhalte zu verstehen. Werbe-Cookies sind deaktiviert. Du kannst deine Auswahl jederzeit ändern.",accept:"Akzeptieren",reject:"Ablehnen",manage:"Cookie-Einstellungen",close:"Schließen",policy:"Cookie-Richtlinie",customize:"Einstellungen ändern",essential:"Notwendige Speicherung",always:"Immer aktiv",analytics:"Google Analytics",analyticsNote:"Messung von Besuchen und Inhaltsinteraktionen",save:"Einstellungen speichern",preview:"Vorschau: Es werden keine Analysedaten gesendet."}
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
 const [choice,setChoice]=useState<Choice|null>(null),[ready,setReady]=useState(false),[open,setOpen]=useState(false),[details,setDetails]=useState(false),[draft,setDraft]=useState(false);
 const launcher=useRef<HTMLButtonElement>(null);
 const bar=useRef<HTMLElement>(null);
 const policy=(locale==="tr"?"":"/"+locale)+"/legal/cookies";
 useEffect(()=>{let saved:string|null=null;try{saved=localStorage.getItem(KEY)}catch{}if(saved==="granted"||saved==="denied"){setChoice(saved);applyConsent(saved,enabled)}else setOpen(true);setReady(true)},[enabled]);
 useEffect(()=>{const reopen=()=>{setDraft(choice==="granted");setDetails(false);setOpen(true)};window.addEventListener("dd-cookie-preferences",reopen);return()=>window.removeEventListener("dd-cookie-preferences",reopen)},[choice]);
 useEffect(()=>{if(!open||!bar.current)return;const el=bar.current;const update=()=>document.documentElement.style.setProperty("--dd-consent-offset",el.offsetHeight+"px");update();const observer=new ResizeObserver(update);observer.observe(el);return()=>{observer.disconnect();document.documentElement.style.removeProperty("--dd-consent-offset")}},[open,ready]);
 function close(){if(!choice)return;setOpen(false);setDetails(false);requestAnimationFrame(()=>launcher.current?.focus())}
 useEffect(()=>{if(!open||!choice)return;const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);setDetails(false);requestAnimationFrame(()=>launcher.current?.focus())}};window.addEventListener("keydown",escape);return()=>window.removeEventListener("keydown",escape)},[open,choice]);
 function choose(next:Choice){try{localStorage.setItem(KEY,next)}catch{}applyConsent(next,enabled);setChoice(next);setOpen(false);setDetails(false);requestAnimationFrame(()=>launcher.current?.focus());if(next==="denied"&&enabled&&(window as GAWindow).__ddGAConfigured)location.reload()}
 if(!ready)return null;
 return <>{!open&&<button ref={launcher} type="button" className="dd-consent-manage" title={t.manage} aria-label={t.manage} aria-expanded={open} onClick={()=>{setDraft(choice==="granted");setOpen(true)}}><ShieldCheck size={21} strokeWidth={1.7} aria-hidden="true"/></button>}{open&&<aside ref={bar} className="dd-consent-panel" aria-label={t.title}><div className="dd-consent-inner"><div className="dd-consent-copy"><h2><ShieldCheck size={19} strokeWidth={1.7} aria-hidden="true"/>{t.title}</h2><p>{t.body} <Link href={policy}>{t.policy}</Link>.</p>{!enabled&&<p className="dd-consent-note">{t.preview}</p>}</div><div className="dd-consent-actions"><button type="button" aria-expanded={details} aria-controls="dd-cookie-details" onClick={()=>{setDraft(choice==="granted");setDetails(v=>!v)}}><SlidersHorizontal size={15} aria-hidden="true"/>{t.customize}</button><button type="button" onClick={()=>choose("denied")}>{t.reject}</button><button type="button" onClick={()=>choose("granted")}>{t.accept}</button></div>{choice&&<button type="button" className="dd-consent-close" aria-label={t.close} onClick={close}><X size={19}/></button>}{details&&<div className="dd-consent-details" id="dd-cookie-details"><div><strong>{t.essential}</strong><span>{t.always}</span></div><label><span><strong>{t.analytics}</strong><small>{t.analyticsNote}</small></span><input type="checkbox" checked={draft} onChange={e=>setDraft(e.target.checked)}/></label><button type="button" onClick={()=>choose(draft?"granted":"denied")}>{t.save}</button></div>}</div></aside>}</>
}
