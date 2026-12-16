"use client";
import {useState,useRef,useEffect,type PointerEvent} from "react";
import Link from "next/link";
import {ChevronLeft,ChevronRight,ArrowRight} from "lucide-react";
import {localizedPath,universePaths,type Locale} from "@/lib/i18n";
import BrandMark from "./BrandMark";
import Image from "next/image";
const labels={
tr:{region:"Öne çıkanlar",previous:"Önceki banner",next:"Sonraki banner",go:"Banner",wow:"Azeroth’a geri dön",wowBody:"Forever haberleri, raid ve dungeon rehberleri.",wowCta:"Dungeon Rehberleri",realm:"Diyarları Keşfet",realmBody:"Dune, Star Wars, Orta Dünya, Hogwarts ve anime.",realmCta:"Diyarlar",realmLabel:"HİKÂYE VE LORE"},
en:{region:"Featured",previous:"Previous banner",next:"Next banner",go:"Banner",wow:"Return to Azeroth",wowBody:"Forever news, raid and dungeon guides.",wowCta:"Dungeon Guides",realm:"Explore the Realms",realmBody:"Dune, Star Wars, Middle-earth, Hogwarts and anime.",realmCta:"Realms",realmLabel:"STORIES AND LORE"},
de:{region:"Highlights",previous:"Vorheriger Banner",next:"Nächster Banner",go:"Banner",wow:"Zurück nach Azeroth",wowBody:"Forever-Nachrichten, Raid- und Dungeon-Guides.",wowCta:"Dungeon-Guides",realm:"Entdecke die Welten",realmBody:"Dune, Star Wars, Mittelerde, Hogwarts und Anime.",realmCta:"Welten",realmLabel:"GESCHICHTEN UND LORE"}
} as const;
export default function ConceptDCarousel({locale,title,eyebrow,intro,browse}:{locale:Locale;title:string;eyebrow:string;intro:string;browse:string}){
 const t=labels[locale], [position,setPosition]=useState(3),[moving,setMoving]=useState(false),[instant,setInstant]=useState(false);
 const lock=useRef(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null),start=useRef<{x:number;y:number}|null>(null),dragged=useRef(false);
 const slides=[{key:"wow",title:t.wow,kicker:"WORLD OF WARCRAFT FOREVER",body:t.wowBody,cta:t.wowCta,href:localizedPath(locale,"games","hub/world-of-warcraft-forever")+"?view=dungeon-guides#articles",image:"/images/wow-forever-cover.webp"},{key:"brand",title,kicker:eyebrow,body:intro,cta:browse,href:localizedPath(locale,"games"),image:""},{key:"realm",title:t.realm,kicker:t.realmLabel,body:t.realmBody,cta:t.realmCta,href:universePaths[locale],image:"/images/universes/fantastik.webp"}];
 const order=[1,2,0,1,2,0,1],active=order[position];
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 function go(next:number){if(lock.current||next===position)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;lock.current=true;setInstant(reduced);setMoving(!reduced);setPosition(next);
 timer.current=setTimeout(()=>{setMoving(false);setInstant(true);setPosition(next===1?4:next===5?2:next);lock.current=false;},reduced?0:540)}
 function pick(i:number){if(i===active)return;const diff=(i-active+3)%3;go(position+(diff===1?1:-1))}
 function pointerDown(e:PointerEvent<HTMLDivElement>){if(e.button!==0)return;start.current={x:e.clientX,y:e.clientY};dragged.current=false}
 function pointerUp(e:PointerEvent<HTMLDivElement>){const p=start.current;start.current=null;if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){dragged.current=true;go(position+(dx<0?1:-1));setTimeout(()=>{dragged.current=false},300)}}
 return <section className="dd-d-carousel" aria-roledescription="carousel" aria-label={t.region} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(position+(e.key==="ArrowRight"?1:-1))}}}>
 <div className="dd-d-carousel-viewport" onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={()=>{start.current=null}} onClickCapture={e=>{if(dragged.current){e.preventDefault();e.stopPropagation()}}}>
 <div className="dd-d-carousel-fade"><div className={"dd-d-track"+(instant?" instant":"")} style={{"--dd-slide-position":position} as React.CSSProperties}>
 {order.map((id,i)=>{const s=slides[id],selected=i===position;return <article key={i} className={"dd-d-slide "+s.key+(selected?" selected":"")} aria-hidden={!selected} inert={!selected}>
 {s.image&&<div className="dd-d-slide-art"><Image src={s.image} alt="" fill sizes="(max-width:640px) 90vw, 45vw" className="object-cover" draggable={false}/></div>}
 <div className="dd-d-slide-copy"><p className="dd-kicker">{s.kicker}</p>{i===3?<h1>{s.title}</h1>:<h2>{s.title}</h2>}<p className="dd-d-slide-description">{s.body}</p><Link className="dd-button primary" href={s.href}>{s.cta}<ArrowRight size={17}/></Link></div>
 {s.key==="brand"&&<div className="dd-d-brand-art dd-hero-art" aria-hidden="true"><div className="dd-orbit orbit-one"/><div className="dd-orbit orbit-two"/><div className="dd-orbit orbit-three"/><BrandMark className="dd-hero-mark"/></div>}
 </article>})}</div></div>
 <button type="button" className="dd-d-carousel-arrow prev" aria-label={t.previous} disabled={moving} onClick={()=>go(position-1)}><ChevronLeft size={23}/></button>
 <button type="button" className="dd-d-carousel-arrow next" aria-label={t.next} disabled={moving} onClick={()=>go(position+1)}><ChevronRight size={23}/></button>
 </div><div className="dd-d-dots" aria-label={t.region}>{slides.map((s,i)=><button type="button" key={s.key} aria-label={t.go+" "+(i+1)+": "+s.title} aria-current={i===active?"true":undefined} disabled={moving} onClick={()=>pick(i)}><span/></button>)}</div></section>
}
