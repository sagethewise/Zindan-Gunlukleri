"use client";
import type {ReactNode} from "react";
import {Search,X,RotateCcw,SearchX} from "lucide-react";
import type {Locale} from "@/lib/i18n";
export const filterCopy={
 tr:{all:"Tümü",searchBoss:"Boss veya yetenek ara",searchLoot:"Eşya, boss veya slot ara",searchQuest:"Görev, NPC, ödül veya ID ara",clear:"Filtreleri temizle",empty:"Bu filtrelere uygun sonuç bulunamadı.",results:"sonuç",todo:"Kalanlar",done:"Tamamlananlar",status:"Durum",type:"Karşılaşma",rare:"Rare",normal:"Normal",event:"Görev / etkinlik",faction:"Faction",slot:"Slot",phase:"Görev aşaması",level:"Karakter seviyesi",any:"Tüm seviyeler",unknown:"Bilinmiyor",reset:"İlerlemeyi sıfırla",show:"Göster",unassigned:"Boss atanmamış"},
 en:{all:"All",searchBoss:"Search boss or ability",searchLoot:"Search item, boss or slot",searchQuest:"Search quest, NPC, reward or ID",clear:"Clear filters",empty:"No results match these filters.",results:"results",todo:"Remaining",done:"Completed",status:"Status",type:"Encounter",rare:"Rare",normal:"Normal",event:"Quest / event",faction:"Faction",slot:"Slot",phase:"Quest stage",level:"Character level",any:"All levels",unknown:"Unknown",reset:"Reset progress",show:"Show",unassigned:"Unassigned boss"},
 de:{all:"Alle",searchBoss:"Boss oder Fähigkeit suchen",searchLoot:"Item, Boss oder Slot suchen",searchQuest:"Quest, NPC, Belohnung oder ID suchen",clear:"Filter löschen",empty:"Keine passenden Ergebnisse.",results:"Ergebnisse",todo:"Offen",done:"Erledigt",status:"Status",type:"Begegnung",rare:"Selten",normal:"Normal",event:"Quest / Ereignis",faction:"Fraktion",slot:"Slot",phase:"Questphase",level:"Charakterstufe",any:"Alle Stufen",unknown:"Unbekannt",reset:"Fortschritt zurücksetzen",show:"Anzeigen",unassigned:"Boss nicht zugeordnet"}
} as const;
export function matchesSearch(query:string,...fields:unknown[]){
 const norm=(v:unknown)=>String(v??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[’'‘]/g,"").toLowerCase().replace(/ı/g,"i");
 const haystack=norm(fields.flat(Infinity).join(" "));
 return norm(query).trim().split(/\s+/).filter(Boolean).every(word=>haystack.includes(word));
}
export function matchesStatus(status:string,complete:boolean){return status==="all"||(status==="done"?complete:!complete)}
export function encounterKind(name:string){return /rare/i.test(name)?"rare":/\bquest\b|summoned|event|ring of law/i.test(name)?"event":"normal"}
export function QuickSearch({value,onChange,label,locale}:{value:string;onChange:(v:string)=>void;label:string;locale:Locale}){
 return <div className="dd-quick-search"><Search size={17} aria-hidden="true"/><input type="search" aria-label={label} placeholder={label} value={value} onChange={e=>onChange(e.target.value)}/>{value&&<button type="button" aria-label={filterCopy[locale].clear} onClick={()=>onChange("")}><X size={15}/></button>}</div>
}
export function FilterChips({label,value,onChange,options}:{label:string;value:string;onChange:(v:string)=>void;options:{value:string;label:string;count?:number}[]}){
 return <div className="dd-quick-chipgroup" role="group" aria-label={label}><span className="dd-quick-label">{label}</span><div className="dd-quick-chips">{options.map(o=><button type="button" key={o.value} aria-pressed={value===o.value} onClick={()=>onChange(o.value)}>{o.label}{o.count!==undefined&&<small>{o.count}</small>}</button>)}</div></div>
}
export function QuickFilters({locale,search,onSearch,placeholder,children,onClear,count,total,active}:{locale:Locale;search:string;onSearch:(v:string)=>void;placeholder:string;children?:ReactNode;onClear:()=>void;count:number;total:number;active:boolean}){
 const t=filterCopy[locale];return <div className="dd-quick-filters"><QuickSearch locale={locale} value={search} onChange={onSearch} label={placeholder}/>{children&&<div className="dd-quick-controls">{children}</div>}<div className="dd-quick-footer"><span aria-live="polite"><strong>{count}</strong> / {total} {t.results}</span>{active&&<button type="button" onClick={onClear} className="dd-quick-clear"><X size={14}/>{t.clear}</button>}</div></div>
}
export function StatusChips({locale,value,onChange}:{locale:Locale;value:string;onChange:(v:string)=>void}){const t=filterCopy[locale];return <FilterChips label={t.status} value={value} onChange={onChange} options={[{value:"all",label:t.all},{value:"todo",label:t.todo},{value:"done",label:t.done}]}/>}
export function FactionChips({locale,value,onChange}:{locale:Locale;value:string;onChange:(v:string)=>void}){return <FilterChips label={filterCopy[locale].faction} value={value} onChange={onChange} options={[{value:"All",label:filterCopy[locale].all},{value:"Alliance",label:"Alliance"},{value:"Horde",label:"Horde"}]}/>}
export function EmptyFilters({locale,onClear}:{locale:Locale;onClear:()=>void}){return <div className="dd-quick-empty"><SearchX size={24} aria-hidden="true"/><p>{filterCopy[locale].empty}</p><button type="button" onClick={onClear}>{filterCopy[locale].clear}</button></div>}
export function ResetProgress({locale,onReset,disabled}:{locale:Locale;onReset:()=>void;disabled:boolean}){return <button type="button" className="dd-quick-clear" disabled={disabled} onClick={onReset}><RotateCcw size={14}/>{filterCopy[locale].reset}</button>}
