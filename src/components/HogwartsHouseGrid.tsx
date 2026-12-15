"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import Image from "next/image";
import Link from "next/link";
import {hogwartsMedia} from "@/lib/hogwarts-media";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";

export default function HogwartsHouseGrid({animated,locale,href,children}:{animated:boolean;locale:Locale;href?:string;children:ReactNode}){
 const stage=useRef<HTMLDivElement>(null);
 const [phase,setPhase]=useState<"static"|"armed"|"revealed">("static");
 useEffect(()=>{
  if(!animated||!stage.current||!window.IntersectionObserver||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const el=stage.current;
  const rect=el.getBoundingClientRect();
  if(rect.bottom<=0||rect.top<window.innerHeight*.72){setPhase("revealed");return;}
  setPhase("armed");
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){setPhase("revealed");observer.disconnect();}
  },{threshold:0.18,rootMargin:"0px 0px -8% 0px"});
  observer.observe(el);
  return ()=>observer.disconnect();
 },[animated]);
 if(!animated)return <div className={s.guideLoreGrid}>{children}</div>;
 const schoolLabel={tr:"Hogwarts Büyücülük Okulu",en:"Hogwarts School of Witchcraft and Wizardry",de:"Hogwarts-Schule für Hexerei und Zauberei"}[locale];
 const crest=<><span className={s.schoolStageCrest}><Image src={hogwartsMedia.crest} fill sizes="(max-width:620px) 125px, 190px" alt="" className="object-contain"/></span><strong>Hogwarts</strong></>;
 return <div className={s.guideLoreGrid+" "+s.hogwartsHouseStage} ref={stage} data-reveal={phase} onFocusCapture={()=>{if(phase==="armed")setPhase("revealed")}}>
 {href?<Link className={s.schoolStageCenter} href={href} aria-label={schoolLabel}>{crest}</Link>:<div className={s.schoolStageCenter}>{crest}</div>}
 {children}
 </div>;
}
