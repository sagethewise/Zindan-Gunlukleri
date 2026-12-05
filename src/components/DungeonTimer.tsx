"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Clock,ArrowUpRight} from "lucide-react";
import {localizedPath,type Locale} from "@/lib/i18n";

const LAUNCH=Date.parse("2026-12-09T23:00:00Z");
const WEEK=7*24*60*60*1000;
// Blizzard's published December reset timetable, expressed in UTC.
// Daylight-saving changes and exceptional maintenance must be rechecked.
const FIRST_RESET={eu:Date.parse("2026-12-16T04:00:00Z"),na:Date.parse("2026-12-15T15:00:00Z")} as const;
type Region=keyof typeof FIRST_RESET;
const copy={
 tr:{title:"Dungeon Timer",subtitle:"WoW Forever · Raid takvimi",launch:"Raid açılışı",reset:"Sonraki haftalık reset",live:"Açılış gerçekleşti",region:"Realm bölgesi",eu:"Avrupa (EU)",na:"Amerika (NA/LatAm)",units:["Gün","Saat","Dk","Sn"],guides:"Raid rehberleri",source:"Takvim kaynağı",note:"Saatler cihazının yerel saatine göre gösterilir. Reset tahmini, açıklanan Aralık takvimine dayanır; bakım ve yaz saati değişebilir.",loading:"Geri sayım yükleniyor"},
 en:{title:"Dungeon Timer",subtitle:"WoW Forever · Raid schedule",launch:"Raid launch",reset:"Next weekly reset",live:"Launch time reached",region:"Realm region",eu:"Europe (EU)",na:"Americas (NA/LatAm)",units:["Days","Hours","Min","Sec"],guides:"Raid guides",source:"Schedule source",note:"Times follow your device's local time zone. Reset estimates follow the published December schedule; maintenance and daylight saving may change them.",loading:"Loading countdown"},
 de:{title:"Dungeon Timer",subtitle:"WoW Forever · Raid-Zeitplan",launch:"Raid-Start",reset:"Nächster Wochenreset",live:"Startzeit erreicht",region:"Realm-Region",eu:"Europa (EU)",na:"Amerika (NA/LatAm)",units:["Tage","Std.","Min.","Sek."],guides:"Raid-Guides",source:"Zeitplanquelle",note:"Zeiten in der lokalen Zeitzone deines Geräts. Reset-Schätzungen folgen dem veröffentlichten Dezember-Zeitplan; Wartung und Sommerzeit können ihn ändern.",loading:"Countdown wird geladen"}
} as const;

function nextReset(now:number,region:Region){
 const first=FIRST_RESET[region];
 return now<first?first:first+(Math.floor((now-first)/WEEK)+1)*WEEK;
}
function countdown(target:number,now:number|null){
 if(now===null)return ["--","--","--","--"];
 const sec=Math.max(0,Math.ceil((target-now)/1000));
 return [Math.floor(sec/86400),Math.floor(sec/3600)%24,Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,"0"));
}
function ClockDigits({target,now,units}:{target:number;now:number|null;units:readonly string[]}){
 return <div className="dd-timer-digits" role="timer" aria-live="off">{countdown(target,now).map((n,i)=><div key={i}><strong>{n}</strong><small>{units[i]}</small></div>)}</div>;
}
export default function DungeonTimer({locale}:{locale:Locale}){
 const t=copy[locale], [now,setNow]=useState<number|null>(null),[region,setRegion]=useState<Region>("eu");
 useEffect(()=>{const tick=()=>setNow(Date.now());tick();const id=window.setInterval(tick,1000);document.addEventListener("visibilitychange",tick);return()=>{window.clearInterval(id);document.removeEventListener("visibilitychange",tick)}},[]);
 const reset=nextReset(now??LAUNCH,region),launched=now!==null&&now>=LAUNCH;
 const format=(target:number)=>new Intl.DateTimeFormat(locale,{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZoneName:"short",...(now===null?{timeZone:"UTC"}:{})}).format(target);
 return <section id="dungeon-timer" className="dd-section dd-dungeon-timer" aria-labelledby="dd-timer-title">
 <div className="dd-timer-intro"><span className="dd-timer-kicker"><Clock size={15} aria-hidden="true"/>{t.subtitle}</span><h2 id="dd-timer-title">{t.title}</h2><label className="dd-timer-region">{t.region}<select value={region} onChange={e=>setRegion(e.target.value==="na"?"na":"eu")}><option value="eu">{t.eu}</option><option value="na">{t.na}</option></select></label></div>
 <div className="dd-timer-event"><h3>{t.launch}</h3>{launched?<div className="dd-timer-complete">{t.live}</div>:<ClockDigits target={LAUNCH} now={now} units={t.units}/>}<time dateTime={new Date(LAUNCH).toISOString()}>{format(LAUNCH)}</time></div>
 <div className="dd-timer-event"><h3>{t.reset}</h3><ClockDigits target={reset} now={now} units={t.units}/><time dateTime={new Date(reset).toISOString()}>{format(reset)}</time></div>
 <div className="dd-timer-footer"><p>{t.note}</p><div><a href="https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-go-live-december-9" target="_blank" rel="noreferrer">{t.source}<ArrowUpRight size={13} aria-hidden="true"/></a><Link href={localizedPath(locale,"games","hub/world-of-warcraft")+"?view=raid-guides#articles"}>{t.guides}<ArrowUpRight size={13} aria-hidden="true"/></Link></div></div>
 </section>
}
