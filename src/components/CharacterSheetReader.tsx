import Link from "next/link";
import Image from "next/image";
import {UserRound} from "lucide-react";
import {sheetProfile} from "@/lib/character-sheet";
import {sheetDetails} from "@/lib/character-sheet-details";
import {portraitFor,protectedPortraitFor,storageImageUrl} from "@/lib/universe-media";
import Spoiler from "./Spoiler";
import {SpoilerAlert} from "./WorldTimeline";
import s from "./DuneDiscover.module.css";
type Related={href:string;title:string};
export default function CharacterSheetReader({world,slug,hub,related=[],legacy=[]}:{world:string;slug:string;hub:string;related?:Related[];legacy?:string[]}){
 const profile=sheetProfile(world,slug),detail=sheetDetails(world,slug);
 if(!profile||!detail)return null;
 const image=portraitFor(world,slug),protectedImage=protectedPortraitFor(world,slug);
 return <div className={"dd-shell dd-editorial-reader "+s.reader}><Link className="dd-text-link" href={hub+"#characters"}>← Karakterler</Link>
 <div className={s.profile}><aside className={s.identity}><div className={s.idTop}><div className={s.idPhoto}>{image?<Image src={image} fill priority sizes="170px" alt="" style={{objectFit:"contain"}}/>:<div style={{display:"grid",placeItems:"center",height:"100%",color:"#c4b6a1"}}><UserRound size={48} aria-hidden/></div>}</div><div className={s.idFacts}><h1>{profile.title}</h1><p>{profile.summary}</p></div></div>
 <div className={s.idBadges}><SpoilerAlert locale="tr"/></div></aside>
 <div className={"dd-reader-body "+s.bio}><article className="markdown-body">
 <h2>Genel bakış</h2><p>{profile.summary}</p>
 {protectedImage&&<Spoiler label="Spoiler içeren portre"><div className={s.protectedPortrait}><Image src={protectedImage} fill sizes="280px" alt="" className="object-contain"/></div></Spoiler>}
 <Spoiler label="Karakterin konumu ve hikâye ayrıntıları"><p>{detail.role}</p><p>{detail.general}</p><h2>Öne çıkan nüanslar</h2><p>{detail.nuances}</p></Spoiler>
 <Spoiler label={detail.sourceSpoiler?"İleri safha bilgileri":"Ek kanonik not · Spoiler içerir"}><p>{detail.note}</p></Spoiler>
 {detail.variants.length>0&&<Spoiler label="Alternatif kimlikler ve portreler">{detail.variants.map(v=><section key={v.n}><h2>{v.title}</h2>{v.portrait&&<div className={s.protectedPortrait}><Image src={storageImageUrl(v.portrait)} fill sizes="280px" alt="" className="object-contain"/></div>}<p>{v.general}</p><p>{v.nuances}</p><p>{v.note}</p></section>)}</Spoiler>}
 {legacy.some(Boolean)&&<Spoiler label="Önceki editoryal notlar">{legacy.filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</Spoiler>}
 {related.length>0&&<Spoiler label="Bağlantılı karakterler ve okumalar">{related.map(r=><p key={r.href}><Link href={r.href}>{r.title} ↗</Link></p>)}</Spoiler>}
 </article></div></div></div>
}
