import Link from "next/link";
import Image from "next/image";
import {UserRound} from "lucide-react";
import {sheetProfile,shortCharacterSummary,characterDisplayTitle} from "@/lib/character-sheet";
import {sheetDetails} from "@/lib/character-sheet-details";
import {portraitFor,protectedPortraitFor,storageImageUrl} from "@/lib/universe-media";
import type {ReactNode} from "react";
import type {Locale} from "@/lib/i18n";
import Spoiler from "./Spoiler";
import {SpoilerAlert} from "./WorldTimeline";
import s from "./DuneDiscover.module.css";
type Related={href:string;title:string};
export default function CharacterSheetReader({world,slug,hub,locale="tr",related=[],legacy=[],children}:{world:string;slug:string;hub:string;locale?:Locale;related?:Related[];legacy?:string[];children?:ReactNode}){
 const profile=sheetProfile(world,slug),detail=sheetDetails(world,slug,locale);
 if(!profile||!detail)return null;
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const image=portraitFor(world,slug),protectedImage=protectedPortraitFor(world,slug),summary=shortCharacterSummary(world,slug,locale);
 return <div className={"dd-shell dd-editorial-reader "+s.reader+" "+s.characterReader}><Link className="dd-text-link" href={hub+"#characters"}>← {t("Karakterler","Characters","Figuren")}</Link>
 <div className={s.profile}><aside className={s.identity}><div className={s.idTop}><div className={s.idPhoto}>{image?<Image src={image} fill priority sizes="(max-width: 767px) 140px, 180px" alt="" style={{objectFit:"contain"}}/>:<div style={{display:"grid",placeItems:"center",height:"100%",color:"#c4b6a1"}}><UserRound size={48} aria-hidden/></div>}</div><div className={s.idFacts}><h1>{characterDisplayTitle(world,slug,locale)??profile.title}</h1><p>{summary}</p></div></div>
 <div className={s.idBadges}><SpoilerAlert locale={locale}/></div></aside>
 <div className={"dd-reader-body "+s.bio}><article className="markdown-body">
 {legacy.some(Boolean)&&<section className={s.characterIntroduction}><h2>{t("Karakter tanıtımı","Character introduction","Figurenvorstellung")}</h2>{legacy.filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</section>}
 <h2>{t("Genel bakış","Overview","Überblick")}</h2><p>{summary}</p>
 {children}
 {protectedImage&&<Spoiler locale={locale} label={t("Spoiler içeren portre","Portrait contains spoilers","Porträt enthält Spoiler")}><div className={s.protectedPortrait}><Image src={protectedImage} fill sizes="280px" alt="" className="object-contain"/></div></Spoiler>}
 <Spoiler locale={locale} label={t("Karakterin konumu ve hikâye ayrıntıları","Character background and story details","Hintergrund und Handlungsdetails")}><p>{detail.role}</p><p>{detail.general}</p><h2>{t("Öne çıkan nüanslar","Key details","Wichtige Einzelheiten")}</h2><p>{detail.nuances}</p></Spoiler>
 <Spoiler locale={locale} label={detail.sourceSpoiler?t("İleri safha bilgileri","Later story details","Spätere Handlungsdetails"):t("Ek kanonik not · Spoiler içerir","Additional canon note · Spoilers","Ergänzende Kanonnotiz · Spoiler")}><p>{detail.note}</p></Spoiler>
 {detail.variants.length>0&&<Spoiler locale={locale} label={t("Alternatif kimlikler ve portreler","Alternative identities and portraits","Alternative Identitäten und Porträts")}>{detail.variants.map(v=><section key={v.n}><h2>{v.title}</h2>{v.portrait&&<div className={s.protectedPortrait}><Image src={storageImageUrl(v.portrait)} fill sizes="280px" alt="" className="object-contain"/></div>}<p>{v.role}</p><p>{v.general}</p><p>{v.nuances}</p><p>{v.note}</p></section>)}</Spoiler>}
 
 {related.length>0&&<Spoiler locale={locale} label={t("Bağlantılı karakterler ve okumalar","Related characters and reading","Verwandte Figuren und Lektüre")}>{related.map(r=><p key={r.href}><Link href={r.href}>{r.title} ↗</Link></p>)}</Spoiler>}
 </article></div></div></div>
}
