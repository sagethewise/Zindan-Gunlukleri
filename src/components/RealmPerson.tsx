import CharacterSheetReader from "./CharacterSheetReader";
import {sheetProfile,hasSheetDetails} from "@/lib/character-sheet";
import {portraitFor,protectedPortraitFor} from "@/lib/universe-media";
import Spoiler from "./Spoiler";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import Link from "next/link";
import Image from "next/image";
import type {Locale} from "@/lib/i18n";
import {characters} from "@/lib/realm-characters";
import {characterDepth} from "@/lib/character-depth";
import {CharacterIntro,CharacterStory} from "./CharacterDepth";
import {RealmLabels} from "./RealmLabels";
import s from "./DuneDiscover.module.css";

type Article={slug:string;title:string;href:string;image:string;body:string;more:string};
export default function RealmPerson({world,locale,rows,slug,hub}:{world:string;locale:Locale;rows:Article[];slug:string;hub:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const person=characters(world,locale).find(p=>p.slug===slug);
 const sheet=sheetProfile(world,slug);
 const depth=characterDepth(world,slug,locale);
 if(sheet&&hasSheetDetails(world,slug,locale)){const ids=[...(person?.links??[]),...(person?.read??[])];return <CharacterSheetReader world={world} slug={slug} hub={hub} locale={locale} related={rows.filter(r=>ids.includes(r.slug))} legacy={!person?[]:depth?[person.body]:[person.body,person.more]}>{depth&&<><CharacterIntro depth={depth} locale={locale}/><Spoiler locale={locale} label={t("Hikâyedeki yolu","Path through the story","Weg durch die Geschichte")}><CharacterStory depth={depth} locale={locale}/></Spoiler></>}</CharacterSheetReader>;}
 if(!person)return null;
 const find=(ids:string[])=>ids.flatMap(id=>rows.filter(r=>r.slug===id));
 const protect=isSpoiler(hub+"/"+slug);
 const linked=find(person.links),reading=find(person.read);
 const image=portraitFor(world,slug)??rows.find(r=>r.slug===slug)?.image;
 const protectedPortrait=protectedPortraitFor(world,slug);
 return <div className={"dd-shell dd-editorial-reader "+s.reader}>
 <Link className="dd-text-link" href={hub+"#characters"}>← {t("Karakterler","Characters","Figuren")}</Link>
 <div className={s.profile}><aside className={s.identity}>
 <div className={s.idTop}><div className={s.idPhoto}>{image&&<Image src={image} fill priority sizes="170px" alt="" className="object-cover"/>}</div>
 <div className={s.idFacts}><h1>{sheet?.title??person.title}</h1>{!protect&&<><small>{t("Bağlantı","Connection","Verbindung")}</small><p>{person.affiliation}</p></>}</div></div>
 <div className={s.idBadges}><RealmLabels world={world} locale={locale} section="characters" slug={slug}/>{protect&&<SpoilerAlert locale={locale}/>}</div>
 {!protect&&<div className={s.idLinks}><small>{t("Bağlantılı karakterler","Related characters","Verbundene Figuren")}</small>{linked.map(r=><Link key={r.slug} href={r.href}>{r.title} ↗</Link>)}</div>}
 </aside><div className={"dd-reader-body "+s.bio}><article className="markdown-body">
 {depth&&<CharacterIntro depth={depth} locale={locale}/>}
 {protectedPortrait&&<Spoiler key={slug+"-portrait"} locale={locale} label={t("Spoiler içeren portreyi göster","Reveal spoiler portrait","Spoilerporträt anzeigen")}><div className={s.protectedPortrait}><Image src={protectedPortrait} fill sizes="280px" alt="" className="object-contain"/></div></Spoiler>}
 <Spoiler key={slug} enabled={protect} locale={locale} label={world==="delicious-in-dungeon"&&slug==="character-marcille"?t("İlk sezon sonrası spoiler","Spoilers beyond season one","Spoiler nach Staffel 1"):undefined}>
 {protect&&<strong>{person.affiliation}</strong>}
 <p>{person.body}</p>{person.more&&<><h2>{t("Hikâyedeki yeri","Role in the story","Rolle in der Geschichte")}</h2>{slug==="character-guneyin-kahramani"?<details><summary>{t("İlk sezon sonrası spoiler","Spoilers beyond season one","Spoiler nach Staffel 1")}</summary><p>{person.more}</p></details>:<p>{person.more}</p>}</>}
 {depth&&<CharacterStory depth={depth} locale={locale}/>}
 {protect&&linked.map(r=><p key={r.href}><Link href={r.href}>{r.title} ↗</Link></p>)}
 </Spoiler>
 <h2>{t("Hikâyeyi takip et","Follow the story","Der Geschichte folgen")}</h2>
 {reading.map(r=><details key={r.slug}><summary>{r.title} {isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</summary><p>{r.body}</p><Link className="dd-text-link" href={r.href}>{t("Devamını oku","Read more","Weiterlesen")} ↗</Link></details>)}
 </article></div></div></div>
}