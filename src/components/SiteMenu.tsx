"use client";
import {useEffect,useRef,useState,type FocusEvent,type PointerEvent} from "react";
import {createPortal} from "react-dom";
import Link from "next/link";
import {ArrowRight,ChevronDown} from "lucide-react";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {menuPanels,type MenuPanel} from "@/lib/site-menu";
import styles from "./SiteMenu.module.css";

export const inSection=(pathname:string,root:string)=>pathname===root||pathname.startsWith(root+"/");
const aboutLinks=(locale:Locale)=>[
 {label:{tr:"Biz kimiz",en:"Who we are",de:"Wer wir sind"}[locale],href:localizedPath(locale,"about"),note:{tr:"Dungeon Diaries’in hikâyesi",en:"The story of Dungeon Diaries",de:"Die Geschichte von Dungeon Diaries"}[locale]},
 {label:messages[locale].contact,href:localizedPath(locale,"contact"),note:{tr:"Bize yaz",en:"Write to us",de:"Schreib uns"}[locale]}];

function Groups({panel,pathname,onNavigate}:{panel:MenuPanel;pathname:string;onNavigate:()=>void}){
 return <>{panel.groups.map(g=><div key={g.title} className={styles.group}><p>{g.title}</p><ul>{g.links.map(l=><li key={l.href}><Link prefetch={false} href={l.href} onClick={onNavigate} aria-current={pathname===l.href?"page":undefined}><span>{l.label}{l.badge?<em>{l.badge}</em>:<ArrowRight aria-hidden/>}</span>{l.note&&<small>{l.note}</small>}</Link></li>)}</ul></div>)}</>;
}

/** Header menus for wide screens. Closed panels stay in the HTML, so every hub is one plain link away for search engines. */
export function DesktopMenus({locale,pathname}:{locale:Locale;pathname:string}){
 const [open,setOpen]=useState<string|null>(null),root=useRef<HTMLDivElement>(null),timer=useRef<number|undefined>(undefined),pinned=useRef(false);
 const panels=menuPanels(locale),about=aboutLinks(locale),quick={tr:"Hızlı erişim",en:"Quick links",de:"Schnellzugriff"}[locale];
 const show=(id:string|null,pin=false)=>{window.clearTimeout(timer.current);pinned.current=pin;setOpen(id)};
 const close=()=>show(null);
 useEffect(()=>{setOpen(null)},[pathname]);
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 useEffect(()=>{
  if(!open)return;
  const key=(e:KeyboardEvent)=>{if(e.key!=="Escape")return;const button=root.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');if(root.current?.contains(document.activeElement))button?.focus();setOpen(null)};
  const outside=(e:Event)=>{if(!root.current?.contains(e.target as Node))setOpen(null)};
  document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);
  return ()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside)};
 },[open]);
 const later=(e:PointerEvent,id:string|null,wait:number)=>{if(e.pointerType!=="mouse")return;window.clearTimeout(timer.current);if(id===null&&pinned.current)return;timer.current=window.setTimeout(()=>show(id),wait)};
 const stay=(e:PointerEvent)=>{if(e.pointerType==="mouse")window.clearTimeout(timer.current)};
 const blur=(e:FocusEvent)=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget as Node))close()};
 const trigger=(id:string,label:string,active:boolean)=><button type="button" className={"dd-nav-link "+styles.trigger+(active?" active":"")} aria-expanded={open===id} aria-controls={"menu-"+id} onPointerEnter={e=>later(e,id,open?60:140)} onClick={()=>open===id&&pinned.current?close():show(id,true)}><span>{label}</span><ChevronDown aria-hidden/></button>;
 return <div ref={root} className={styles.menus} onPointerLeave={e=>later(e,null,260)} onBlur={blur}>
  {panels.map(p=><div key={p.id} className={styles.item}>{trigger(p.id,p.label,inSection(pathname,p.root))}
   <div id={"menu-"+p.id} hidden={open!==p.id} className={styles.panel} onPointerEnter={stay}><div className={styles.sheet}>
    <div className={styles.body}><div className={styles.lead}><p className={styles.kicker}>{p.label}</p><p className={styles.title}>{p.title}</p><p>{p.text}</p><Link prefetch={false} href={p.feature.href} onClick={close} className={styles.feature}><strong>{p.feature.title}</strong><span>{p.feature.text}</span><b>{p.feature.cta}<ArrowRight aria-hidden/></b></Link></div>
     <div className={styles.groups}><Groups panel={p} pathname={pathname} onNavigate={close}/></div></div>
    <div className={styles.quick}><span>{quick}</span>{p.quick.map(l=><Link prefetch={false} key={l.href} href={l.href} onClick={close}>{l.label}<ArrowRight aria-hidden/></Link>)}</div></div></div></div>)}
  <div className={styles.item+" "+styles.small}>{trigger("about",messages[locale].about,about.some(l=>inSection(pathname,l.href)))}
   <div id="menu-about" hidden={open!=="about"} className={styles.drop} onPointerEnter={stay}><ul>{about.map(l=><li key={l.href}><Link prefetch={false} href={l.href} onClick={close} aria-current={pathname===l.href?"page":undefined}><strong>{l.label}</strong><small>{l.note}</small></Link></li>)}</ul></div></div>
  {/* The bar's glass effect would trap a fixed layer inside it. React still counts this layer as inside the menu, so it closes the panel itself. */}
  {open&&open!=="about"&&createPortal(<div className={styles.shade} aria-hidden="true" onPointerEnter={e=>later(e,null,220)}/>,document.body)}
 </div>;
}

/** The same menus inside the phone menu: one tap opens a list in place. */
export function MobileMenus({locale,pathname,onNavigate}:{locale:Locale;pathname:string;onNavigate:()=>void}){
 const [open,setOpen]=useState<string|null>(null);
 return <>{menuPanels(locale).map(p=><div key={p.id} className={styles.mobile}><button type="button" className={"dd-nav-link "+styles.trigger+(inSection(pathname,p.root)?" active":"")} aria-expanded={open===p.id} aria-controls={"mobile-"+p.id} onClick={()=>setOpen(v=>v===p.id?null:p.id)}><span>{p.label}</span><ChevronDown aria-hidden/></button>
  <div id={"mobile-"+p.id} hidden={open!==p.id} className={styles.mobileList}><Link prefetch={false} href={p.root} onClick={onNavigate} className={styles.all}>{p.id==="games"?p.quick[0].label:{tr:"Tüm diyarlar",en:"All realms",de:"Alle Welten"}[locale]}<ArrowRight aria-hidden/></Link><Groups panel={p} pathname={pathname} onNavigate={onNavigate}/></div></div>)}
  {aboutLinks(locale).map(l=><Link key={l.href} href={l.href} onClick={onNavigate} className={"dd-nav-link "+(pathname===l.href?"active":"")}>{l.label}</Link>)}</>;
}
