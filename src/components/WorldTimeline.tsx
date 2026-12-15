"use client";
import {trackEditorial} from "@/lib/editorial-analytics";
import {timelineEvents} from "@/lib/universe-timeline";
import {hogwartsMedia} from "@/lib/hogwarts-media";
import type {Locale} from "@/lib/i18n";
import Link from "next/link";
import {useState,useRef,useEffect} from "react";
import {Clock,Eye,BookOpen} from "lucide-react";
import type {CSSProperties} from "react";

export function SpoilerAlert({locale}:{locale:Locale}){return <span data-spoiler-badge="" title={{tr:"Hikâyenin önemli ayrıntılarını içerir",en:"Contains plot details",de:"Enthält Handlungsdetails"}[locale]} style={{display:"inline-block",fontSize:10,fontWeight:600,lineHeight:1.3,padding:"2px 5px",borderRadius:4,alignSelf:"center",flexShrink:0,width:"fit-content",color:"#ffce9b",background:"#42271e",border:"1px solid #ba7849",whiteSpace:"nowrap"}}>{{tr:"Spoiler içerir",en:"Spoiler alert",de:"Spoilerwarnung"}[locale]}</span>}
const themes:Record<string,string[]>={warcraft:["#e0c17c","#25354b","#141f30"],"lord-of-the-rings":["#d9bd83","#26382e","#111d19"],"harry-potter":["#dec0ff","#3a2b54","#1c162c"],dune:["#edbd83","#553724","#211a16"],"star-wars":["#91c9ff","#233c59","#101c2d"],frieren:["#b5e0d7","#294a49","#142a30"],"black-clover":["#f0a8a5","#512e3b","#281b29"],"delicious-in-dungeon":["#f2ca91","#51432c","#25251b"]};
const fallbackArt:Record<string,string>={warcraft:"/images/wow1.jpeg",dune:"/images/dune/20.webp","star-wars":"/images/universes/star-wars.webp","lord-of-the-rings":"/images/universes/lord-of-the-rings.webp","harry-potter":"/images/universes/harry-potter.webp",frieren:"/images/universes/frieren.svg","black-clover":"/images/universes/black-clover.webp","delicious-in-dungeon":"/images/universes/delicious-in-dungeon.webp"};
export function useDragRail(ref:{current:HTMLElement|null},selection:string|number){
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  let start=0, left=0, pointer=-1, dragged=false;
  const down=(e:PointerEvent)=>{
   dragged=false;
   if(e.pointerType!=="mouse"||e.button!==0||el.scrollWidth<=el.clientWidth)return;
   pointer=e.pointerId;start=e.clientX;left=el.scrollLeft;
  };
  const move=(e:PointerEvent)=>{
   if(pointer!==e.pointerId||!(e.buttons&1))return;
   if(!dragged&&Math.abs(e.clientX-start)<6)return;
   if(!dragged){dragged=true;el.setPointerCapture(pointer);el.style.cursor="grabbing"}
   el.scrollLeft=left+start-e.clientX;
  };
  const finish=(e:PointerEvent)=>{if(e.pointerId===pointer){pointer=-1;el.style.cursor=""}};
  const click=(e:MouseEvent)=>{if(dragged&&e.detail){e.preventDefault();e.stopPropagation();dragged=false}};
  const block=(e:Event)=>e.preventDefault();
  el.addEventListener("pointerdown",down);el.addEventListener("pointermove",move);
  window.addEventListener("pointerup",finish);window.addEventListener("pointercancel",finish);
  el.addEventListener("click",click,true);el.addEventListener("dragstart",block);
  return ()=>{el.removeEventListener("pointerdown",down);el.removeEventListener("pointermove",move);
   window.removeEventListener("pointerup",finish);window.removeEventListener("pointercancel",finish);
   el.removeEventListener("click",click,true);el.removeEventListener("dragstart",block)};
 },[ref]);
 useEffect(()=>{
  const el=ref.current, item=el?.querySelector<HTMLElement>('[aria-current="page"],[aria-pressed="true"]');
  if(!el||!item)return;
  const a=item.getBoundingClientRect(),b=el.getBoundingClientRect();
  el.scrollTo({left:el.scrollLeft+a.left-b.left+(a.width-b.width)/2,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 },[ref,selection]);
}
export default function WorldTimeline({world,locale,rows=[]}:{world:string;locale:Locale;rows?:{href:string;title:string;image?:string}[]}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const events=timelineEvents(world,locale);
 const [index,setIndex]=useState(0),[revealed,setRevealed]=useState<string[]>([]);
 const rail=useRef<HTMLDivElement>(null);
 const active=Math.min(index,Math.max(0,events.length-1));
 useDragRail(rail,world+active);
 if(!events.length)return null;
 const event=events[active],row=event.slug?rows.find(r=>r.href.endsWith("/"+event.slug)):undefined;
 const key=world+":"+event.date+":"+event.title,visible=!event.spoiler||revealed.includes(key);
 const [ink,panel,dark]=themes[world]??themes.dune;
 const fallback=fallbackArt[world]??fallbackArt.dune;
 const heading=world==="lord-of-the-rings"?t("Orta Dünya Kronolojisi","Middle-earth chronology","Chronologie Mittelerdes"):t("Evrenin kronolojisi","Chronology of the universe","Chronologie des Universums");
 const image=world==="harry-potter"&&event.slug==="hogwarts"?hogwartsMedia.greatHall:!event.spoiler&&row?.image?row.image:fallback;
 return <section className="dd-chronicle" style={{"--chronicle-ink":ink,"--chronicle-panel":panel,"--chronicle-dark":dark} as CSSProperties} aria-label={t("Kronoloji","Timeline","Chronologie")}>
 <div className="dd-chronicle-heading"><div><h2><Clock size={30} aria-hidden/> {heading}</h2><p>{world==="lord-of-the-rings"?t("Yaratılıştan Yüzük Savaşı'na uzanan Orta Dünya'nın başlıca dönemleri.","From creation to the War of the Ring, explore the ages of Middle-earth.","Von der Schöpfung bis zum Ringkrieg: die Zeitalter Mittelerdes."):t("Bir dönemi seç, hikâyenin nasıl şekillendiğini keşfet.","Choose an era and discover how the story unfolded.","Wähle eine Epoche und entdecke ihre Geschichte.")}</p></div></div>
 <div className="dd-chronicle-navigation" style={{display:"block",minWidth:0}}>
 <div className="dd-chronicle-rail" ref={rail} style={{width:"100%",overflowX:"auto",userSelect:"none",scrollSnapType:"none",scrollBehavior:"auto",cursor:"grab"}} aria-label={t("Dönemler","Eras","Epochen")}>{events.map((item,i)=><button type="button" key={item.date+item.title} aria-pressed={i===active} className="dd-chronicle-node" onClick={()=>setIndex(i)}><span className="dd-chronicle-dot"/><span className="dd-chronicle-node-title">{item.spoiler&&!revealed.includes(world+":"+item.date+":"+item.title)?t("Gizli olay","Hidden event","Verborgenes Ereignis"):item.title}</span>{item.spoiler&&<SpoilerAlert locale={locale}/>}<span className="dd-chronicle-date">{item.date}</span></button>)}</div>
</div>
 <div className="dd-chronicle-story" key={key} aria-live="polite">
 <div className="dd-chronicle-art" style={{backgroundColor:panel,backgroundImage:"url("+JSON.stringify(image)+")"}} aria-hidden="true"/>
 <div className="dd-chronicle-copy"><div className="dd-chronicle-meta"><span>{event.date}</span>{event.spoiler&&<SpoilerAlert locale={locale}/>}</div><h3>{visible?event.title:t("Spoiler içeren olay","Event contains spoilers","Ereignis enthält Spoiler")}</h3>{visible?<p>{event.body}</p>:<><p>{t("Bu dönem, evrenin tarihini şekillendiren önemli olaylara sahne olur. Hikâyenin ayrıntılarını dilersen açabilirsin.","This era marks important turning points in the history of the universe. Reveal the story if you wish.","Diese Epoche prägt die Geschichte des Universums. Details kannst du bei Bedarf öffnen.")}</p></>}
 <div className="dd-chronicle-actions">{event.spoiler&&<button type="button" className="dd-chronicle-reveal" onClick={()=>{trackEditorial("spoiler_reveal",{universe_id:world,content_id:event.slug??String(active)},1000);setRevealed(old=>visible?old.filter(x=>x!==key):[...old,key])}}><Eye size={17}/>{visible?t("Ayrıntıları gizle","Hide details","Details ausblenden"):t("Olayın ayrıntılarını göster","Reveal event details","Ereignisdetails anzeigen")}</button>}{row&&<Link href={row.href} className="dd-chronicle-more"><BookOpen size={16}/>{t("İlgili makale","Related article","Weiterführender Artikel")}{world==="dune"&&(!event.spoiler||visible)&&" · "+row.title} ↗</Link>}</div></div>
 <div className="dd-chronicle-foot"><span><BookOpen size={17}/><strong>{t("Kaynak","Source","Quelle")}:</strong> {visible?event.source:t("Ayrıntıları açınca görünür","Visible after revealing details","Nach dem Aufdecken sichtbar")}</span><span><Clock size={17}/>{event.date}</span><span>{active+1} / {events.length} {t("dönem","eras","Epochen")}</span></div></div>
 {world==="harry-potter"&&<p className="dd-chronicle-reference"><a href="https://www.hp-lexicon.org/master-timeline/">{t("Tarih referansı: Harry Potter Lexicon","Date reference: Harry Potter Lexicon","Datumsquelle: Harry Potter Lexicon")} ↗</a></p>}</section>
}
