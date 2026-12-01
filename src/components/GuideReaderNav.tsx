"use client";
import {useEffect,useState} from "react";
export default function GuideReaderNav({label,articleId,locale="tr"}:{label:string;articleId:string;locale?:"tr"|"en"|"de"}){
 const [headings,setHeadings]=useState<{id:string;text:string;level:number}[]>([]),[progress,setProgress]=useState(0),[active,setActive]=useState("");
 useEffect(()=>{
  const article=document.getElementById("dd-article");if(!article)return;
  const nodes=Array.from(article.querySelectorAll<HTMLElement>("h2[id],h3[id]"));setHeadings(nodes.map(el=>({id:el.id,text:el.textContent??"",level:el.tagName==="H3"?3:2})));
  const update=()=>{const b=article.getBoundingClientRect();setProgress(Math.max(0,Math.min(100,(-b.top+100)/Math.max(1,b.height-window.innerHeight+150)*100)));setActive(nodes.filter(n=>n.getBoundingClientRect().top<=150).slice(-1)[0]?.id??nodes[0]?.id??"")};
  update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
  const cleanups:Array<()=>void>=[];article.querySelectorAll("pre").forEach(pre=>{const button=document.createElement("button");button.type="button";button.className="dd-code-copy";const names={tr:["Kopyala","Kopyalandı"],en:["Copy","Copied"],de:["Kopieren","Kopiert"]};button.textContent=names[locale][0];const click=async()=>{try{await navigator.clipboard.writeText(pre.querySelector("code")?.textContent?.trim()??"");button.textContent=names[locale][1]}catch{button.textContent=names[locale][0]}};button.addEventListener("click",click);pre.prepend(button);cleanups.push(()=>{button.removeEventListener("click",click);button.remove()})});
  return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);cleanups.forEach(fn=>fn())}
 },[articleId,locale]);
 return <aside className="dd-reader-nav"><div className="dd-reader-nav-title"><p className="dd-kicker">{label}</p><span>{Math.round(progress)}%</span></div><div className="dd-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{width:progress+"%"}}/></div><nav aria-label={label}>{headings.map(h=><a key={h.id} className={h.level===3?"dd-toc-sub":""} aria-current={active===h.id?"location":undefined} href={"#"+encodeURIComponent(h.id)}>{h.text}</a>)}</nav></aside>
}
