import Link from "next/link";
import {Shield} from "lucide-react";
import {candidateSlotFamily} from "@/lib/forge-equipment-compatibility";
import type {CatalogEntry} from "@/lib/forge-catalog";
import {localizedPath,type Locale} from "@/lib/i18n";
const copy={
 en:{open:"Inspect equipment",rarity:"Recorded rarity",unique:"Unique",unique_variant:"Unique variant",aspect:"Legendary Aspect",type:"Recorded item type",slot:"Recorded equipment slot",boss:"Boss / loot source",drop:"Drop type",category:"Recorded aspect category",variant:"Variant index",stats:"Recorded affixes / stats",effect:"Recorded effect",missing:"Not available",warning:"Historical reference only. Stats and effects are stored values, not verified for Season 15/16. Missing details are not inferred. Original-language text may be shown.",planner:"Open Planner (manual entry)"},
 tr:{open:"Ekipmanı incele",rarity:"Kayıtlı nadirlik",unique:"Unique",unique_variant:"Unique varyantı",aspect:"Legendary Aspect",type:"Kayıtlı eşya türü",slot:"Kayıtlı ekipman yuvası",boss:"Boss / ganimet kaynağı",drop:"Düşme türü",category:"Kayıtlı aspect kategorisi",variant:"Varyant indeksi",stats:"Kayıtlı affix / istatistikler",effect:"Kayıtlı etki",missing:"Mevcut değil",warning:"Yalnızca tarihsel referans. İstatistikler ve etkiler kayıtlı değerlerdir; Sezon 15/16 için doğrulanmamıştır. Eksik detaylar tahmin edilmez. Kaynak dilindeki metin gösterilebilir.",planner:"Planlayıcıyı aç (manuel giriş)"},
 de:{open:"Ausrüstung ansehen",rarity:"Erfasste Seltenheit",unique:"Unique",unique_variant:"Unique-Variante",aspect:"Legendärer Aspekt",type:"Erfasster Gegenstandstyp",slot:"Erfasster Ausrüstungsplatz",boss:"Boss / Beutequelle",drop:"Beuteart",category:"Erfasste Aspektkategorie",variant:"Variantenindex",stats:"Erfasste Affixe / Werte",effect:"Erfasster Effekt",missing:"Nicht verfügbar",warning:"Nur historische Referenz. Werte und Effekte sind gespeichert, aber nicht für Saison 15/16 geprüft. Fehlende Angaben werden nicht abgeleitet. Originalsprachlicher Text kann erscheinen.",planner:"Planer öffnen (manuelle Eingabe)"}
} as const;
export default function EquipmentReferencePanel({entry,locale}:{entry:CatalogEntry;locale:Locale}){
 const d=entry.equipmentReference;if(!entry.reference||!d)return null;
 const c=copy[locale],stats=locale==="tr"&&d.stats.tr.length?d.stats.tr:d.stats.en.length?d.stats.en:d.stats.tr,effect=locale==="tr"?d.effect.tr||d.effect.en:d.effect.en||d.effect.tr;
 const candidate=candidateSlotFamily(entry);
 const candidateLabel={en:"Candidate slot group (unverified)",tr:"Aday yuva grubu (doğrulanmadı)",de:"Mögliche Platzgruppe (ungeprüft)"}[locale];
 const fields:[string,string|number|undefined][]=[[c.rarity,c[d.rarity]],[c.type,d.itemType],[c.slot,d.slot],[candidateLabel,candidate],[c.boss,d.boss],[c.drop,d.dropType],...(d.rarity==="aspect"?[[c.category,d.category] as [string,string|undefined]]:[]),...(d.rarity==="unique_variant"?[[c.variant,d.variantIndex] as [string,number|undefined]]:[])];
 return <details className="mt-3 border-t border-stone-200 pt-3">
 <summary className="cursor-pointer font-semibold text-sm"><Shield size={15} className="inline mr-2"/>{c.open}</summary>
 <div className="mt-3 space-y-3 text-sm">
 <p className="fp-warning text-xs">{c.warning}</p>
 <dl className="grid grid-cols-1 gap-2">{fields.map(([label,value])=><div key={label}><dt className="text-xs text-stone-500">{label}</dt><dd className="font-medium break-words">{value??c.missing}</dd></div>)}</dl>
 <section><h4 className="font-semibold">{c.stats}</h4>{stats.length?<ul className="list-disc pl-4 space-y-1">{stats.map((s,i)=><li key={i} className="break-words">{s}</li>)}</ul>:<p>{c.missing}</p>}</section>
 <section><h4 className="font-semibold">{c.effect}</h4><p className="break-words whitespace-pre-wrap">{effect||c.missing}</p></section>
 <Link className="dd-text-link" href={localizedPath(locale,"forge","planner")}>{c.planner} →</Link>
 </div></details>
}
