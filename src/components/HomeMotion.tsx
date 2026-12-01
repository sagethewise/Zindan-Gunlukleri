"use client";
import {useEffect} from "react";

/** Progressive enhancement: content stays visible when scripting or motion is disabled. */
export default function HomeMotion(){
  useEffect(()=>{
    const root=document.querySelector<HTMLElement>(".dd-home");
    if(!root||typeof IntersectionObserver==="undefined")return;
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer:IntersectionObserver|undefined;
    const sections=Array.from(root.querySelectorAll<HTMLElement>(".dd-home-news,.dd-home-guides,.dd-home-videos"));
    function clear(){
      observer?.disconnect();
      sections.forEach(section=>section.removeAttribute("data-reveal"));
    }
    function start(){
      clear();
      if(preference.matches)return;
      observer=new IntersectionObserver(records=>{
        for(const record of records){if(record.isIntersecting){
          (record.target as HTMLElement).dataset.reveal="visible";
          observer?.unobserve(record.target);
        }}
      },{threshold:0.06,rootMargin:"0px 0px -25px 0px"});
      sections.forEach(section=>{
        if(section.getBoundingClientRect().top>window.innerHeight-40){section.dataset.reveal="pending";observer?.observe(section)}
        else section.dataset.reveal="visible";
      });
    }
    start();
    preference.addEventListener("change",start);
    return()=>{clear();preference.removeEventListener("change",start)};
  },[]);
  return null;
}
