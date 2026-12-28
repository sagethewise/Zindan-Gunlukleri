"use client";
import {useMemo,useSyncExternalStore} from "react";
import type {Locale} from "@/lib/i18n";
import type {InstanceKind} from "@/lib/instance-pages";
import DungeonGuides from "./DungeonGuides";
import type {InstanceExtra} from "@/lib/instance-extra";
import RaidGuides from "./RaidGuides";

const sections=["overview","bosses","loot","access","prep"];
const changed="dd-instance-section";
function subscribe(listener:()=>void){
 window.addEventListener("popstate",listener);
 window.addEventListener(changed,listener);
 return()=>{window.removeEventListener("popstate",listener);window.removeEventListener(changed,listener)};
}
/** One dungeon or raid guide on its own page. The open tab stays in ?section= so it can be shared. */
export default function InstanceGuide({kind,slug,locale,extra}:{kind:InstanceKind;slug:string;locale:Locale;extra:InstanceExtra}){
 const search=useSyncExternalStore(subscribe,()=>window.location.search,()=>"");
 const section=useMemo(()=>Math.max(0,sections.indexOf(new URLSearchParams(search).get("section")??"overview")),[search]);
 function change(index:number){
  const url=new URL(window.location.href);
  if(index)url.searchParams.set("section",sections[index]);else url.searchParams.delete("section");
  window.history.replaceState(window.history.state,"",url.pathname+url.search+url.hash);
  window.dispatchEvent(new Event(changed));
 }
 return kind==="dungeon"?<DungeonGuides extra={extra} locale={locale} selectedId={slug} section={section} onSection={change}/>:<RaidGuides extra={extra} locale={locale} selectedId={slug} section={section} onSection={change}/>;
}
