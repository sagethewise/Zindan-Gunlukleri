import Link from "next/link";
import type {Locale} from "@/lib/i18n";
import {duneScreenRoles} from "./DuneScreen";
import {duneCharacterCopy} from "@/lib/dune-character-copy";
import Spoiler from "./Spoiler";

/** Spoiler-free facts readers search for: who the character is and who plays them. */
export default function DuneCharacterFacts({slug,name,locale,hub}:{slug:string;name:string;locale:Locale;hub:string}){
 const roles=duneScreenRoles(slug),t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],copy=Object.hasOwn(duneCharacterCopy,slug)?duneCharacterCopy[slug][locale]:undefined;
 if(!roles.length&&!copy)return null;
 return <>
 {copy&&<><h2>{copy.who[0]}</h2><p>{copy.who[1]}</p><h2>{copy.factsTitle}</h2><ul>{copy.facts.map(([k,v])=><li key={k}><strong>{k}:</strong> {v}</li>)}</ul>{copy.questions.map(([q,a])=><section key={q}><h2>{q}</h2><p>{a}</p></section>)}</>}
 {roles.length>0&&<><h2>{t(name+": Film ve dizilerdeki oyuncular",name+" on screen: The actors",name+" in Film und Serie: Die Besetzung")}</h2><ul>{roles.map(r=><li key={r.title}><strong>{r.title}:</strong> {r.actor}</li>)}</ul></>}
 {copy?.spoilers.map(([label,paragraphs])=><Spoiler key={label} locale={locale} label={label}>{paragraphs.map(p=><p key={p}>{p}</p>)}</Spoiler>)}
 {copy?.more&&<p><Link href={hub+"/"+copy.more[0]}>{copy.more[1]} ↗</Link></p>}
 </>;
}
