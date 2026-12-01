"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {Database,Shield,Swords,Network,Gem,ScrollText,Globe,Search,ArrowUpRight} from "lucide-react";
import {groups,allKinds,filterCatalog,catalogCounts,defaultFilter,type Group,type CatalogEntry,type CatalogFilter} from "@/lib/forge-catalog";
import {catalogCopy,groupLabel,kindLabel} from "@/lib/forge-catalog-copy";
import {localizedPath,type Locale} from "@/lib/i18n";
import {plannerClasses} from "@/lib/forge-planner";
import {forgeCopy} from "@/lib/forge-copy";
import {matchesRecordedEquipment,slotFamilies} from "@/lib/forge-equipment-compatibility";
import EquipmentReferencePanel from "./EquipmentReferencePanel";
import SkillReferencePanel from "./SkillReferencePanel";
import {skillClassCounts} from "@/lib/forge-skill-reference";
const compatibilityCopy={
 en:{type:"Recorded equipment type",family:"Candidate slot family",affix:"Search recorded affix…",aspect:"Recorded aspect category",note:"Historical reference filters only; recorded types and candidate slot families may be incorrect. No class, weapon-hand or aspect eligibility is confirmed.",families:["Helm","Chest","Gloves","Pants","Boots","Amulet","Ring","Weapon","Offhand"]},
 tr:{type:"Kayıtlı ekipman türü",family:"Aday ekipman yuvası grubu",affix:"Kayıtlı affix ara…",aspect:"Kayıtlı aspect kategorisi",note:"Yalnızca tarihsel referans filtreleri; kayıtlı türler ve aday yuva grupları hatalı olabilir. Sınıf, silah eli veya aspect uygunluğu doğrulanmamıştır.",families:["Miğfer","Göğüs","Eldiven","Pantolon","Çizme","Kolye","Yüzük","Silah","Yan el"]},
 de:{type:"Erfasster Ausrüstungstyp",family:"Mögliche Platzgruppe",affix:"Erfassten Affix suchen…",aspect:"Erfasste Aspektkategorie",note:"Nur historische Referenzfilter; erfasste Typen und mögliche Platzgruppen können falsch sein. Keine Klassen-, Waffenhand- oder Aspekt-Eignung bestätigt.",families:["Helm","Brust","Handschuhe","Hose","Stiefel","Amulett","Ring","Waffe","Nebenhand"]}
} as const;
const icons={equipment:Shield,skills:Swords,paragon:Network,runes:Gem,systems:ScrollText,world:Globe};
export default function ForgeDatabase({locale,entries,previewUnavailable=false}:{locale:Locale;entries:CatalogEntry[];previewUnavailable?:boolean}){
 const previewCopy={tr:{label:"Önizleme · tarihsel referans",notice:"Mevcut referans adları aranabilir. Sezon/yama, çeviri ve yayın doğrulaması yapılmamıştır; kaynak dilindeki adlar gösterilebilir. Bunlar güncel Sezon 15/16 verisi değildir.",total:"Aranabilir kayıt",unavailable:"Bazı referans kaynakları yüklenemedi.",unknown:"Yama doğrulanmadı"},en:{label:"Preview · historical reference",notice:"Existing reference names are searchable. Season/patch, translation and publication have not been verified; original-language names may appear. These are not current Season 15/16 records.",total:"Searchable records",unavailable:"Some reference sources could not be loaded.",unknown:"Patch unverified"},de:{label:"Vorschau · historische Referenz",notice:"Vorhandene Referenznamen sind durchsuchbar. Saison/Patch, Übersetzung und Veröffentlichung sind nicht geprüft; Originalnamen können erscheinen. Keine aktuellen Saison-15/16-Daten.",total:"Durchsuchbare Einträge",unavailable:"Einige Referenzquellen konnten nicht geladen werden.",unknown:"Patch ungeprüft"}}[locale];
 const ec=compatibilityCopy[locale];
 const c=catalogCopy[locale], [filter,setFilter]=useState<CatalogFilter>(defaultFilter),[page,setPage]=useState(1);
 const update=(delta:Partial<CatalogFilter>)=>{setFilter(f=>({...f,...delta}));setPage(1)};
 const visible=useMemo(()=>entries.filter(e=>!!e.texts[locale]),[entries,locale]);
 const hasReferences=visible.some(e=>e.reference);
 const counts=useMemo(()=>catalogCounts(entries,locale),[entries,locale]);
 const results=useMemo(()=>filterCatalog(entries,locale,filter).filter(e=>matchesRecordedEquipment(e,filter)),[entries,locale,filter]);
 const equipmentTypes=Array.from(new Set(visible.flatMap(e=>e.equipmentReference?.itemType?[e.equipmentReference.itemType]:[]))).sort();
 const aspectCategories=Array.from(new Set(visible.flatMap(e=>e.equipmentReference?.category?[e.equipmentReference.category]:[]))).sort();
 const clearEquipment={equipmentType:"",slotFamily:"",affixQuery:"",aspectCategory:""};
 const skillCounts=useMemo(()=>skillClassCounts(visible,plannerClasses),[visible]);
 const skillCopy={en:{coverage:"Skill reference coverage",note:"Counts are existing historical skill records, not complete class trees. Zero means no records in this preview source."},tr:{coverage:"Yetenek referans kapsamı",note:"Sayılar mevcut tarihsel kayıtlardır; tam sınıf ağacı değildir. Sıfır, bu önizleme kaynağında kayıt olmadığını gösterir."},de:{coverage:"Fertigkeitsreferenzen",note:"Anzahl historischer Einträge, keine vollständigen Klassenbäume. Null bedeutet keine Einträge in dieser Vorschauquelle."}}[locale];
 const kinds=filter.group==="all"?allKinds:groups[filter.group];
 const classes=filter.group==="skills"&&hasReferences?[...plannerClasses]:Array.from(new Set(visible.flatMap(e=>e.classKey?[e.classKey]:[]))).sort();
 const patches=Array.from(new Set(visible.map(e=>e.patch))).sort();
 const className=(k:string)=>{const i=plannerClasses.indexOf(k as typeof plannerClasses[number]);return i<0?k:forgeCopy[locale].classes[i]};
 const totalPages=Math.max(1,Math.ceil(results.length/24));
 return <div className="dd-shell fc">
 <Link href={localizedPath(locale,"forge")} className="dd-text-link">← {c.back}</Link>
 <section className="dd-page-head fc-head"><div><p className="dd-kicker">DIABLO IV / DUNGEON DIARIES</p><h1>{c.title}</h1><p>{c.intro}</p></div><Link href={localizedPath(locale,"forge","planner")} className="dd-button secondary">{c.planner}<ArrowUpRight size={16}/></Link></section>
 {hasReferences&&<div className="fp-warning fc-notice"><Shield size={20}/><div><strong>{previewCopy.label}</strong><p>{previewCopy.notice}</p></div></div>}
 {previewUnavailable&&<p role="status" className="fp-warning">{previewCopy.unavailable}</p>}
 {!visible.length&&<div className="fp-warning fc-notice"><Shield size={20}/><div><strong>{c.status}</strong><p>{c.statusBody}</p></div></div>}
 <div className="fc-stats"><div><strong>{visible.length}</strong><span>{hasReferences?previewCopy.total:c.total}</span></div><div><strong>{Object.keys(groups).length}</strong><span>{c.sections}</span></div><div><strong>{allKinds.length}</strong><span>{c.types}</span></div></div>
 <div className="fc-layout"><aside className="fp-sidebar fc-nav"><h2>{c.sections}</h2><button type="button" aria-pressed={filter.group==="all"} onClick={()=>update({group:"all",kind:"all",...clearEquipment})}><Database size={18}/><span>{c.all}</span><small>{visible.length}</small></button>{(Object.keys(groups) as Group[]).map(g=>{const Icon=icons[g];return <button type="button" key={g} aria-pressed={filter.group===g} onClick={()=>update({group:g,kind:"all",...clearEquipment})}><Icon size={18}/><span>{groupLabel(g,locale)}</span><small>{counts[g]}</small></button>})}</aside>
 <section className="fp-workspace fc-workspace"><h2>{filter.group==="all"?c.title:groupLabel(filter.group,locale)}</h2>
 <div className="fc-filter"><label className="fp-field fc-search"><span>{c.search}</span><div><Search size={17}/><input value={filter.query} onChange={e=>update({query:e.target.value})} placeholder={c.search}/></div></label>
 <label className="fp-field"><span>{c.type}</span><select value={filter.kind} onChange={e=>update({kind:e.target.value as CatalogFilter["kind"]})}><option value="all">{c.all}</option>{kinds.map(k=><option key={k} value={k}>{kindLabel(k,locale)}</option>)}</select></label>
 <label className="fp-field"><span>{c.patch}</span><select value={filter.patch} onChange={e=>update({patch:e.target.value})}><option value="">{c.all}</option>{patches.map(p=><option key={p} value={p}>{p==="Unverified"?previewCopy.unknown:p}</option>)}</select></label>
 <label className="fp-field"><span>{c.channel}</span><select value={filter.channel} onChange={e=>update({channel:e.target.value})}><option value="">{c.all}</option>{(["live","ptr","historical"] as const).map(ch=><option key={ch} value={ch}>{c[ch]}</option>)}</select></label>
 <label className="fp-field"><span>{c.class}</span><select value={filter.classKey} onChange={e=>update({classKey:e.target.value})}><option value="">{c.all}</option>{classes.map(k=><option key={k} value={k}>{className(k)}</option>)}</select></label></div>
 {hasReferences&&filter.group==="equipment"&&<div className="mb-4"><p className="text-sm fp-warning mb-2">{ec.note}</p><div className="fc-filter">
 <label className="fp-field"><span>{ec.type}</span><select value={filter.equipmentType??""} onChange={e=>update({equipmentType:e.target.value})}><option value="">{c.all}</option>{equipmentTypes.map(t=><option key={t}>{t}</option>)}</select></label>
 <label className="fp-field"><span>{ec.family}</span><select value={filter.slotFamily??""} onChange={e=>update({slotFamily:e.target.value})}><option value="">{c.all}</option>{slotFamilies.map((s,i)=><option key={s} value={s}>{ec.families[i]}</option>)}</select></label>
 <label className="fp-field"><span>{ec.affix}</span><input value={filter.affixQuery??""} onChange={e=>update({affixQuery:e.target.value})} placeholder={ec.affix}/></label>
 <label className="fp-field"><span>{ec.aspect}</span><select value={filter.aspectCategory??""} onChange={e=>update({aspectCategory:e.target.value})}><option value="">{c.all}</option>{aspectCategories.map(t=><option key={t}>{t}</option>)}</select></label>
 </div></div>}
 {hasReferences&&filter.group==="skills"&&<section className="mb-4"><h3 className="font-semibold mb-1">{skillCopy.coverage}</h3><p className="text-sm mb-3">{skillCopy.note}</p><div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{plannerClasses.map(key=><button type="button" key={key} aria-pressed={filter.classKey===key} className={filter.classKey===key?"dd-button primary":"dd-button secondary"} onClick={()=>update({classKey:filter.classKey===key?"":key})}>{className(key)} · {skillCounts[key]}</button>)}</div></section>}
 <div className="fc-result-head"><span role="status">{results.length} {c.results}</span><button type="button" className="dd-text-link" onClick={()=>{setFilter(defaultFilter);setPage(1)}}>{c.reset}</button></div>
 {results.length?<><div className="fc-results">{results.slice((page-1)*24,page*24).map(e=>{const t=e.texts[locale]!;return <article key={e.id} className="fp-card"><p className="dd-kicker">{kindLabel(e.kind,locale)} · {e.reference?previewCopy.unknown:e.patch} · {c[e.channel]}</p><h3>{t.name}</h3><p>{t.description}</p><small>{e.classKey?className(e.classKey):c.shared}</small>{e.reference?<><small>{previewCopy.label}</small><small>{c.source}: {e.source.name}</small></>:<><small>{c.source}: <a className="dd-text-link" href={e.source.url} target="_blank" rel="noreferrer">{e.source.name}</a></small><small>{c.review}: {e.source.reviewedDate}</small></>}<EquipmentReferencePanel entry={e} locale={locale}/><SkillReferencePanel entry={e} locale={locale}/></article>})}</div><div className="fc-pagination"><button className="dd-button secondary" disabled={page===1} onClick={()=>setPage(p=>p-1)}>{c.prev}</button><span>{c.page} {page}/{totalPages}</span><button className="dd-button secondary" disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)}>{c.next}</button></div></>:<div className="fc-empty"><Database size={38}/><h3>{visible.length?c.empty:c.pending}</h3>{!visible.length&&<p>{c.pendingBody}</p>}</div>}
 <div className="fc-schema"><h3>{c.schema}</h3><div>{kinds.map(k=><span key={k}>{kindLabel(k,locale)}</span>)}</div></div>
 </section></div></div>
}
