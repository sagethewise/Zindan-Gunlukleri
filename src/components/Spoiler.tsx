"use client";
import {useState} from "react";
import {EyeOff} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import s from "./Spoiler.module.css";

export default function Spoiler({children,label,locale="tr",enabled=true}:{children:React.ReactNode;label?:string;locale?:Locale;enabled?:boolean}){
 const [open,setOpen]=useState(false);
 if(!enabled)return <>{children}</>;
 return <details className={s.box} data-nosnippet="" onToggle={e=>setOpen(e.currentTarget.open)}>
 <summary><EyeOff aria-hidden size={16}/>{label??{tr:"Spoiler içerir",en:"Contains spoilers",de:"Enthält Spoiler"}[locale]}
 <span className={s.show}>{{tr:"Göster",en:"Show",de:"Anzeigen"}[locale]}</span>
 <span className={s.hide}>{{tr:"Gizle",en:"Hide",de:"Ausblenden"}[locale]}</span></summary>
 {open&&<div>{children}</div>}</details>
}
