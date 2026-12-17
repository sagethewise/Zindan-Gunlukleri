"use client";
import {useEffect,useState} from "react";
export default function GuideReaderNav({label,articleId,locale="tr"}:{label:string;articleId:string;locale?:"tr"|"en"|"de"}){
 const [open,setOpen]=useState(false);
 const [headings,setHeadings]=useState<{id:string;text:string;level:number}[]>([]),[progress,setProgress]=useState(0),[active,setActive]=useState("");
 useEffect(()=>{
  const article=document.getElementById("dd-article");if(!article)return;
  const nodes=Array.from(article.querySelectorAll<HTMLElement>("h2[id],h3[id],h4[id]")).filter(el=>!el.closest("details"));setHeadings(nodes.map(el=>({id:el.id,text:el.textContent??"",level:Number(el.tagName.slice(1))})));
  let frame=0;
  const measure=()=>{frame=0;const b=article.getBoundingClientRect();setProgress(Math.max(0,Math.min(100,(-b.top+100)/Math.max(1,b.height-window.innerHeight+150)*100)));let current=nodes[0]?.id??"";for(const n of nodes){if(n.getBoundingClientRect().top>150)break;current=n.id}setActive(current)};
  const update=()=>{if(!frame)frame=requestAnimationFrame(measure)};
  const resize=new ResizeObserver(update);resize.observe(article);
  update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
  const cleanups:Array<()=>void>=[];
  article.querySelectorAll("pre").forEach(pre=>{
   const code=pre.querySelector("code");if(!code)return;
   const value=code.textContent?.trim()??"";
   const names={tr:["Kopyala","Kopyalandı","Kodu göster","Kodu gizle","İçe aktarma kodu","Kopyalanamadı"],en:["Copy","Copied","Show code","Hide code","Import code","Copy failed"],de:["Kopieren","Kopiert","Code anzeigen","Code ausblenden","Importcode","Kopieren fehlgeschlagen"]}[locale];
   const button=document.createElement("button");button.type="button";button.className="dd-code-copy";button.textContent=names[0];
   const click=async()=>{try{await navigator.clipboard.writeText(value);button.textContent=names[1]}catch{button.textContent=names[5]}};
   button.addEventListener("click",click);pre.prepend(button);
   const compact=value.length>100&&/^[A-Za-z0-9+/=_-]+$/.test(value);
   let toggle:HTMLButtonElement|undefined,label:HTMLSpanElement|undefined;
   if(compact){
    pre.classList.add("dd-compact-code");code.hidden=true;
    label=document.createElement("span");label.className="dd-code-label";label.textContent=names[4];
    toggle=document.createElement("button");toggle.type="button";toggle.textContent=names[2];toggle.setAttribute("aria-expanded","false");
    toggle.onclick=()=>{code.hidden=!code.hidden;toggle!.textContent=code.hidden?names[2]:names[3];toggle!.setAttribute("aria-expanded",String(!code.hidden))};
    pre.prepend(label);button.after(toggle);
   }
   cleanups.push(()=>{button.removeEventListener("click",click);button.remove();toggle?.remove();label?.remove();code.hidden=false;pre.classList.remove("dd-compact-code")});
  });
  return()=>{resize.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);cleanups.forEach(fn=>fn())}
 },[articleId,locale]);
 return <aside className="dd-reader-nav"><div className="dd-reader-nav-title"><p className="dd-kicker">{label}</p><button type="button" className="hp-toc-toggle" aria-controls="hp-toc" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{label} <span aria-hidden="true">{open?"−":"+"}</span></button><span>{Math.round(progress)}%</span></div><div className="dd-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{width:progress+"%"}}/></div><nav id="hp-toc" data-open={open} aria-label={label}>{headings.map(h=><a onClick={()=>setOpen(false)} key={h.id} className={h.level>=3?"dd-toc-sub":""} aria-current={active===h.id?"location":undefined} href={"#"+encodeURIComponent(h.id)}>{h.text}</a>)}</nav></aside>
}
