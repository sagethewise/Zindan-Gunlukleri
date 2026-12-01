import Link from "next/link";
import {Swords} from "lucide-react";
import type {CatalogEntry} from "@/lib/forge-catalog";
import {skillDescription} from "@/lib/forge-skill-reference";
import {localizedPath,type Locale} from "@/lib/i18n";
const copy={
 en:{open:"Inspect skill",description:"Recorded description",sourceLanguage:"Original language",classification:"Classification",unknown:"Unclassified",rank:"Rank limits",upgrades:"Upgrades / prerequisites",missing:"Not verified",warning:"Historical reference only. Classification, rank and skill-tree relationships have not been confirmed for Season 15/16.",planner:"Open Planner (manual entry)"},
 tr:{open:"Yeteneği incele",description:"Kayıtlı açıklama",sourceLanguage:"Kaynak dili",classification:"Sınıflandırma",unknown:"Sınıflandırılmadı",rank:"Rütbe sınırları",upgrades:"Geliştirmeler / ön koşullar",missing:"Doğrulanmadı",warning:"Yalnızca tarihsel referans. Sınıflandırma, rütbe ve yetenek ağacı ilişkileri Sezon 15/16 için doğrulanmamıştır.",planner:"Planlayıcıyı aç (manuel giriş)"},
 de:{open:"Fertigkeit ansehen",description:"Erfasste Beschreibung",sourceLanguage:"Originalsprache",classification:"Klassifikation",unknown:"Nicht klassifiziert",rank:"Ranggrenzen",upgrades:"Verbesserungen / Voraussetzungen",missing:"Nicht geprüft",warning:"Nur historische Referenz. Klassifikation, Rang und Beziehungen im Fertigkeitsbaum wurden nicht für Saison 15/16 bestätigt.",planner:"Planer öffnen (manuelle Eingabe)"}
} as const;
export default function SkillReferencePanel({entry,locale}:{entry:CatalogEntry;locale:Locale}){
 if(!entry.reference||!entry.skillReference)return null;
 const c=copy[locale],description=skillDescription(entry,locale);
 return <details className="mt-3 border-t border-stone-200 pt-3"><summary className="cursor-pointer font-semibold text-sm"><Swords size={15} className="inline mr-2"/>{c.open}</summary><div className="mt-3 space-y-3 text-sm">
 <p className="fp-warning text-xs">{c.warning}</p>
 <dl className="space-y-2"><div><dt className="text-xs text-stone-500">{c.classification}</dt><dd>{c.unknown}</dd></div><div><dt className="text-xs text-stone-500">{c.rank}</dt><dd>{c.missing}</dd></div><div><dt className="text-xs text-stone-500">{c.upgrades}</dt><dd>{c.missing}</dd></div></dl>
 <section><h4 className="font-semibold">{c.description}</h4>{description?<><small>{c.sourceLanguage}: {description.language.toUpperCase()}</small><p className="whitespace-pre-wrap break-words">{description.text}</p></>:<p>{c.missing}</p>}</section>
 <Link className="dd-text-link" href={localizedPath(locale,"forge","planner")}>{c.planner} →</Link></div></details>
}
