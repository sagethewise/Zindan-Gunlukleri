"use client";
import {useEffect,useRef,type ReactNode} from "react";

/** Tab bar of a game hub. Once it reaches the top, it shares that spot with the site header:
 * scrolling down leaves only the tabs, scrolling up brings the header back, joined to them.
 * The state sits on <html> because the header lives in the root layout (see hybrid-hub.css). */
export default function HubNav({label,children}:{label:string;children:ReactNode}){
 const start=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const header=document.querySelector<HTMLElement>(".dd-header"),root=document.documentElement;
  if(!header)return;
  let last=window.scrollY,hidden=true,frame=0;
  const busy=()=>!!header.querySelector("[aria-expanded=true]")||!!header.querySelector(":focus-visible");
  function update(){
   frame=0;
   const y=window.scrollY,pinned=start.current!.getBoundingClientRect().top<=header!.offsetHeight;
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
 },[]);
 return <><div ref={start} aria-hidden="true"/><nav className="hp-nav hp-nav-shared" aria-label={label}>{children}</nav></>;
}
