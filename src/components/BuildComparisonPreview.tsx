"use client";
import {useState} from "react";
import type {Locale} from "@/lib/i18n";

const text={
 tr:{eyebrow:"SEZON 16 · LEVEL 1–70",title:"İki yaklaşım, tek ana yetenek",intro:"Stinger build’lerini seçtiğin oyun tarzına göre karşılaştır.",tabs:["Skill & Spirit Hall","Mercenary","Rune"],rows:[["Basic Skill","Spirit Hall","Ana yetenek"],["Primary","Reinforcement","Tetiklenme"],["Mobilite","İkinci seçenek","Odak"]],focus:["Hız ve saldırı temposu","Keşif ve düşman kontrolü"],note:"Kaynak karşılaştırmasıdır; oyun içi performans testi değildir. Alternatifler tek bir ekipman dizilimi olarak birleştirilmemelidir.",source:"Kaynağı incele"},
 en:{eyebrow:"SEASON 16 · LEVEL 1–70",title:"Two approaches, one core skill",intro:"Compare Stinger setups by the playstyle you prefer.",tabs:["Skill & Spirit Hall","Mercenaries","Runes"],rows:[["Basic skill","Spirit Hall","Core skill"],["Primary","Reinforcement","Trigger"],["Mobility","Second option","Focus"]],focus:["Speed and attack tempo","Exploration and enemy control"],note:"Editorial comparison, not an in-game performance test. Do not combine alternatives into one loadout without checking synergy.",source:"View source"},
 de:{eyebrow:"SAISON 16 · STUFE 1–70",title:"Zwei Ansätze, eine Hauptfertigkeit",intro:"Vergleiche Stinger-Builds nach deinem bevorzugten Spielstil.",tabs:["Skill & Spirit Hall","Söldner","Runen"],rows:[["Basisfertigkeit","Spirit Hall","Hauptfertigkeit"],["Hauptsöldner","Verstärkung","Auslöser"],["Mobilität","Zweite Option","Fokus"]],focus:["Tempo und Angriffe","Erkundung und Gegnerkontrolle"],note:"Redaktioneller Vergleich, kein Spieltest. Alternativen nicht ohne Synergieprüfung zu einem Build mischen.",source:"Quelle ansehen"}
};
const variants=[
 {name:"Mobalytics",author:"Imortilize",href:"https://mobalytics.gg/diablo-4/builds/spiritborn-stinger-leveling-build-guide",values:[["Withering Fist","Eagle / Jaguar","Stinger"],["Varyana","Raheir","Injured"],["Cir + Qua","Moni + Tzic","Cir + Kry"]]},
 {name:"D4Guides",author:"Chrix",href:"https://d4guides.gg/en/build/spiritborn-stinger-leveling",values:[["Thrash","Centipede","Stinger"],["Subo","Aldkin","Skill Cast"],["Poc + Qua","Cir + Ceh","—"]]}
];
export default function BuildComparisonPreview({locale}:{locale:Locale}){
 const [active,setActive]=useState(0);
 const t=text[locale];
 return <section aria-label={t.title} className="mb-8 rounded-2xl border border-[#d9d1c3] bg-[#f8f5ee] p-4 sm:p-6">
   <div className="text-xs font-semibold tracking-widest text-[#795d3d]">{t.eyebrow}</div>
   <h2 className="mt-2 text-xl font-semibold text-[#26372b] sm:text-2xl">{t.title}</h2>
   <p className="mt-2 text-sm text-[#555d53]">{t.intro}</p>
   <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={t.title}>{t.tabs.map((label,i)=><button key={label} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={"rounded-lg border px-3 py-2 text-sm font-medium transition-colors "+(active===i?"border-[#355341] bg-[#355341] text-white":"border-[#d9d1c3] bg-white text-[#344538] hover:bg-[#eee9de]")}>{label}</button>)}</div>
   <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" aria-live="polite">{variants.map((v,i)=><div key={v.name} className="min-w-0 rounded-xl border border-[#d9d1c3] bg-white p-4">
     <div className="text-xs font-medium text-[#795d3d]">{v.author}</div><h3 className="mt-1 text-lg font-semibold text-[#26372b]">{v.name}</h3><p className="mt-1 text-xs text-[#555d53]">{t.focus[i]}</p>
     <dl className="mt-4 space-y-3">{t.rows[active].map((label,j)=><div key={label} className="border-t border-[#e8e2d7] pt-2"><dt className="text-xs text-[#555d53]">{label}</dt><dd className="mt-1 break-words text-sm font-semibold text-[#26372b]">{v.values[active][j]}</dd></div>)}</dl>
     <a href={v.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-medium text-[#355341] underline underline-offset-4">{t.source} ↗</a>
   </div>)}</div>
   <p className="mt-4 text-xs leading-relaxed text-[#555d53]">{t.note}</p>
 </section>;
}
