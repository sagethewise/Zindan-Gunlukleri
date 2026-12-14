"use client";
import {timelineEvents} from "@/lib/universe-timeline";
import type {Locale} from "@/lib/i18n";
import Link from "next/link";
import {useState,useRef,useEffect} from "react";
import {ChevronLeft,ChevronRight,Compass,Clock,Eye,BookOpen} from "lucide-react";
import type {CSSProperties} from "react";

const flags:Record<string,string[]>={"lord-of-the-rings":["ring","fellowship","silmarils","beren-luthien","numenor","eregion"],"harry-potter":["cursed-child","trio"],"frieren":["meteor","fern","season-two"],"black-clover":["grimoires","anime"],"delicious-in-dungeon":["ecosystem"],"star-wars":["ahsoka-2","ahsoka","rebels","republic"],"dune":["messiah","children","god-emperor","heretics","chapterhouse","villeneuve","part-three"]};
export function isSpoiler(href:string){const [world,slug]=href.split(/[?#]/)[0].split("/").filter(Boolean).slice(-2);return flags[world]?.includes(slug)??false;}
export function SpoilerAlert({locale}:{locale:Locale}){return <span title={{tr:"Hikâyenin önemli ayrıntılarını içerir",en:"Contains plot details",de:"Enthält Handlungsdetails"}[locale]} style={{display:"inline-block",fontSize:10,fontWeight:600,lineHeight:1.3,padding:"2px 5px",borderRadius:4,alignSelf:"center",flexShrink:0,width:"fit-content",color:"#ffce9b",background:"#42271e",border:"1px solid #ba7849",whiteSpace:"nowrap"}}>Spoiler Alert</span>}
const themes:Record<string,string[]>={"lord-of-the-rings":["#d9bd83","#26382e","#111d19"],"harry-potter":["#dec0ff","#3a2b54","#1c162c"],dune:["#edbd83","#553724","#211a16"],"star-wars":["#91c9ff","#233c59","#101c2d"],frieren:["#b5e0d7","#294a49","#142a30"],"black-clover":["#f0a8a5","#512e3b","#281b29"],"delicious-in-dungeon":["#f2ca91","#51432c","#25251b"]};
const fallbackArt:Record<string,string>={dune:"/images/dune/20.webp","star-wars":"/images/universes/star-wars.webp","lord-of-the-rings":"/images/universes/lord-of-the-rings.webp","harry-potter":"/images/universes/harry-potter.webp",frieren:"/images/universes/frieren.svg","black-clover":"/images/universes/black-clover.webp","delicious-in-dungeon":"/images/universes/delicious-in-dungeon.webp"};
export default function WorldTimeline({world,locale,rows=[]}:{world:string;locale:Locale;rows?:{href:string;title:string;image?:string}[]}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const events=timelineEvents(world,locale);
 const [index,setIndex]=useState(0),[revealed,setRevealed]=useState<string[]>([]);
 const rail=useRef<HTMLDivElement>(null);
 const active=Math.min(index,Math.max(0,events.length-1));
 useEffect(()=>{const el=rail.current;const button=el?.children[active] as HTMLElement|undefined;if(el&&button)el.scrollTo({left:button.offsetLeft-(el.clientWidth-button.clientWidth)/2,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});},[active,world]);
 if(!events.length)return null;
 const event=events[active],row=event.slug?rows.find(r=>r.href.endsWith("/"+event.slug)):undefined;
 const key=world+":"+event.date+":"+event.title,visible=!event.spoiler||revealed.includes(key);
 const [ink,panel,dark]=themes[world]??themes.dune;
 const fallback=fallbackArt[world]??fallbackArt.dune;
 const heading=world==="lord-of-the-rings"?t("Orta Dünya Kronolojisi","Middle-earth chronology","Chronologie Mittelerdes"):t("Evrenin kronolojisi","Chronology of the universe","Chronologie des Universums");
 const image=!event.spoiler&&row?.image?row.image:fallback;
 return <section className="dd-chronicle" style={{"--chronicle-ink":ink,"--chronicle-panel":panel,"--chronicle-dark":dark} as CSSProperties} aria-label={t("Kronoloji","Timeline","Chronologie")}>
 <div className="dd-chronicle-heading"><div><h2><Clock size={30} aria-hidden/> {heading}</h2><p>{world==="lord-of-the-rings"?t("Yaratılıştan Yüzük Savaşı'na uzanan Orta Dünya'nın başlıca dönemleri.","From creation to the War of the Ring, explore the ages of Middle-earth.","Von der Schöpfung bis zum Ringkrieg: die Zeitalter Mittelerdes."):t("Bir dönemi seç, hikâyenin nasıl şekillendiğini keşfet.","Choose an era and discover how the story unfolded.","Wähle eine Epoche und entdecke ihre Geschichte.")}</p></div></div>
 <div className="dd-chronicle-navigation"><button type="button" className="dd-chronicle-arrow" aria-label={t("Önceki dönem","Previous era","Vorherige Epoche")} disabled={active===0} onClick={()=>setIndex(active-1)}><ChevronLeft size={21}/></button>
 <div className="dd-chronicle-rail" ref={rail} aria-label={t("Dönemler","Eras","Epochen")}>{events.map((item,i)=><button type="button" key={item.date+item.title} aria-pressed={i===active} className="dd-chronicle-node" onClick={()=>setIndex(i)}><span className="dd-chronicle-dot"/><span className="dd-chronicle-node-title">{item.title}</span><span className="dd-chronicle-date">{item.date}</span></button>)}</div>
 <button type="button" className="dd-chronicle-arrow" aria-label={t("Sonraki dönem","Next era","Nächste Epoche")} disabled={active===events.length-1} onClick={()=>setIndex(active+1)}><ChevronRight size={21}/></button></div>
 <div className="dd-chronicle-story" key={key} aria-live="polite">
 <div className="dd-chronicle-art" style={{backgroundColor:panel,backgroundImage:"url("+JSON.stringify(image)+"),url("+JSON.stringify(fallback)+")"}} aria-hidden="true"/>
 <div className="dd-chronicle-copy"><div className="dd-chronicle-meta"><span>{event.date}</span>{event.spoiler&&<SpoilerAlert locale={locale}/>}</div><h3>{event.title}</h3>{visible?<p>{event.body}</p>:<><p>{t("Bu dönem, evrenin tarihini şekillendiren önemli olaylara sahne olur. Hikâyenin ayrıntılarını dilersen açabilirsin.","This era marks important turning points in the history of the universe. Reveal the story if you wish.","Diese Epoche prägt die Geschichte des Universums. Details kannst du bei Bedarf öffnen.")}</p></>}
 <div className="dd-chronicle-actions">{event.spoiler&&!visible&&<button type="button" className="dd-chronicle-reveal" onClick={()=>setRevealed(old=>[...old,key])}><Eye size={17}/>{t("Olayın ayrıntılarını göster","Reveal event details","Ereignisdetails anzeigen")}</button>}{row&&<Link href={row.href} className="dd-chronicle-more"><BookOpen size={16}/>{t("İlgili makale","Related article","Weiterführender Artikel")} ↗</Link>}</div></div>
 <div className="dd-chronicle-foot"><span><BookOpen size={17}/><strong>{t("Kaynak","Source","Quelle")}:</strong> {event.source}</span><span><Clock size={17}/>{event.date}</span><span>{active+1} / {events.length} {t("dönem","eras","Epochen")}</span></div></div>
 {world==="harry-potter"&&<p className="dd-chronicle-reference"><a href="https://www.hp-lexicon.org/master-timeline/">{t("Tarih referansı: Harry Potter Lexicon","Date reference: Harry Potter Lexicon","Datumsquelle: Harry Potter Lexicon")} ↗</a></p>}</section>
}
