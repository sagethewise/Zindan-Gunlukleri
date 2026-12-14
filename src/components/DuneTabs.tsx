"use client";
import styles from "./DuneDiscover.module.css";
import StarDiscover from "./StarDiscover";
import WorldTimeline, {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";

import {useState,useEffect,useRef,useId,useLayoutEffect,useCallback} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {Users,Tv,Clapperboard,Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2,ChevronLeft,ChevronRight,Search,ArrowUpRight,ArrowRight} from "lucide-react";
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
 const factionSections:Record<string,[string,string,string,string[][]][]>={"harry-potter":[["Hogwarts binaları","Hogwarts houses","Hogwarts-Häuser",[["Gryffindor","♌","#a52c35","Cesaret ve kararlılık; kurucusu Godric Gryffindor.","Courage and determination; founded by Godric Gryffindor.","Mut und Entschlossenheit; gegründet von Godric Gryffindor.","hogwarts"],["Hufflepuff","◆","#b69542","Sadakat, emek ve adalet; kurucusu Helga Hufflepuff.","Loyalty, hard work and fairness; founded by Helga Hufflepuff.","Treue, Fleiß und Gerechtigkeit; gegründet von Helga Hufflepuff.","hogwarts"],["Ravenclaw","✦","#355e90","Bilgelik, öğrenme ve yaratıcılık; kurucusu Rowena Ravenclaw.","Wisdom, learning and creativity; founded by Rowena Ravenclaw.","Weisheit, Lernen und Kreativität; gegründet von Rowena Ravenclaw.","hogwarts"],["Slytherin","◇","#33704e","Hırs ve beceriklilik; kurucusu Salazar Slytherin.","Ambition and resourcefulness; founded by Salazar Slytherin.","Ehrgeiz und Einfallsreichtum; gegründet von Salazar Slytherin.","hogwarts"]]],["Büyücülük dünyasının güçleri","Powers of the wizarding world","Mächte der Zauberwelt",[["Ölüm Yiyenler / Death Eaters","☠","#4e6656","Voldemort’un takipçileri; kan saflığı ideolojisini savunan karanlık büyücüler.","Voldemort’s followers, dark wizards committed to blood supremacy.","Voldemorts Anhänger, dunkle Magier mit einer Ideologie der Blutreinheit.",""],["Zümrüdüanka Yoldaşlığı / Order of the Phoenix","✧","#aa5733","Dumbledore’un Voldemort’a karşı kurduğu direniş örgütü.","Resistance organization founded by Dumbledore to oppose Voldemort.","Von Dumbledore gegründeter Widerstand gegen Voldemort.",""],["Dumbledore’un Ordusu / Dumbledore’s Army","⚡","#705c92","Öğrencilerin Karanlık Sanatlara Karşı Savunma çalıştığı gizli topluluk.","Secret student group practicing Defence Against the Dark Arts.","Geheime Schülergruppe zum Erlernen der Verteidigung gegen die dunklen Künste.",""],["Sihir Bakanlığı / Ministry of Magic","⚖","#526782","Britanya büyücülük topluluğunun yönetim kurumu.","Governing institution of wizarding Britain.","Regierungsinstitution der britischen Zauberergemeinschaft.",""]]]],"lord-of-the-rings":[["Orta Dünya’nın halkları","Peoples of Middle-earth","Völker Mittelerdes",[["Elfler / Elves","✦","#426d56","Ölümsüz halk; Orta Dünya’nın kadim tarihi ve sanatının taşıyıcıları.","Immortal people, bearers of ancient history and art.","Unsterbliches Volk, Träger alter Geschichte und Kunst.","silmarils"],["Cüceler / Dwarves","◆","#886143","Aulë’nin yarattığı, taş ve metal işçiliğinde ustalaşmış halk.","People created by Aulë, renowned for stonework and metalcraft.","Von Aulë erschaffenes Volk, berühmt für Stein- und Metallkunst.",""],["İnsanlar / Men","♜","#647c96","Ölümlü halklar; Gondor, Rohan ve Númenor gibi krallıkların kurucuları.","Mortal peoples who founded realms such as Gondor, Rohan and Númenor.","Sterbliche Völker, die Reiche wie Gondor, Rohan und Númenor gründeten.","numenor"],["Hobbitler / Hobbits","❧","#778449","Shire’ın sakin yaşamıyla tanınan küçük halk.","Small folk known for the quiet life of the Shire.","Kleines Volk, bekannt für das friedliche Leben im Auenland.","fellowship"]]],["Hanedanlar ve soylar","Houses and lineages","Häuser und Geschlechter",[["Fëanor Hanedanı","✷","#8d5c41","Noldor’un Silmarilleri yaratan Fëanor ve oğullarının soyu.","Lineage of Fëanor, creator of the Silmarils, and his sons.","Geschlecht Fëanors, des Schöpfers der Silmaril, und seiner Söhne.","silmarils"],["Elendil Hanedanı","♛","#576d89","Númenor’dan gelen Elendil ve Isildur’un kraliyet soyu; Aragorn bu soydandır.","Royal line of Elendil and Isildur from Númenor, including Aragorn.","Königslinie Elendils und Isildurs aus Númenor, zu der Aragorn gehört.","numenor"],["Durin’in halkı / Durin’s Folk","◆","#956d40","Yedi cüce halkından Uzunsakallar; Khazad-dûm ve Erebor ile bağlantılıdır.","The Longbeards, one of seven Dwarf peoples, associated with Khazad-dûm and Erebor.","Die Langbärte, eines der sieben Zwergenvölker, verbunden mit Khazad-dûm und Erebor.",""],["Eorl Hanedanı","♞","#687c40","Rohan’ın kurucusu Eorl’un kraliyet soyu.","Royal house of Eorl, founder of Rohan.","Königshaus Eorls, des Gründers von Rohan.",""]]],["Orta Dünya’nın güçleri","Powers of Middle-earth","Mächte Mittelerdes",[["Gondor & Rohan","♜","#506f57","Batı’nın insan krallıkları; Sauron’a karşı direnişin önemli merkezleri.","Human kingdoms of the West and major centres of resistance to Sauron.","Menschenreiche des Westens und wichtige Zentren des Widerstands gegen Sauron.","numenor"],["Mordor","◉","#8b3930","Sauron’un hüküm sürdüğü ülke; ork orduları ve Nazgûl onun hizmetindedir.","Sauron’s realm, served by armies of Orcs and the Nazgûl.","Saurons Reich, dem Orkheere und die Nazgûl dienen.","ring"],["Isengard","♜","#666975","Saruman’ın güç merkezi; Yüzük Savaşı sırasında bağımsız bir tehdit oluşturur.","Saruman’s stronghold, an independent threat during the War of the Ring.","Sarumans Festung, eine eigenständige Bedrohung im Ringkrieg.",""],["Ayrıkvadi & Lothlórien","✧","#527f70","Elflerin bilgi, koruma ve kadim gelenek merkezleri.","Elven centres of knowledge, protection and ancient tradition.","Elfische Zentren des Wissens, Schutzes und alter Traditionen.","eregion"]]]]};
 const lore=rows.filter(r=>r.group===1||r.group===2);
 return <div className={styles.atlas+" "+styles.guideAtlas}>
 {(factionSections[world]??[]).map(([tr,en,de,cards])=><section className={styles.realmPanel} key={en}><div className={styles.panelHeading}><h2><Compass size={22}/>{t(tr,en,de)}</h2></div><div className={styles.guideLoreGrid}>{cards.map(([name,mark,tone,trBody,enBody,deBody,slug])=>{const related=rows.find(r=>slug&&r.href.endsWith("/"+slug));const parts=name.split(" / ");const title=locale==="tr"?parts[0]:parts[1]??parts[0];return <button type="button" key={name} className={styles.houseCard+" "+styles.guideLoreCard} style={{background:"radial-gradient(ellipse at 22% 12%,"+tone+"88,transparent 70%),linear-gradient(145deg,"+tone+"44,#090c0f)"}} data-selected={tip?.id===name} {...bind({id:name,name:title,summary:"",body:t(trBody,enBody,deBody),href:related?.href})}><span aria-hidden="true" style={{position:"absolute",top:12,left:14,fontSize:36,color:"#f0dfbc",lineHeight:1}}>{mark}</span><strong>{title}</strong>{related&&<span style={{display:"flex",alignItems:"center",gap:4}}>Lore <ArrowRight size={12}/></span>}</button>})}</div></section>)}
 <section className={styles.realmPanel}><div className={styles.panelHeading}><h2><Compass size={23}/>{headings[world]??guide.name}</h2><button type="button" onClick={()=>jump(1)}>{t("Lore’u keşfet","Explore lore","Lore entdecken")} <ArrowUpRight size={14}/></button></div>
 <p className={styles.planetHint}>{t("Kartların üzerine gel veya dokun; ilgili hikâyeyi keşfet.","Hover over a card or tap to discover its story.","Entdecke die Geschichte per Maus oder Antippen.")}</p>
 <div className={styles.guideLoreGrid}>{lore.map(r=><button type="button" key={r.href} className={styles.houseCard+" "+styles.guideLoreCard} data-selected={tip?.id===r.href} style={{backgroundImage:"linear-gradient(0deg,#090c0ff5,#090c0f22 85%),url("+r.image+")"}} {...bind({id:r.href,name:r.title,summary:labels[r.group],body:isSpoiler(r.href)?t("Bu içerik spoiler içerir. Ayrıntılar için yazıyı aç.","This article contains spoilers. Open it to read more.","Dieser Beitrag enthält Spoiler. Öffne ihn für weitere Details."):r.body,href:r.href})}><span className={styles.guideLoreKind}>{labels[r.group]}</span><strong>{r.title}</strong>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</button>)}</div></section>
 <h2>{t("Nereden başlamalıyım?","Where to start","Wo anfangen?")}</h2>
 <div className={styles.grid}>{[3,4,2].map(i=>{const r=rows.find(r=>r.group===i);return r?<button type="button" key={i} className={styles.route} style={{backgroundImage:"linear-gradient(0deg,#08111dfc,#08111d44),url("+r.image+")"}} onClick={()=>jump(i)}><strong>{labels[i]} ↗</strong>{r.title}</button>:null})}</div>
 <WorldTimeline world={world} locale={locale} rows={rows}/>
 {rows.some(r=>r.group>4)&&<><h2>{t("Diğer içerikler ve son gelişmeler","More stories and latest news","Weitere Beiträge und Aktuelles")}</h2><div className={styles.news}>{rows.filter(r=>r.group>4).map(r=><Link href={r.href} key={r.href}><span style={{backgroundImage:"url("+r.image+")"}}/>{r.title}<ArrowUpRight size={16}/></Link>)}</div></>}
 {tip&&typeof document!=="undefined"&&createPortal(<div ref={panel} id={atlasId} role="region" aria-label={tip.name} className={styles.floatingLore} style={position} onPointerEnter={cancelClose} onPointerLeave={scheduleClose} onFocus={cancelClose} onBlur={scheduleClose}><button type="button" className={styles.closeLore} aria-label={t("Kapat","Close","Schließen")} onClick={dismiss}>×</button><h3>{tip.name}</h3>{tip.summary&&<p>{tip.summary}</p>}{tip.fields&&<dl>{tip.fields.map(([label,value],i)=><div key={label+i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}<p>{tip.body}</p>{tip.href&&<Link href={tip.href}>{t("İlgili lore içeriğini oku","Read related lore","Passenden Lore-Beitrag lesen")} <ArrowRight size={14}/></Link>}</div>,document.body)}

 </div>
}
