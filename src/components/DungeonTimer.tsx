"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Clock,ArrowUpRight,BookOpen,ArrowRight} from "lucide-react";
import {localizedPath,type Locale} from "@/lib/i18n";

import {RAID_LAUNCH as LAUNCH,RAID_REGIONS,nextRaidReset,type RaidRegion as Region} from "@/lib/raid-schedule";
const copy={
 tr:{title:"Raid Timer",subtitle:"WoW Forever · Raid takvimi",launch:"Raid açılışı",reset:"Sonraki haftalık reset",region:"Realm bölgesi",eu:"Avrupa (EU)",na:"Amerika (NA/LatAm)",kr:"Kore (KR)",tw:"Tayvan (TW)",local:"Cihaz saati",realm:"Bölge saati",units:["Gün","Saat","Dk","Sn"],guides:"Raid rehberleri",source:"Takvim kaynağı",note:"İlk açılış tüm bölgelerde eş zamanlıdır. Haftalık reset bölge saatine göre tahmin edilir; bakım ve yaz saati uygulaması nedeniyle değişebilir.",loading:"Geri sayım yükleniyor"},
 en:{title:"Raid Timer",subtitle:"WoW Forever · Raid schedule",launch:"Raid launch",reset:"Next weekly reset",region:"Realm region",eu:"Europe (EU)",na:"Americas (NA/LatAm)",kr:"Korea (KR)",tw:"Taiwan (TW)",local:"Device time",realm:"Region time",units:["Days","Hours","Min","Sec"],guides:"Raid guides",source:"Schedule source",note:"Launch is simultaneous worldwide. Weekly resets are estimated in regional time; maintenance and daylight-saving changes may affect the schedule.",loading:"Loading countdown"},
 de:{title:"Raid Timer",subtitle:"WoW Forever · Raid-Zeitplan",launch:"Raid-Start",reset:"Nächster Wochenreset",region:"Realm-Region",eu:"Europa (EU)",na:"Amerika (NA/LatAm)",kr:"Korea (KR)",tw:"Taiwan (TW)",local:"Gerätezeit",realm:"Regionale Zeit",units:["Tage","Std.","Min.","Sek."],guides:"Raid-Guides",source:"Zeitplanquelle",note:"Der Start erfolgt weltweit gleichzeitig. Wochenresets werden anhand der regionalen Zeit geschätzt; Wartung und Sommerzeit können den Zeitplan ändern.",loading:"Countdown wird geladen"}
} as const;


function countdown(target:number,now:number|null){
 if(now===null)return ["--","--","--","--"];
 const sec=Math.max(0,Math.ceil((target-now)/1000));
 return [Math.floor(sec/86400),Math.floor(sec/3600)%24,Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,"0"));
}
function ClockDigits({target,now,units}:{target:number;now:number|null;units:readonly string[]}){
 return <div className="dd-timer-digits" role="timer" aria-live="off">{countdown(target,now).map((n,i)=><div key={i}><strong>{n}</strong><small>{units[i]}</small></div>)}</div>;
}
export default function DungeonTimer({locale,initialNow}:{locale:Locale;initialNow:number}){
 const t=copy[locale], [now,setNow]=useState<number|null>(null),[region,setRegion]=useState<Region>("eu");
 useEffect(()=>{const tick=()=>setNow(Date.now());tick();const id=window.setInterval(tick,1000);document.addEventListener("visibilitychange",tick);return()=>{window.clearInterval(id);document.removeEventListener("visibilitychange",tick)}},[]);
 const current=now??initialNow,reset=nextRaidReset(current,region),launched=current>=LAUNCH;
 const format=(target:number,zone?:string)=>new Intl.DateTimeFormat(locale,{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZoneName:"short",...(zone?{timeZone:zone}:now===null?{timeZone:"UTC"}:{})}).format(target);
 return <section id="dungeon-timer" className={"dd-section dd-dungeon-timer"+(launched?" dd-timer-reset-only":"")} aria-labelledby="dd-timer-title">
 <div className="dd-timer-intro"><div className="dd-timer-heading"><div><span className="dd-timer-kicker"><Clock size={15} aria-hidden="true"/>{t.subtitle}</span><h2 id="dd-timer-title">{t.title}</h2></div></div><label className="dd-timer-region">{t.region}<select value={region} onChange={e=>{const value=e.target.value;if(Object.prototype.hasOwnProperty.call(RAID_REGIONS,value))setRegion(value as Region)}}>{(Object.keys(RAID_REGIONS) as Region[]).map(key=><option key={key} value={key}>{t[key]}</option>)}</select></label></div>
 {!launched&&<div className="dd-timer-event"><h3>{t.launch}</h3><ClockDigits target={LAUNCH} now={now} units={t.units}/><time dateTime={new Date(LAUNCH).toISOString()}>{t.realm}: {format(LAUNCH,RAID_REGIONS[region].zone)}</time>{now!==null&&<time dateTime={new Date(LAUNCH).toISOString()}>{t.local}: {format(LAUNCH)}</time>}</div>}
 <div className="dd-timer-event"><h3>{t.reset}</h3><ClockDigits target={reset} now={now} units={t.units}/><time dateTime={new Date(reset).toISOString()}>{t.realm}: {format(reset,RAID_REGIONS[region].zone)}</time>{now!==null&&<time dateTime={new Date(reset).toISOString()}>{t.local}: {format(reset)}</time>}</div>
 <div className="dd-timer-cta-slot"><Link className="dd-timer-guide-cta" href={localizedPath(locale,"games","hub/world-of-warcraft-forever")+"?view=raid-guides#articles"}><BookOpen size={17} aria-hidden="true"/>{t.guides}<ArrowRight size={16} aria-hidden="true"/></Link></div>
 <div className="dd-timer-footer"><p>{t.note}</p><div><a href="https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-go-live-december-9" target="_blank" rel="noreferrer">{t.source}<ArrowUpRight size={13} aria-hidden="true"/></a></div></div>
 <style jsx>{` .dd-dungeon-timer.dd-timer-reset-only{grid-template-columns:minmax(155px,1fr) minmax(0,1.55fr) auto;align-items:center}.dd-timer-cta-slot{display:flex;justify-content:flex-end;align-items:center;min-width:0}.dd-timer-footer{grid-column:1/-1}@media(max-width:850px){.dd-dungeon-timer.dd-timer-reset-only{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)}.dd-timer-cta-slot{grid-column:1/-1;justify-content:flex-end}}@media(max-width:540px){.dd-dungeon-timer.dd-timer-reset-only{grid-template-columns:minmax(0,1fr)}.dd-timer-cta-slot :global(.dd-timer-guide-cta){width:100%}} .dd-timer-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;width:100%}.dd-timer-heading>div{min-width:0}.dd-timer-intro{width:100%;min-width:0}.dd-timer-cta-slot :global(.dd-timer-guide-cta){display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid #c6a368;background:#403323;color:#ffe1a6;border-radius:9px;padding:10px 14px;font-size:13px;font-weight:700;min-height:44px;text-decoration:none;white-space:nowrap;transition:background .15s,border-color .15s}.dd-timer-heading :global(.dd-timer-guide-cta:hover){background:#554128;border-color:#f1cf87}.dd-timer-heading :global(.dd-timer-guide-cta:focus-visible){outline:2px solid #f1cf87;outline-offset:3px}@media(max-width:480px){.dd-timer-cta-slot :global(.dd-timer-guide-cta){width:100%;white-space:normal}} `}</style>
 </section>
}
