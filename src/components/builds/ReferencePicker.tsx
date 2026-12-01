"use client";
import {useEffect,useRef,useState} from "react";
import type {CatalogEntry} from "@/lib/forge-catalog";
import {pickerResults,type PickerKind} from "@/lib/forge-reference-picker";
import {candidateSlotFamily,type SlotFamily} from "@/lib/forge-equipment-compatibility";
import type {Locale} from "@/lib/i18n";
const copy={
 en:{title:"Choose historical reference",item:"Items",aspect:"Aspects",skill:"Skills",paragon_board:"Paragon boards",glyph:"Glyphs",rune:"Runes",search:"Search by name or type…",allClasses:"Show all recorded classes",slot:"Filter to candidate slot group",warning:"Draft only. These are historical names, not verified Season 15/16 selections. Class, slot, active-skill, board, glyph and rune eligibility are not guaranteed.",choose:"Use in draft",close:"Close",empty:"No matching references. Try another filter or enter manually.",more:"Show more",recordedClass:"Recorded class",unknown:"Unknown",unverified:"Unverified"},
 tr:{title:"Tarihsel referans seç",item:"Eşyalar",aspect:"Aspect'ler",skill:"Yetenekler",paragon_board:"Paragon panoları",glyph:"Glyphler",rune:"Rünler",search:"Ad veya tür ara…",allClasses:"Tüm kayıtlı sınıfları göster",slot:"Aday yuva grubuyla filtrele",warning:"Yalnızca taslak. Bunlar tarihsel adlardır, Sezon 15/16 için doğrulanmamıştır. Sınıf, yuva, aktif yetenek, pano, glyph ve rün uygunluğu garanti edilmez.",choose:"Taslakta kullan",close:"Kapat",empty:"Eşleşme yok. Farklı filtre dene veya manuel gir.",more:"Daha fazla göster",recordedClass:"Kayıtlı sınıf",unknown:"Bilinmiyor",unverified:"Doğrulanmadı"},
 de:{title:"Historische Referenz auswählen",item:"Gegenstände",aspect:"Aspekte",skill:"Fertigkeiten",paragon_board:"Paragontafeln",glyph:"Glyphen",rune:"Runen",search:"Name oder Typ suchen…",allClasses:"Alle erfassten Klassen anzeigen",slot:"Mögliche Platzgruppe filtern",warning:"Nur Entwurf. Historische Namen, keine geprüften Saison-15/16-Auswahlen. Klassen-, Platz-, Fertigkeits-, Tafel-, Glyphen- und Runeneignung sind nicht garantiert.",choose:"Im Entwurf verwenden",close:"Schließen",empty:"Keine Treffer. Anderen Filter wählen oder manuell eingeben.",more:"Mehr anzeigen",recordedClass:"Erfasste Klasse",unknown:"Unbekannt",unverified:"Nicht geprüft"}
} as const;
export default function ReferencePicker({entries,locale,classKey,targetLabel,kind:initialKind,slotFamily,onChoose,onClose}:{entries:CatalogEntry[];locale:Locale;classKey:string;targetLabel:string;kind:PickerKind;slotFamily?:SlotFamily;onChoose:(entry:CatalogEntry)=>void;onClose:()=>void}){
 const c=copy[locale],dialog=useRef<HTMLDialogElement>(null),search=useRef<HTMLInputElement>(null);
 const [kind,setKind]=useState<PickerKind>(initialKind),[query,setQuery]=useState(""),[allClasses,setAllClasses]=useState(false),[slotOnly,setSlotOnly]=useState(false),[limit,setLimit]=useState(40);
 useEffect(()=>{const d=dialog.current;if(d&&!d.open){d.showModal();search.current?.focus()}},[]);
 const rows=pickerResults(entries,kind,locale,classKey,allClasses,query).filter(e=>!slotOnly||kind!=="item"||!slotFamily||candidateSlotFamily(e)===slotFamily);
 return <dialog ref={dialog} onCancel={onClose} onClose={onClose} aria-label={c.title} className="rounded-2xl p-0 w-[min(92vw,680px)] max-h-[85vh] backdrop:bg-black/60">
 <div className="p-5 space-y-4"><div className="flex justify-between gap-3"><h2 className="text-xl font-semibold">{c.title} · {targetLabel}</h2><button type="button" className="dd-button secondary" onClick={onClose}>{c.close}</button></div>
 <p className="fp-warning text-sm">{c.warning}</p>
 {(initialKind==="item"||initialKind==="aspect")&&<div className="flex gap-2">{(["item","aspect"] as const).map(k=><button type="button" key={k} aria-pressed={kind===k} className={kind===k?"dd-button primary":"dd-button secondary"} onClick={()=>{setKind(k);setLimit(40)}}>{c[k]}</button>)}</div>}
 <label className="fp-field"><span>{c.search}</span><input ref={search} value={query} onChange={e=>{setQuery(e.target.value);setLimit(40)}} placeholder={c.search}/></label>
 <div className="flex flex-wrap gap-4 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={allClasses} onChange={e=>{setAllClasses(e.target.checked);setLimit(40)}}/>{c.allClasses}</label>{kind==="item"&&slotFamily&&<label className="flex items-center gap-2"><input type="checkbox" checked={slotOnly} onChange={e=>{setSlotOnly(e.target.checked);setLimit(40)}}/>{c.slot}</label>}</div>
 <p role="status" className="text-sm">{rows.length} {c[kind]}</p>
 <div className="space-y-2">{rows.slice(0,limit).map(e=><div key={e.id} className="fp-card flex items-center justify-between gap-3"><div><strong>{e.texts[locale]!.name}</strong><p className="text-xs">{c.recordedClass}: {e.classKey||c.unknown} · {e.equipmentReference?.itemType||e.equipmentReference?.category||c[kind]}</p><small>{c.unverified}</small></div><button type="button" className="dd-button secondary" onClick={()=>onChoose(e)}>{c.choose}</button></div>)}</div>
 {!rows.length&&<p>{c.empty}</p>}{rows.length>limit&&<button type="button" className="dd-button secondary" onClick={()=>setLimit(n=>n+40)}>{c.more}</button>}
 </div></dialog>
}
