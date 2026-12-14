"use client";
import styles from "./DuneDiscover.module.css";
import StarDiscover from "./StarDiscover";
import WorldTimeline, {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";

import {useState,useEffect,useRef,useId,useLayoutEffect,useCallback} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {Users,Tv,Clapperboard,Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2,ChevronLeft,ChevronRight,Search,ArrowUpRight} from "lucide-react";
import Discover from "./DuneDiscover";
import type {Locale} from "@/lib/i18n";

type Row={title:string;body:string;group:number;id:number;href:string;image:string};
export default function DuneTabs({locale,labels,keysList,rows,star=false,guide}:{guide?:{name:string;intro:string};star?:boolean;locale:Locale;labels:string[];keysList:string[];rows:Row[]}){
 const icons=guide?[Compass,ScrollText,Users,BookOpen,keysList[4]==="games"?Gamepad2:Film,ScrollText,Newspaper]:star?[Compass,Newspaper,ScrollText,BookOpen,Film,Tv,Clapperboard,Gamepad2]:[Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2];
 const Overview=star?StarDiscover:Discover;
 const [index,set]=useState(0),[q,search]=useState(""),[sort,order]=useState("default");
 const nav=useRef<HTMLElement>(null);
 const [edges,change]=useState([false,false]);
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const placeholder=t("Başlık veya konuda ara...","Search titles or topics…","Titel oder Thema suchen…");
 const reset=()=>{search("");order("default")};
 useEffect(()=>{
  const sync=()=>{set(Math.max(0,keysList.indexOf(location.hash.slice(1))));reset()};
  sync();window.addEventListener("hashchange",sync);
  return ()=>window.removeEventListener("hashchange",sync);
 },[keysList]);
 useEffect(()=>{
  const el=nav.current;if(!el)return;
  const refresh=()=>change([el.scrollLeft>1,el.scrollLeft+el.clientWidth<el.scrollWidth-1]);
  const active=el.children[index] as HTMLElement;
  if(active){
   const box=active.getBoundingClientRect(),rail=el.getBoundingClientRect();
   if(box.left<rail.left||box.right>rail.right)el.scrollLeft+=box.left-rail.left-(rail.width-box.width)/2;
  }
  refresh();const watcher=new ResizeObserver(refresh);watcher.observe(el);
  el.addEventListener("scroll",refresh);
  return ()=>{watcher.disconnect();el.removeEventListener("scroll",refresh)};
 },[index]);
 const move=(dir:number)=>nav.current?.scrollBy({left:dir*240,behavior:"smooth"});
 const discover=star||guide?labels[0]:t("Evreni Keşfet","Explore Dune","Dune entdecken");
 const pool=rows.filter(r=>!index||r.group===index);
 const normalize=(s:string)=>s.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
 const matches=pool.filter(r=>normalize(r.title+" "+r.body+" "+labels[r.group]).includes(normalize(q.trim())));
 if(sort!=="default")matches.sort((a,b)=>(sort==="az"?1:-1)*a.title.localeCompare(b.title,locale));
 const date=new Date("2026-12-14T12:00:00Z").toLocaleDateString(locale,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
 return <section id="articles" style={{scrollMarginTop:110}} className={"dd-section dd-content-catalog dd-warcraft-catalog "+styles.cinematicCatalog} aria-label={guide?.name??(star?"Star Wars":"Dune")}>
 <div className="dd-section-head" hidden={!index}><h2>{index?labels[index]:discover}</h2>{index>0&&<span className="dd-kicker" aria-live="polite">{matches.length} / {pool.length} {t("İçerik","Articles","Beiträge")}</span>}</div>
 <div className="dd-tabrail">
 <button type="button" className="dd-tabrail-arrow" aria-label={t("Önceki sekmeler","Previous tabs","Vorherige Tabs")} disabled={!edges[0]} onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
 <nav ref={nav} className="dd-content-switch dd-wow-scrollnav" aria-label={guide?.name??(star?"Star Wars":"Dune")}>
 {labels.map((label,i)=>{const Icon=icons[i];return <a key={label} href={"#"+keysList[i]} aria-current={i===index?"page":undefined}><Icon size={20} aria-hidden/>{i?label:discover}{i>0&&<span>{rows.filter(r=>r.group===i).length}</span>}</a>})}
 </nav>
 <button type="button" className="dd-tabrail-arrow" aria-label={t("Sonraki sekmeler","Next tabs","Weitere Tabs")} disabled={!edges[1]} onClick={()=>move(1)}><ChevronRight size={18}/></button></div>
 {!index&&guide?<GuideDiscover guide={guide} rows={rows} labels={labels} keysList={keysList} locale={locale}/>:!index?<Overview locale={locale} rows={rows} jump={i=>{location.hash=keysList[i];document.getElementById("articles")?.scrollIntoView({block:"start"})}}/>:<>
 <div className="dd-filter">
 <label className="dd-search" style={{flex:"1 1 280px",minWidth:0}}><Search size={18}/><input aria-label={placeholder} placeholder={placeholder} value={q} onChange={e=>search(e.target.value)}/></label>
 <select aria-label={t("Sırala","Sort","Sortieren")} value={sort} onChange={e=>order(e.target.value)}><option value="default">{!star&&index===3?t("Okuma sırası","Reading order","Lesereihenfolge"):t("Önerilen sıra","Recommended","Empfohlen")}</option><option value="az">A – Z</option><option value="za">Z – A</option></select></div>
 {(q||sort!=="default")&&<button type="button" className="dd-text-link dd-topic-reset" onClick={reset}>{t("Filtreleri temizle","Reset filters","Filter löschen")}</button>}
 <div className="dd-warcraft-rows">{matches.map(r=><Link key={r.href} href={r.href} className="dd-warcraft-row group">
 <div className="dd-warcraft-row-art"><Image src={r.image} alt="" fill sizes="(max-width:700px) 34vw, 360px" className="object-cover"/></div>
 <div className="dd-warcraft-row-copy"><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><span className="dd-warcraft-row-kind"><ArrowUpRight size={17} aria-hidden/>{labels[r.group]}</span>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</div><h3>{r.title}</h3>{!isSpoiler(r.href)&&<p>{r.body.length>130?r.body.slice(0,128).replace(/\s+\S*$/,"")+"…":r.body}</p>}<time dateTime="2026-12-14">{date}</time></div>
 <ArrowUpRight className="dd-warcraft-watermark" size={100} aria-hidden/></Link>)}</div>
 {!matches.length&&<div className="dd-empty">{t("Eşleşen içerik bulunamadı.","No matches.","Keine Treffer.")}</div>}
 </>}
 </section>
}
function GuideDiscover({guide,rows,labels,keysList,locale}:{guide:{name:string;intro:string};rows:Row[];labels:string[];keysList:string[];locale:Locale}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const atlasId=useId();
 const [tip,setTip]=useState<{id:string;name:string;summary:string;body:string;fields?:[string,string][];href?:string;anchor:HTMLElement}|null>(null);
 const [position,setPosition]=useState({left:0,top:0});
 const panel=useRef<HTMLDivElement>(null);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const pinned=useRef(false);
 const cancelClose=useCallback(()=>{if(closeTimer.current){clearTimeout(closeTimer.current);closeTimer.current=null}},[]);
 const dismiss=useCallback(()=>{cancelClose();pinned.current=false;setTip(null)},[cancelClose]);
 const scheduleClose=()=>{cancelClose();if(!pinned.current)closeTimer.current=setTimeout(()=>setTip(null),180)};
 const show=(data:Omit<NonNullable<typeof tip>,"anchor">,anchor:HTMLElement,lock=false)=>{cancelClose();pinned.current=lock;setTip({...data,anchor})};
 useLayoutEffect(()=>{if(!tip||!panel.current)return;const place=()=>{const a=tip.anchor.getBoundingClientRect(),p=panel.current?.getBoundingClientRect();if(!p)return;const gap=12,pad=12,w=window.innerWidth,h=window.innerHeight;let left=a.right+gap,top=a.top;if(left+p.width>w-pad)left=a.left-p.width-gap;if(left<pad){left=Math.max(pad,Math.min(a.left,w-p.width-pad));top=a.bottom+gap;if(top+p.height>h-pad&&a.top-p.height-gap>=pad)top=a.top-p.height-gap}setPosition({left:Math.max(pad,Math.min(left,w-p.width-pad)),top:Math.max(pad,Math.min(top,h-p.height-pad))})};place();window.addEventListener("resize",place);window.addEventListener("scroll",place,true);return()=>{window.removeEventListener("resize",place);window.removeEventListener("scroll",place,true)}},[tip]);
 useEffect(()=>{if(!tip)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")dismiss()};const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!tip.anchor.contains(e.target)&&!panel.current?.contains(e.target))dismiss()};document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);return()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside)}},[tip,dismiss]);
 useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current)},[]);
 const bind=(data:Omit<NonNullable<typeof tip>,"anchor">)=>({onPointerEnter:(e:React.PointerEvent<HTMLButtonElement>)=>{if(e.pointerType==="mouse"&&!pinned.current)show(data,e.currentTarget)},onPointerLeave:scheduleClose,onFocus:(e:React.FocusEvent<HTMLButtonElement>)=>{if(!pinned.current)show(data,e.currentTarget)},onBlur:scheduleClose,onClick:(e:React.MouseEvent<HTMLButtonElement>)=>{if(pinned.current&&tip?.id===data.id)dismiss();else show(data,e.currentTarget,true)},"aria-expanded":tip?.id===data.id,"aria-controls":tip?.id===data.id?atlasId:undefined});

 const world=rows[0].href.split("/").slice(-2,-1)[0];
 const jump=(i:number)=>{location.hash=keysList[i];document.getElementById("articles")?.scrollIntoView({block:"start"})};
 const headings:Record<string,string>={"harry-potter":t("Büyücülük dünyası","Wizarding world","Zauberwelt"),"lord-of-the-rings":t("Orta Dünya’nın hikâyeleri","Tales of Middle-earth","Geschichten Mittelerdes"),"black-clover":t("Büyü ve şövalyeler","Magic and knights","Magie und Ritter"),"frieren":t("Zaman ve büyü","Time and magic","Zeit und Magie"),"delicious-in-dungeon":t("Zindanı keşfet","Explore the dungeon","Erkunde den Dungeon")};
 const lore=rows.filter(r=>r.group===1||r.group===2);
 return <div className={styles.atlas+" "+styles.guideAtlas}>
 <section className={styles.realmPanel}><div className={styles.panelHeading}><h2><Compass size={23}/>{headings[world]??guide.name}</h2><button type="button" onClick={()=>jump(1)}>{t("Lore’u keşfet","Explore lore","Lore entdecken")} <ArrowUpRight size={14}/></button></div>
 <p className={styles.planetHint}>{t("Kartların üzerine gel veya dokun; ilgili hikâyeyi keşfet.","Hover over a card or tap to discover its story.","Entdecke die Geschichte per Maus oder Antippen.")}</p>
 <div className={styles.guideLoreGrid}>{lore.map(r=><button type="button" key={r.href} className={styles.houseCard+" "+styles.guideLoreCard} data-selected={tip?.id===r.href} style={{backgroundImage:"linear-gradient(0deg,#090c0ff5,#090c0f22 85%),url("+r.image+")"}} {...bind({id:r.href,name:r.title,summary:labels[r.group],body:isSpoiler(r.href)?t("Bu içerik spoiler içerir. Ayrıntılar için yazıyı aç.","This article contains spoilers. Open it to read more.","Dieser Beitrag enthält Spoiler. Öffne ihn für weitere Details."):r.body,href:r.href})}><span className={styles.guideLoreKind}>{labels[r.group]}</span><strong>{r.title}</strong>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</button>)}</div></section>
 <h2>{t("Nereden başlamalıyım?","Where to start","Wo anfangen?")}</h2>
 <div className={styles.grid}>{[3,4,2].map(i=>{const r=rows.find(r=>r.group===i);return r?<button type="button" key={i} className={styles.route} style={{backgroundImage:"linear-gradient(0deg,#08111dfc,#08111d44),url("+r.image+")"}} onClick={()=>jump(i)}><strong>{labels[i]} ↗</strong>{r.title}</button>:null})}</div>
 <WorldTimeline world={world} locale={locale} rows={rows}/>
 {rows.some(r=>r.group>4)&&<><h2>{t("Diğer içerikler ve son gelişmeler","More stories and latest news","Weitere Beiträge und Aktuelles")}</h2><div className={styles.news}>{rows.filter(r=>r.group>4).map(r=><Link href={r.href} key={r.href}><span style={{backgroundImage:"url("+r.image+")"}}/>{r.title}<ArrowUpRight size={16}/></Link>)}</div></>}
 {tip&&typeof document!=="undefined"&&createPortal(<div ref={panel} id={atlasId} role="region" aria-label={tip.name} className={styles.floatingLore} style={position} onPointerEnter={cancelClose} onPointerLeave={scheduleClose} onFocus={cancelClose} onBlur={scheduleClose}><button type="button" className={styles.closeLore} aria-label={t("Kapat","Close","Schließen")} onClick={dismiss}>×</button><h3>{tip.name}</h3>{tip.summary&&<p>{tip.summary}</p>}{tip.fields&&<dl>{tip.fieldstyles.map(([label,value],i)=><div key={label+i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}<p>{tip.body}</p>{tip.href&&<Link href={tip.href}>{t("İlgili lore içeriğini oku","Read related lore","Passenden Lore-Beitrag lesen")} <ArrowRight size={14}/></Link>}</div>,document.body)}

 </div>
}
