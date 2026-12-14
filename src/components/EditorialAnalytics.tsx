"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
import {trackEditorial} from "@/lib/editorial-analytics";
export default function EditorialAnalytics(){
 const pathname=usePathname();
 const seen=useRef("");
 useEffect(()=>{
  const send=()=>{
   const w=window as Window & {__ddAnalyticsAllowed?:boolean;__ddGAConfigured?:boolean};
   if(!w.__ddAnalyticsAllowed||!w.__ddGAConfigured||seen.current===pathname)return;
   const parts=pathname.split("/").filter(Boolean);if(parts[0]==="en"||parts[0]==="de")parts.shift();
   if(["evrenler","universes","welten"].includes(parts[0])&&parts[1]==="hub"&&parts.length>=4){
    const universe=parts[3]; if(parts.length===4)trackEditorial("universe_view",{universe_id:universe});
    else if(parts.length===5)trackEditorial("lore_article_view",{universe_id:universe,content_id:parts[4]});
   }
   const build=document.querySelector<HTMLElement>("[data-dd-build-id]");
   if(build?.dataset.ddBuildId)trackEditorial("build_guide_view",{content_id:build.dataset.ddBuildId});
   seen.current=pathname;
  };
  // Wait until the new route DOM is committed; consent may also arrive after navigation.
  const timer=window.setTimeout(send,0);
  window.addEventListener("dd-analytics-ready",send);
  return()=>{window.clearTimeout(timer);window.removeEventListener("dd-analytics-ready",send)};
 },[pathname]);
 useEffect(()=>{
  const click=(e:MouseEvent)=>{
   const anchor=e.target instanceof Element?e.target.closest("a[href]"):null;if(!(anchor instanceof HTMLAnchorElement))return;
   let url:URL;try{url=new URL(anchor.href)}catch{return}
   const host=url.hostname.toLowerCase();
   if(host==="everpath.zindangunlukleri.com")trackEditorial("everpath_click",{destination:"everpath"},750);
   else if(["youtube.com","www.youtube.com","m.youtube.com","youtu.be"].includes(host))trackEditorial("youtube_click",{destination:"youtube"},750);
  };
  document.addEventListener("click",click,true);
  return()=>document.removeEventListener("click",click,true);
 },[]);
 return null;
}
