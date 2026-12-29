"use client";
import {useEffect,useRef,type ReactNode,type RefObject} from "react";

/** Lets a hub's tab bar share the top edge with the site header: scrolling down leaves only the
 * tabs, scrolling up brings the header back, joined to them. `start` marks where the bar sits in
 * the page. The state is on <html> because the header lives in the root layout (see hybrid-hub.css). */
export function useSharedTop(start:RefObject<HTMLElement|null>){
 useEffect(()=>{
  const header=document.querySelector<HTMLElement>(".dd-header"),root=document.documentElement;
  const mark=start.current,bar=mark?.nextElementSibling;
  if(!header||!mark||!bar)return;
  let last=window.scrollY,hidden=true,frame=0;
  const busy=()=>!!header.querySelector("[aria-expanded=true]")||!!header.querySelector(":focus-visible");
  function update(){
   frame=0;
   const y=window.scrollY,style=getComputedStyle(bar!);
   // On wide screens the Forever dock stands at the side and leaves the header alone.
   const pinned=style.position==="sticky"&&mark!.getBoundingClientRect().top+parseFloat(style.marginTop)<=header!.offsetHeight;
   // Ignore the tiny back-and-forth of touch scrolling.
   if(Math.abs(y-last)>6){hidden=y>last;last=y}
   if(!pinned){hidden=true;delete root.dataset.hubNav}
   else root.dataset.hubNav=hidden&&!busy()?"alone":"joined";
  }
  const queue=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();
  window.addEventListener("scroll",queue,{passive:true});
  window.addEventListener("resize",queue);
  // Keyboard users who tab back into the header must see it.
  header.addEventListener("focusin",queue);
  return ()=>{
   cancelAnimationFrame(frame);
   window.removeEventListener("scroll",queue);
   window.removeEventListener("resize",queue);
   header.removeEventListener("focusin",queue);
   delete root.dataset.hubNav;
  };
 },[start]);
}

/** Tab bar of a game hub. */
export default function HubNav({label,children}:{label:string;children:ReactNode}){
 const start=useRef<HTMLDivElement>(null);
 useSharedTop(start);
 return <><div ref={start} aria-hidden="true"/><nav className="hp-nav" aria-label={label}>{children}</nav></>;
}
