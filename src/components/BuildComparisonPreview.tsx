"use client";
import {useState} from "react";
import type {Locale} from "@/lib/i18n";
import type {BuildComparisonGuide} from "@/lib/build-comparisons";
const ui={tr:{season:"SEZON 16",level:"LEVEL 1–70",end:"ENDGAME · 70+",title:"Community Build Comparison",intro:"Farklı kaynakların önerilerini oyun tarzına göre karşılaştır.",note:"Editoryal karşılaştırmadır; oyun içi test değildir. Varyantları kontrol etmeden birleştirme. — = doğrulanmış veri yok.",source:"Kaynağı incele"},en:{season:"SEASON 16",level:"LEVEL 1–70",end:"ENDGAME · 70+",title:"Community Build Comparison",intro:"Compare source recommendations by playstyle.",note:"Editorial comparison, not an in-game test. Check synergy before mixing variants. — = no verified data.",source:"View source"},de:{season:"SAISON 16",level:"STUFE 1–70",end:"ENDGAME · 70+",title:"Community-Build-Vergleich",intro:"Vergleiche Empfehlungen nach Spielstil.",note:"Redaktioneller Vergleich, kein Spieltest. Synergien vor dem Mischen prüfen. — = keine verifizierten Daten.",source:"Quelle ansehen"}};
export default function BuildComparisonPreview({locale,guide}:{locale:Locale;guide:BuildComparisonGuide}){
 const [active,setActive]=useState(0);
 const t=ui[locale],n=locale==="tr"?0:locale==="en"?1:2,current=guide.sections[active]??guide.sections[0];
 return <section aria-label={t.title} className="mb-8 rounded-2xl border dd-theme-line dd-theme-surface p-4 sm:p-6">
 <div className="text-xs font-semibold tracking-widest dd-theme-accent">{t.season} · {guide.mode==="leveling"?t.level:t.end}</div>
 <h2 className="mt-2 text-xl font-semibold dd-theme-text sm:text-2xl">{t.title}</h2><p className="mt-2 text-sm dd-theme-muted">{t.intro}</p>
 <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={t.title}>{guide.sections.map((s,i)=><button key={s.title[1]} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={"rounded-lg border px-3 py-2 text-sm font-medium transition-colors "+(active===i?"dd-theme-active":"dd-theme-choice")}>{s.title[n]}</button>)}</div>
 <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" aria-live="polite">{guide.sources.map((v,i)=><div key={v.name} className="min-w-0 rounded-xl border dd-theme-line dd-theme-raised p-4">
 <div className="text-xs font-medium dd-theme-accent">{v.author}</div><h3 className="mt-1 text-lg font-semibold dd-theme-text">{v.name}</h3><p className="mt-1 text-xs dd-theme-muted">{v.focus[n]}</p>
 <dl className="mt-4 space-y-3">{current.rows.map(r=><div key={r.label[1]} className="border-t dd-theme-line pt-2"><dt className="text-xs dd-theme-muted">{r.label[n]}</dt><dd className="mt-1 break-words text-sm font-semibold dd-theme-text">{r.values[i]}</dd></div>)}</dl><a href={v.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-medium dd-theme-accent underline underline-offset-4">{t.source} ↗</a></div>)}</div>
 <p className="mt-4 break-words text-xs leading-relaxed dd-theme-muted">{guide.note[n]}</p><p className="mt-2 text-xs leading-relaxed dd-theme-muted">{t.note}</p></section>;
}
