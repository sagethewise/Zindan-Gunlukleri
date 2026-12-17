"use client";
import {useState} from "react";
import Link from "next/link";
import {LayoutDashboard,Newspaper,BookOpen,Castle,Swords,ScrollText,BarChart3,PanelLeftOpen,PanelLeftClose} from "lucide-react";
import type {Locale} from "@/lib/i18n";
const icons=[LayoutDashboard,Newspaper,BookOpen,Castle,Swords,ScrollText,BarChart3];
export default function HubDock({tabs,active,locale}:{tabs:string[][];active:number;locale:Locale}){
const [expanded,setExpanded]=useState(false);
const label={tr:"Hub navigasyonu",en:"Hub navigation",de:"Hub-Navigation"}[locale];
return <nav className={"hp-dock"+(expanded?" is-expanded":"")} aria-label={label}><button type="button" className="hp-dock-toggle" aria-label={label} aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?<PanelLeftClose size={20}/>:<PanelLeftOpen size={20}/>}</button>{tabs.map(([name,url],i)=>{const Icon=icons[i]??BookOpen;return <Link key={url} href={url} aria-label={name} title={name} aria-current={active===i?"page":undefined} className="hp-dock-link" onClick={()=>setExpanded(false)}><Icon size={20} aria-hidden="true"/><span>{name}</span></Link>})}</nav>
}
