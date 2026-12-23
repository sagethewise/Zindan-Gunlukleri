import Link from "next/link";
import type {Locale} from "@/lib/i18n";
import {duneScreenRoles} from "./DuneScreen";
import Spoiler from "./Spoiler";

const stilgar={
 tr:{who:"Stilgar kimdir?",whoText:"Stilgar, Arrakis’teki Fremen yerleşimlerinden Sietch Tabr’ın naibi, yani lideridir. Halkının suyundan, güvenliğinden ve kurallarından sorumludur. Paul Atreides ile Leydi Jessica çöle sığındığında onları topluluğuna kabul eden de odur.",naib:"Naib ne demek?",naibText:"Naib, bir Fremen topluluğunun lideridir. Bu görev soydan gelmez; topluluğun lidere duyduğu güvene ve onu koruyabilmesine dayanır.",label:"Stilgar’a Dune: Part Three’de ne oluyor? · Spoiler",fate:"Filmin başında Stilgar, Muad’Dib adına yürütülen savaşlarda Fremenlere komuta eder. Sonrasında geri çekilmiş bir hayat sürer. Şekil değiştiren Scytale onun kılığına girer ve Paul’ü tuzağa çekmek için bu kimliği kullanır. Stilgar filmin sonunda hayattadır ve Paul’ün geride iki çocuk bıraktığını öğrenir.",review:"Dune: Part Three: İlk eleştiriler ve puanlar"},
 en:{who:"Who is Stilgar?",whoText:"Stilgar is the Naib, or leader, of Sietch Tabr, a Fremen community on Arrakis. He answers for its water, safety and laws. When Paul Atreides and Lady Jessica flee into the desert, he is the one who takes them in.",naib:"What does Naib mean?",naibText:"A Naib leads a Fremen community. The position is not inherited; it rests on the trust of the people and the ability to protect them.",label:"What happens to Stilgar in Dune: Part Three? · Spoilers",fate:"As the film opens, Stilgar commands Fremen forces in the wars fought in Muad’Dib’s name. Later he lives in retirement. The shapeshifter Scytale takes on his appearance and uses it to lure Paul into a trap. Stilgar is alive at the end and learns that Paul has left two children behind.",review:"Dune: Part Three: First reviews and scores"},
 de:{who:"Wer ist Stilgar?",whoText:"Stilgar ist der Naib, also der Anführer, von Sietch Tabr, einer Gemeinschaft der Fremen auf Arrakis. Er ist für Wasser, Sicherheit und Regeln seiner Leute verantwortlich. Als Paul Atreides und Lady Jessica in die Wüste fliehen, nimmt er sie auf.",naib:"Was bedeutet Naib?",naibText:"Ein Naib führt eine Gemeinschaft der Fremen. Das Amt wird nicht vererbt, sondern beruht auf dem Vertrauen der Menschen und der Fähigkeit, sie zu schützen.",label:"Was passiert mit Stilgar in Dune: Part Three? · Spoiler",fate:"Zu Beginn des Films befehligt Stilgar Fremen in den Kriegen, die im Namen von Muad’Dib geführt werden. Später lebt er zurückgezogen. Der Gestaltwandler Scytale nimmt sein Aussehen an und lockt Paul damit in eine Falle. Stilgar ist am Ende am Leben und erfährt, dass Paul zwei Kinder hinterlassen hat.",review:"Dune: Part Three: Erste Kritiken und Wertungen"},
} as const;

/** Spoiler-free facts readers search for: who the character is and who plays them. */
export default function DuneCharacterFacts({slug,name,locale,hub}:{slug:string;name:string;locale:Locale;hub:string}){
 const roles=duneScreenRoles(slug),t=(tr:string,en:string,de:string)=>({tr,en,de})[locale],copy=slug==="stilgar"?stilgar[locale]:undefined;
 if(!roles.length&&!copy)return null;
 return <>
 {copy&&<><h2>{copy.who}</h2><p>{copy.whoText}</p><h2>{copy.naib}</h2><p>{copy.naibText}</p></>}
 {roles.length>0&&<><h2>{t(name+": Film ve dizilerdeki oyuncular",name+" on screen: The actors",name+" in Film und Serie: Die Besetzung")}</h2><ul>{roles.map(r=><li key={r.title}><strong>{r.title}:</strong> {r.actor}</li>)}</ul></>}
 {copy&&<><Spoiler locale={locale} label={copy.label}><p>{copy.fate}</p></Spoiler><p><Link href={hub+"/dune-part-three-first-reviews"}>{copy.review} ↗</Link></p></>}
 </>;
}
