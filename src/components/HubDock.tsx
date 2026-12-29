"use client";
import {useState,useEffect,useLayoutEffect,useRef} from "react";
import Link from "next/link";
import {LayoutDashboard,Newspaper,BookOpen,Castle,Swords,ScrollText,BarChart3,PanelLeftOpen,PanelLeftClose,GripVertical,ArrowLeftRight} from "lucide-react";
import {useSharedTop} from "./HubNav";
import type {Locale} from "@/lib/i18n";
const icons=[LayoutDashboard,Newspaper,BookOpen,Castle,Swords,ScrollText,BarChart3];
// Before paint, so the remembered state does not flicker while moving between pages.
const useBeforePaint=typeof window==="undefined"?useEffect:useLayoutEffect;
export default function HubDock({tabs,active,locale}:{tabs:string[][];active:number;locale:Locale}){
const [expanded,setExpanded]=useState(true);
const [side,setSide]=useState<"left"|"right">("left");
const start=useRef<HTMLDivElement>(null);
useSharedTop(start);
const drag=useRef<number|null>(null);
useBeforePaint(()=>{try{if(localStorage.getItem("dd-hub-dock-side")==="right")setSide("right");if(localStorage.getItem("dd-hub-dock-open")==="0")setExpanded(false)}catch{}},[]);
function toggle(){const next=!expanded;setExpanded(next);try{localStorage.setItem("dd-hub-dock-open",next?"1":"0")}catch{}}
function move(next:"left"|"right"){setSide(next);try{localStorage.setItem("dd-hub-dock-side",next)}catch{}}
const moveLabel={tr:"Dock'u diğer kenara taşı veya sürükle",en:"Move dock to the other edge or drag",de:"Dock zur anderen Seite verschieben oder ziehen"}[locale];
const expandLabel=expanded?{tr:"Menüyü daralt",en:"Collapse menu",de:"Menü einklappen"}[locale]:{tr:"Menüyü genişlet",en:"Expand menu",de:"Menü erweitern"}[locale];
const label={tr:"Hub navigasyonu",en:"Hub navigation",de:"Hub-Navigation"}[locale];
return <><div ref={start} aria-hidden="true"/><nav className={"hp-dock"+(expanded?" is-expanded":"")+" dock-"+side} aria-label={label}><button type="button" className="hp-dock-toggle" aria-label={expandLabel} title={expandLabel} aria-expanded={expanded} onClick={toggle}>{expanded?<PanelLeftClose size={20}/>:<PanelLeftOpen size={20}/>}</button><button type="button" className="hp-dock-move" title={moveLabel} aria-label={moveLabel} onPointerDown={e=>{drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerCancel={()=>{drag.current=null}} onPointerUp={e=>{if(drag.current!==null&&Math.abs(e.clientX-drag.current)>12){move(e.clientX<window.innerWidth/2?"left":"right");drag.current=-1}else drag.current=null}} onClick={()=>{if(drag.current===-1){drag.current=null;return}move(side==="left"?"right":"left")}}><GripVertical size={16}/><ArrowLeftRight size={14}/></button>{tabs.map(([name,url],i)=>{const Icon=icons[i]??BookOpen;return <Link key={url} href={url} aria-label={name} title={name} aria-current={active===i?"page":undefined} className="hp-dock-link"><Icon size={20} aria-hidden="true"/><span>{name}</span></Link>})}</nav></>
}
