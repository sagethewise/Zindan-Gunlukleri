"use client";
import {useEffect,useRef} from "react";
import {ChevronDown, Feather, Leaf, ScrollText, Orbit, Sun, Swords, Clover, CookingPot, Sparkles} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import {middleEarthPack} from "@/lib/middle-earth-pack";
import {hogwartsHub} from "@/lib/hogwarts-content";
import {worldNotes} from "@/lib/world-notes";
import s from "./RealmArchive.module.css";

const hp={
 tr:hogwartsHub,
 en:{heading:"Hogwarts, wandlore and ancient history",intro:["Alongside the Muggle world lies a hidden realm of magic, reached through concealed entrances and extraordinary journeys. Beyond the adventures of a wizarding school lie a thousand years of Hogwarts history, the laws of magic and the conflicts that have shaped wizarding society.","From the intricate loyalties of wands to the Ministry of Magic, magical creatures and ancient legends, this archive explores the geography, magic and history of the Wizarding World."],facts:[["Genre","Urban fantasy, high fantasy, mystery and adventure"],["Central conflict","Wizarding wars and the struggle against blood-purity ideology"],["Magic","Wandlore, spoken and non-verbal spells, potions, transfiguration and the Dark Arts"],["Principal locations","Hogwarts, Diagon Alley, Hogsmeade, Ministry of Magic, Azkaban, Godric’s Hollow"],["Peoples and creatures","Witches and wizards, Muggles, house-elves, goblins, centaurs, giants and Dementors"],["Institutions","Ministry of Magic, Hogwarts and wizarding organisations"]]},
 de:{heading:"Hogwarts, Zauberstabkunde und alte Geschichte",intro:["Neben der Welt der Muggel liegt ein verborgenes Reich der Magie, erreichbar durch geheime Eingänge und ungewöhnliche Wege. Hinter den Abenteuern an einer Zauberschule stehen tausend Jahre Hogwarts-Geschichte, die Gesetze der Magie und die Konflikte der Zauberergesellschaft.","Von der eigenwilligen Treue der Zauberstäbe über das Zaubereiministerium bis zu magischen Geschöpfen und alten Legenden erschließt dieses Archiv die Geografie, Magie und Geschichte der Zauberwelt."],facts:[["Genre","Urban Fantasy, High Fantasy, Mystery und Abenteuer"],["Zentraler Konflikt","Zaubererkriege und Widerstand gegen die Ideologie der Reinblütigkeit"],["Magie","Zauberstabkunde, gesprochene und ungesprochene Zauber, Zaubertränke, Verwandlung und Dunkle Künste"],["Schauplätze","Hogwarts, Winkelgasse, Hogsmeade, Zaubereiministerium, Askaban, Godric’s Hollow"],["Völker und Wesen","Hexen und Zauberer, Muggel, Hauselfen, Kobolde, Zentauren, Riesen und Dementoren"],["Institutionen","Zaubereiministerium, Hogwarts und Organisationen der Zauberwelt"]]}
};
export default function RealmArchive({world,locale,content,game=false}:{world:string;locale:Locale;content?:{heading:string;intro:string[];facts:string[][];notes?:string[]};game?:boolean}){
 const middle=world==="lord-of-the-rings";
 const data=content??(middle?middleEarthPack(locale).hub:hp[locale]);
 const hogwarts=world==="harry-potter";
 const notes=content?.notes??worldNotes(world,locale);
 const factsRef=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{if(hogwarts&&factsRef.current)factsRef.current.open=!window.matchMedia("(max-width:767px)").matches},[hogwarts]);
 const Icon=world==="dune"?Sun:world==="star-wars"?Orbit:world==="warcraft"?Swords:world==="black-clover"?Clover:world==="delicious-in-dungeon"?CookingPot:world==="frieren"?Sparkles:ScrollText;
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <section className={s.archive} data-theme={middle?"middle-earth":hogwarts?"hogwarts":"generic"} aria-labelledby="archive-heading">
 <div className={s.glass}>
 <header className={s.header}>
 <span className={s.eyebrow}>{middle?t("Kadim çağların kayıtları","Chronicles of the ancient ages","Chroniken der alten Zeitalter"):hogwarts?t("Büyücülük arşivleri","Wizarding archives","Archive der Zauberwelt"):game?t("Oyunu tanı","About the game","Über das Spiel"):t("Diyarın kayıtları","World archives","Chroniken der Welt")}</span>
 <h2 id="archive-heading">{data.heading}</h2>
 <div className={s.ornament} aria-hidden="true"><span/>{middle?<Leaf size={18} strokeWidth={1.5}/>:hogwarts?<Feather size={21} strokeWidth={1.35}/>:<Icon size={18} strokeWidth={1.35}/>}<span/></div>
 </header>
 <details ref={factsRef} className={s.facts} open>
 <summary><ScrollText size={19} aria-hidden/><strong>{game?t("Oyun künyesi","Game at a glance","Das Spiel im Überblick"):t("Diyar künyesi","World at a glance","Die Welt im Überblick")}</strong><ChevronDown size={19} className={s.chevron} aria-hidden/></summary>
 <dl>{data.facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
 </details>
 {notes.length>0&&<div className={s.notes}><h3>{t("Spoilersız kısa notlar","Good to know, spoiler-free","Gut zu wissen, ohne Spoiler")}</h3><ul>{notes.map(n=><li key={n}>{n}</li>)}</ul></div>}
 <div className={s.intro}>{data.intro.map((p,i)=><p key={i}>{p.split("*").map((part,j)=>j%2?<em key={j}>{part}</em>:part)}</p>)}</div>
 </div>
 </section>;
}
