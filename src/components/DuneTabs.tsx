"use client";
import {useState,useEffect,type ReactNode} from "react";
import {Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2} from "lucide-react";
const icons=[Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2];
export default function DuneTabs({labels,keysList,panels}:{labels:string[];keysList:string[];panels:ReactNode[]}){
 const [index,set]=useState(0);
 useEffect(()=>{
   const sync=()=>set(Math.max(0,keysList.indexOf(location.hash.slice(1))));
   sync();window.addEventListener("hashchange",sync);
   return ()=>window.removeEventListener("hashchange",sync);
 },[keysList]);
 return <section className="dd-section"><nav className="dd-content-switch" style={{display:"flex",flexWrap:"wrap",width:"fit-content"}} aria-label="Dune">
 {labels.map((label,i)=>{const Icon=icons[i];return <a key={label} href={"#"+keysList[i]} onClick={()=>set(i)} aria-current={i===index?"page":undefined}><Icon size={16} aria-hidden/>{label}</a>})}
 </nav>{panels[index]}</section>
}