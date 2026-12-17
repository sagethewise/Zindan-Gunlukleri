"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";

function installHints(){
 const page=document.querySelector<HTMLElement>(".dd-shell:is(.hp,.hp-reader,.dd-games-index)");
 if(!page)return;
 const header=document.querySelector<HTMLElement>(".dd-header");
 const observer=new ResizeObserver(()=>{if(header)page.style.setProperty("--ds-game-header",header.offsetHeight+"px")});
 if(header)observer.observe(header);
 const tip=document.createElement("div");
 tip.className="dd-ui-hint";
 // Text is already available in the accessible name or the full heading.
 tip.setAttribute("aria-hidden","true");
 tip.hidden=true;
 document.body.append(tip);
 const selector=".dd-dungeon-layout button,.raid-actions button,.gd-count button,.gd-pages button[aria-label],.dd-guide-card,.hp-news a";
 let target:HTMLElement|null=null,timer=0;
 function hide(){window.clearTimeout(timer);target=null;tip.hidden=true}
 function enter(event:PointerEvent|FocusEvent){
  if(!(event.target instanceof Element)||("pointerType" in event&&event.pointerType==="touch"))return;
  const el=event.target.closest<HTMLElement>(selector);
  if(!el||el===target)return;
  hide();
  if(event.type==="focusin"&&!el.matches(":focus-visible"))return;
  target=el;
  timer=window.setTimeout(()=>{
   if(!el.isConnected)return hide();
   const title=el.querySelector("h3");
   if(title&&title.scrollHeight<=title.clientHeight+1&&title.scrollWidth<=title.clientWidth+1)return;
   const text=title?.textContent||el.getAttribute("aria-label");
   if(!text)return;
   const rect=(title||el).getBoundingClientRect();
   tip.textContent=text;
   tip.hidden=false;
   const x=rect.left+(rect.width-tip.offsetWidth)/2;
   const y=rect.top-tip.offsetHeight-8;
   tip.style.left=Math.max(12,Math.min(x,innerWidth-tip.offsetWidth-12))+"px";
   tip.style.top=Math.max(8,Math.min(y>(header?.offsetHeight??0)?y:rect.bottom+8,innerHeight-tip.offsetHeight-8))+"px";
  },event.type==="focusin"?0:220);
 }
 function leave(e:PointerEvent|FocusEvent){
  if(target&&e.relatedTarget instanceof Node&&target.contains(e.relatedTarget))return;
  hide();
 }
 function escape(e:KeyboardEvent){if(e.key==="Escape")hide()}
 const controller=new AbortController(),options={signal:controller.signal};
 page.addEventListener("pointerover",enter,options);
 page.addEventListener("pointerout",leave,options);
 page.addEventListener("focusin",enter,options);
 page.addEventListener("focusout",leave,options);
 page.addEventListener("click",hide,options);
 window.addEventListener("keydown",escape,options);
 window.addEventListener("scroll",hide,{...options,capture:true,passive:true});
 window.addEventListener("resize",hide,options);
 window.addEventListener("blur",hide,options);
 return ()=>{hide();controller.abort();observer.disconnect();page.style.removeProperty("--ds-game-header");tip.remove()};
}
export default function GameHints(){
 const path=usePathname();
 useEffect(installHints,[path]);
 return null;
}
