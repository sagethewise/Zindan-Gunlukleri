"use client";
import CharacterGlassGrid from "./CharacterGlassGrid";
import type {CharacterCardData} from "@/lib/character-sheet";
import Spoiler from "./Spoiler";
import {hogwartsEmblems} from "@/lib/hogwarts-media";
import HogwartsHouseGrid from "./HogwartsHouseGrid";
import RealmArchive from "./RealmArchive";
import EditorialNewsDates from "./EditorialNewsDates";
import {newestEditorialFirst,type EditorialDates} from "@/lib/dune-review-news";
import RealmIntro from "./RealmIntro";
import {middleEarthPack} from "@/lib/middle-earth-pack";
import {realmSections} from "@/lib/realm-sections";
import RealmGuidePreview from "./RealmGuidePreview";
import {localizedBooks} from "@/lib/anime/books";
import {animeHub} from "@/lib/anime/hubs";
import RealmOverview from "./RealmOverview";
import {meshiHub} from "@/lib/meshiHub";
import {meshiBooks} from "@/lib/meshiBooks";
import {cloverBooks} from "@/lib/cloverBooks";
import {books as frierenBooks} from "@/lib/frieren-tr";
import {CloverOverview} from "./CloverLore";
import {FrierenOverview} from "./FrierenLore";
import {storyType} from "./RealmLabels";
import {trackEditorial} from "@/lib/editorial-analytics";
import styles from "./DuneDiscover.module.css";
import StarDiscover from "./StarDiscover";
import WorldTimeline, {useDragRail,SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";

import {useState,useEffect,useRef,useId,useLayoutEffect,useCallback} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import Link from "next/link";
import AllPages from "./AllPages";
import {Users,Tv,Clapperboard,Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2,Search,ArrowUpRight,ArrowRight,Castle,Shield,Crown,Map,UsersRound,BookOpenCheck,Route,TreePine,Flame,Swords,Landmark} from "lucide-react";
import Discover from "./DuneDiscover";
import type {Locale} from "@/lib/i18n";
import {metadataFor,storyTypes} from "./dune-registry";

type Row={title:string;body:string;group:number;id:number;href:string;image:string}&EditorialDates;
function guideOrder(world:string,locale:Locale){
 if(world==="harry-potter")return ["buyu-sistemi","hogwarts","sihirli-yaratiklar","kronoloji","karakterler"];
 if(world==="lord-of-the-rings")return middleEarthPack(locale).articles.map(a=>a.slug);
 if(locale!=="tr")return localizedBooks(world,locale).map(a=>a.slug);
 return (world==="frieren"?frierenBooks:world==="black-clover"?cloverBooks:world==="delicious-in-dungeon"?meshiBooks:[]).map(a=>a.slug);
}
export default function DuneTabs({locale,labels,keysList,rows,star=false,guide,characterCards=[]}:{characterCards?:CharacterCardData[];guide?:{name:string;intro:string};star?:boolean;locale:Locale;labels:string[];keysList:string[];rows:Row[]}){
 const icons=guide?[Compass,ScrollText,Users,BookOpen,keysList[4]==="games"?Gamepad2:Film,ScrollText,Newspaper]:star?[Compass,Newspaper,ScrollText,BookOpen,Film,Tv,Clapperboard,Gamepad2]:[Compass,Newspaper,ScrollText,BookOpen,Film,Gamepad2];
 const Overview=star?StarDiscover:Discover;
 const [index,set]=useState(0),[q,search]=useState(""),[sort,order]=useState("default");
 const nav=useRef<HTMLElement>(null);

 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const placeholder=t("Başlık veya konuda ara...","Search titles or topics…","Titel oder Thema suchen…");
 const [story,filterStory]=useState(0);
 const reset=()=>{filterStory(0);search("");order("default")};
 const dune=!guide&&!star;
 const [sub,choose]=useState("");
 const guideWorld=guide?rows[0]?.href.split("/").slice(-2,-1)[0]??"":"";
 const guideSections=realmSections(guideWorld,locale);
 const sectionKeys=guideSections.map(s=>s.key);
 const topics:Record<string,string>={lore:t("Hikâyeler","Stories","Geschichten"),characters:t("Karakterler","Characters","Figuren"),houses:t("Hanedanlar","Houses","Häuser"),powers:t("Organizasyonlar","Organizations","Organisationen"),atlas:"Atlas",encyclopedia:t("Ansiklopedi","Encyclopedia","Lexikon")};
 const guideDirectory=!!guide&&sectionKeys.includes(sub);
 const characterView=sub==="characters"&&characterCards.length>0;
 const extra=characterView||guideDirectory||((dune||star||!!guide&&sub==="characters"&&rows.some(r=>r.href.includes("/character-")))&&Object.prototype.hasOwnProperty.call(topics,sub)&&sub!=="lore");
 const news=keysList.indexOf("news"),lore=keysList.indexOf("lore");
 const main=dune?(index>=3?3:index):index===0?0:index===news?1:["lore","characters"].includes(keysList[index])?2:3;
 const primary=[0,lore,3,...(news>=0?[news]:[])];
 const children=main===2&&guide?[...keysList.filter(k=>["lore","characters"].includes(k)),...sectionKeys]:keysList.filter(k=>main===2?["lore","characters"].includes(k):!["overview","lore","characters","news"].includes(k));
 const titles=[t("Evreni Keşfet","Explore Dune","Dune entdecken"),t("Haberler ve İncelemeler","News & Reviews","News & Rezensionen"),t("Hikâye ve Lore","Story & Lore","Geschichte & Lore"),t("Kitaplar ve Medya","Books & Media","Bücher & Medien")];
 if(!dune){titles[0]=labels[0];titles[1]=labels[news]??titles[1];if(keysList.includes("manga"))titles[3]=t("Manga ve Anime","Manga & Anime","Manga & Anime")}
 if(star)topics.houses=t("Aileler ve Klanlar","Families and clans","Familien und Clans");
 useEffect(()=>{
 const sync=()=>{const key=location.hash.slice(1),directory=realmSections(guideWorld,locale).some(s=>s.key===key);choose(key);set(dune&&["feed","reviews"].includes(key)?1:directory?lore:(dune||star)&&["lore","characters","houses","powers","atlas","encyclopedia"].includes(key)?2:Math.max(0,keysList.indexOf(key)));reset();if((dune||star)&&["houses","powers","atlas","encyclopedia","news"].includes(key)||directory)document.getElementById("articles")?.scrollIntoView({block:"start"})};
  sync();window.addEventListener("hashchange",sync);
  return ()=>window.removeEventListener("hashchange",sync);
 },[keysList,dune,star,guideWorld,locale,lore]);
 useDragRail(nav,index);












 const discover=star||guide?labels[0]:t("Evreni Keşfet","Explore Dune","Dune entdecken");
 const review=(r:Row)=>metadataFor(r.href).sources.includes(5);
 const kind=(r:Row)=>{const type=dune?metadataFor(r.href).story:r.group===lore?storyType(r.href.split("/").pop()??""):undefined;return type?"Lore · "+storyTypes(locale)[type]:dune&&review(r)?t("İnceleme","Analysis","Analyse"):labels[r.group]};
 const pool=rows.filter(r=>{if(guide&&keysList[index]==="films"&&r.href.endsWith("/films"))return false;if(!dune||!index)return !index||(r.group===index&&(index!==lore||!story||storyType(r.href.split("/").pop()??"")===story));
 if(index===1)return (sub!=="reviews"&&r.group===1)||(sub!=="news"&&review(r));
 if(index===2)return !!metadataFor(r.href).story&&(!story||metadataFor(r.href).story===story);
 return r.group===index&&!review(r)});
 const feed:Record<string,string>={feed:t("Tümü","All","Alle"),news:labels[1],reviews:t("İncelemeler","Reviews","Rezensionen")};
 const orderLabel=index===3?t("Okuma sırası","Reading order","Lesereihenfolge"):index===4?t("İzleme sırası","Viewing order","Reihenfolge zum Ansehen"):t("Önerilen oynama sırası","Suggested play order","Empfohlene Spielreihenfolge");
 const normalize=(s:string)=>s.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
 const matches=pool.filter(r=>normalize(r.title+" "+r.body+" "+kind(r)).includes(normalize(q.trim())));
 if(guide&&index===lore&&sort==="default"){const seq=guideOrder(guideWorld,locale);const rank=(r:Row)=>{const n=seq.indexOf(r.href.split("/").pop()??"");return n<0?seq.length:n};matches.sort((a,b)=>rank(a)-rank(b))}
 if(dune&&index===news&&sort==="default")matches.sort(newestEditorialFirst);
 const resultCount=matches.length;
 useEffect(()=>{if(!q.trim())return;const timer=window.setTimeout(()=>trackEditorial("site_search",{search_area:"universe_catalog",result_count:resultCount},1000),700);return()=>window.clearTimeout(timer)},[q,resultCount]);
 if(sort!=="default")matches.sort((a,b)=>(sort==="az"?1:-1)*a.title.localeCompare(b.title,locale));

 return <section id="articles" style={{scrollMarginTop:110}} className={"dd-section dd-content-catalog dd-warcraft-catalog "+styles.cinematicCatalog} aria-label={guide?.name??(star?"Star Wars":"Dune")}>
 <div className="dd-section-head" hidden={!index||extra}><h2>{index?titles[main]:discover}</h2>{index>0&&<span className="dd-kicker" aria-live="polite">{matches.length} / {pool.length} {t("İçerik","Articles","Beiträge")}</span>}</div>
 <div className="dd-tabrail">

 <nav ref={nav} className="dd-content-switch dd-wow-scrollnav" aria-label={guide?.name??(star?"Star Wars":"Dune")}>
 {primary.map((i,j)=>{const Icon=i===news?Newspaper:icons[i];const k=[0,2,3,1][j];return <a key={i} href={"#"+(dune&&i===news?"feed":keysList[i])} aria-current={main===k?"page":undefined}><Icon size={20} aria-hidden/>{titles[k]}</a>})}
 </nav>
</div>
 {main>0&&(dune||star&&main===2||children.length>1&&main!==1)&&<nav aria-label={titles[main]} style={{display:"flex",flexWrap:"wrap",gap:"6px 10px",margin:"12px 0 20px"}}>{(star&&main===2?Object.keys(topics):!dune?children:main===1?Object.keys(feed):main===2?Object.keys(topics):keysList.slice(3)).map(k=><a key={k} href={"#"+k} aria-current={sub===k?"page":undefined} style={{padding:"8px 12px",borderRadius:8,fontSize:15,background:sub===k?"#ffffff18":"transparent",color:sub===k?"#f6c98a":"inherit"}}>{star&&main===2?topics[k]:!dune?(guideSections.find(s=>s.key===k)?.label??(k==="lore"?topics.lore:labels[keysList.indexOf(k)])):feed[k]??topics[k]??(k==="screen"?t("Sinema ve Diziler","Film & TV","Filme & Serien"):labels[keysList.indexOf(k)])}</a>)}</nav>}
 {characterView?<CharacterGlassGrid key={locale+"-characters"} cards={characterCards} locale={locale}/>:guideDirectory&&guide?<GuideDiscover key={sub} view={sub} guide={guide} rows={rows} labels={labels} keysList={keysList} locale={locale}/>:extra&&!dune?<StarDiscover key={sub} view={sub} world={star?"star-wars":rows[0].href.split("/").slice(-2)[0]} locale={locale} rows={rows} jump={i=>{location.hash=keysList[i]}}/>:extra?<Discover key={sub} locale={locale} rows={rows} view={sub} jump={i=>{location.hash=keysList[i]}}/>:!index&&guide?<GuideDiscover guide={guide} rows={rows} labels={labels} keysList={keysList} locale={locale}/>:!index?<Overview locale={locale} rows={rows} jump={i=>{location.hash=keysList[i];document.getElementById("articles")?.scrollIntoView({block:"start"})}}/>:<>
 {guide&&keysList[index]==="films"&&rows.filter(r=>r.href.endsWith("/films")).map(r=><Link key={r.href} href={r.href} className="dd-text-link">{t("İzleme rehberi","Viewing guide","Reihenfolge")} · {r.title} ↗</Link>)}
 <div className="dd-filter">
 <label className="dd-search" style={{flex:"1 1 280px",minWidth:0}}><Search size={18}/><input aria-label={placeholder} placeholder={placeholder} value={q} onChange={e=>search(e.target.value)}/></label>
 {index===lore&&<select aria-label={t("Hikâye türü","Story type","Erzähltyp")} value={story} onChange={e=>filterStory(Number(e.target.value))}>{storyTypes(locale).map((name,i)=><option key={i} value={i} disabled={!!i&&!rows.some(r=>(dune?metadataFor(r.href).story:r.group===lore?storyType(r.href.split('/').pop()??''):0)===i)}>{name}</option>)}</select>}
 <select aria-label={t("Sırala","Sort","Sortieren")} value={sort} onChange={e=>order(e.target.value)}><option value="default">{dune&&index>=3?orderLabel:!star&&index===3?t("Okuma sırası","Reading order","Lesereihenfolge"):t("Önerilen sıra","Recommended","Empfohlen")}</option><option value="az">A – Z</option><option value="za">Z – A</option></select></div>
 {(story!==0||q||sort!=="default")&&<button type="button" className="dd-text-link dd-topic-reset" onClick={reset}>{t("Filtreleri temizle","Reset filters","Filter löschen")}</button>}
 <div className={styles.editorialCards+" "+(index===news&&sort==="default"&&matches.length>1&&matches.length<=4?styles.featureFeed:"")}>{matches.map((r,i)=><Link key={r.href} href={r.href} className={styles.storyCard}>
 <div className={styles.storyArt}><Image src={r.image} alt="" fill sizes="(max-width:760px) 95vw, 42vw" className="object-cover"/></div>
 <div className={styles.storyText}><small>{dune&&index>=3&&sort==="default"?String(pool.indexOf(r)+1).padStart(2,"0")+" · "+orderLabel:kind(r)} <ArrowUpRight size={15}/></small>
 {isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}<h3>{r.title}</h3>{!isSpoiler(r.href)&&(index!==news||i===0||sort!=="default")&&<p>{r.body}</p>}{dune&&r.group===news&&r.publishedAt&&<EditorialNewsDates locale={locale} publishedAt={r.publishedAt} updatedAt={r.updatedAt}/>}</div></Link>)}</div>



 {!matches.length&&<div className="dd-empty">{t("Eşleşen içerik bulunamadı.","No matches.","Keine Treffer.")}</div>}
 </>}
 <AllPages locale={locale} items={[...characterCards,...rows].map(({href,title})=>({href,title}))}/>
 </section>
}
function GuideDiscover({rows,labels,keysList,locale,view=""}:{guide:{name:string;intro:string};rows:Row[];labels:string[];keysList:string[];locale:Locale;view?:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const atlasId=useId();
 const [tip,setTip]=useState<{id:string;name:string;summary:string;body:string;fields?:[string,string][];href?:string;spoiler?:boolean;anchor:HTMLElement}|null>(null);
 const [position,setPosition]=useState({left:0,top:0});
 const panel=useRef<HTMLDivElement>(null);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const pinned=useRef(false);
 const cancelClose=useCallback(()=>{if(closeTimer.current){clearTimeout(closeTimer.current);closeTimer.current=null}},[]);
 const dismiss=useCallback(()=>{cancelClose();pinned.current=false;setTip(null)},[cancelClose]);
 const scheduleClose=()=>{cancelClose();if(!pinned.current)closeTimer.current=setTimeout(()=>setTip(null),180)};
 const show=(data:Omit<NonNullable<typeof tip>,"anchor">,anchor:HTMLElement,lock=false)=>{cancelClose();pinned.current=lock;if(tip?.id!==data.id)trackEditorial("lore_tooltip_open",{universe_id:world,content_id:data.href?.split("/").pop()??data.id.slice(0,100)},1500);setTip({...data,anchor})};
 useLayoutEffect(()=>{if(!tip||!panel.current)return;const place=()=>{const a=tip.anchor.getBoundingClientRect(),p=panel.current?.getBoundingClientRect();if(!p)return;const gap=12,pad=12,w=window.innerWidth,h=window.innerHeight;let left=a.right+gap,top=a.top;if(left+p.width>w-pad)left=a.left-p.width-gap;if(left<pad){left=Math.max(pad,Math.min(a.left,w-p.width-pad));top=a.bottom+gap;if(top+p.height>h-pad&&a.top-p.height-gap>=pad)top=a.top-p.height-gap}setPosition({left:Math.max(pad,Math.min(left,w-p.width-pad)),top:Math.max(pad,Math.min(top,h-p.height-pad))})};place();window.addEventListener("resize",place);window.addEventListener("scroll",place,true);return()=>{window.removeEventListener("resize",place);window.removeEventListener("scroll",place,true)}},[tip]);
 useEffect(()=>{if(!tip)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")dismiss()};const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!tip.anchor.contains(e.target)&&!panel.current?.contains(e.target))dismiss()};document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);return()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside)}},[tip,dismiss]);
 useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current)},[]);
 const bind=(data:Omit<NonNullable<typeof tip>,"anchor">)=>({onPointerEnter:(e:React.PointerEvent<HTMLButtonElement>)=>{if(e.pointerType==="mouse"&&!pinned.current)show(data,e.currentTarget)},onPointerLeave:scheduleClose,onFocus:(e:React.FocusEvent<HTMLButtonElement>)=>{if(!pinned.current)show(data,e.currentTarget)},onBlur:scheduleClose,onClick:(e:React.MouseEvent<HTMLButtonElement>)=>{if(pinned.current&&tip?.id===data.id)dismiss();else show(data,e.currentTarget,true)},"aria-expanded":tip?.id===data.id,"aria-controls":tip?.id===data.id?atlasId:undefined});

 const world=rows[0].href.split("/").slice(-2,-1)[0];
 const localized=animeHub(world,locale);
 const jump=(i:number)=>{location.hash=keysList[i];document.getElementById("articles")?.scrollIntoView({block:"start"})};
 const factionSections:Record<string,[string,string,string,string[][]][]>={"harry-potter":[["Hogwarts binaları","Hogwarts houses","Hogwarts-Häuser",[["Gryffindor","♌","#a52c35","Cesaret ve kararlılık; kurucusu Godric Gryffindor.","Courage and determination; founded by Godric Gryffindor.","Mut und Entschlossenheit; gegründet von Godric Gryffindor.","hogwarts"],["Hufflepuff","◆","#b69542","Sadakat, emek ve adalet; kurucusu Helga Hufflepuff.","Loyalty, hard work and fairness; founded by Helga Hufflepuff.","Treue, Fleiß und Gerechtigkeit; gegründet von Helga Hufflepuff.","hogwarts"],["Ravenclaw","✦","#355e90","Bilgelik, öğrenme ve yaratıcılık; kurucusu Rowena Ravenclaw.","Wisdom, learning and creativity; founded by Rowena Ravenclaw.","Weisheit, Lernen und Kreativität; gegründet von Rowena Ravenclaw.","hogwarts"],["Slytherin","◇","#33704e","Hırs ve beceriklilik; kurucusu Salazar Slytherin.","Ambition and resourcefulness; founded by Salazar Slytherin.","Ehrgeiz und Einfallsreichtum; gegründet von Salazar Slytherin.","hogwarts"]]],["Büyücülük dünyasının güçleri","Powers of the wizarding world","Mächte der Zauberwelt",[["Ölüm Yiyenler / Death Eaters","☠","#4e6656","Voldemort’un takipçileri; kan saflığı ideolojisini savunan karanlık büyücüler.","Voldemort’s followers, dark wizards committed to blood supremacy.","Voldemorts Anhänger, dunkle Magier mit einer Ideologie der Blutreinheit.",""],["Zümrüdüanka Yoldaşlığı / Order of the Phoenix","✧","#aa5733","Dumbledore’un Voldemort’a karşı kurduğu direniş örgütü.","Resistance organization founded by Dumbledore to oppose Voldemort.","Von Dumbledore gegründeter Widerstand gegen Voldemort.",""],["Dumbledore’un Ordusu / Dumbledore’s Army","⚡","#705c92","Öğrencilerin Karanlık Sanatlara Karşı Savunma çalıştığı gizli topluluk.","Secret student group practicing Defence Against the Dark Arts.","Geheime Schülergruppe zum Erlernen der Verteidigung gegen die dunklen Künste.",""],["Sihir Bakanlığı / Ministry of Magic","⚖","#526782","Britanya büyücülük topluluğunun yönetim kurumu.","Governing institution of wizarding Britain.","Regierungsinstitution der britischen Zauberergemeinschaft.",""],["Ölüm Yadigârları / Deathly Hallows","","#6d688e","Mürver Asa, Diriltme Taşı ve Görünmezlik Pelerini: Üç Kardeşin Hikâyesi’nde anlatılan üç efsanevi nesne.","The Elder Wand, Resurrection Stone and Cloak of Invisibility: three legendary objects from the Tale of the Three Brothers.","Elderstab, Stein der Auferstehung und Tarnumhang: drei legendäre Gegenstände aus dem Märchen von den drei Brüdern.",""]]]],"lord-of-the-rings":[["Orta Dünya’nın halkları","Peoples of Middle-earth","Völker Mittelerdes",[["Elfler / Elves","✦","#426d56","Ölümsüz halk; Orta Dünya’nın kadim tarihi ve sanatının taşıyıcıları.","Immortal people, bearers of ancient history and art.","Unsterbliches Volk, Träger alter Geschichte und Kunst.","silmarils"],["Cüceler / Dwarves","◆","#886143","Aulë’nin yarattığı, taş ve metal işçiliğinde ustalaşmış halk.","People created by Aulë, renowned for stonework and metalcraft.","Von Aulë erschaffenes Volk, berühmt für Stein- und Metallkunst.",""],["İnsanlar / Men","♜","#647c96","Ölümlü halklar; Gondor, Rohan ve Númenor gibi krallıkların kurucuları.","Mortal peoples who founded realms such as Gondor, Rohan and Númenor.","Sterbliche Völker, die Reiche wie Gondor, Rohan und Númenor gründeten.","numenor"],["Hobbitler / Hobbits","❧","#778449","Shire’ın sakin yaşamıyla tanınan küçük halk.","Small folk known for the quiet life of the Shire.","Kleines Volk, bekannt für das friedliche Leben im Auenland.","fellowship"],["Orklar / Orcs","","#51463b","Morgoth ve Sauron’un ordularında önemli yer tutan halk.","A people prominent in the armies of Morgoth and Sauron.","Ein Volk, das in den Heeren Morgoths und Saurons eine wichtige Rolle spielt.",""],["Troller / Trolls","","#63605b","Güçlü ve iri yaratıklar; birçok türü güneş ışığında taşa dönüşür.","Powerful, large creatures; many kinds turn to stone in sunlight.","Mächtige, große Wesen; viele Arten versteinern im Sonnenlicht.",""],["Uruk-hai","","#483a35","Yüzük Savaşı’nda özellikle Isengard ordularıyla tanınan güçlü ork savaşçıları.","Powerful Orc warriors particularly associated with Isengard during the War of the Ring.","Mächtige Orkkrieger, im Ringkrieg besonders mit Isengard verbunden.",""]]],["Hanedanlar ve soylar","Houses and lineages","Häuser und Geschlechter",[["Fëanor Hanedanı","✷","#8d5c41","Noldor’un Silmarilleri yaratan Fëanor ve oğullarının soyu.","Lineage of Fëanor, creator of the Silmarils, and his sons.","Geschlecht Fëanors, des Schöpfers der Silmaril, und seiner Söhne.","silmarils"],["Elendil Hanedanı","♛","#576d89","Númenor’dan gelen Elendil ve Isildur’un kraliyet soyu; Aragorn bu soydandır.","Royal line of Elendil and Isildur from Númenor, including Aragorn.","Königslinie Elendils und Isildurs aus Númenor, zu der Aragorn gehört.","numenor"],["Durin’in halkı / Durin’s Folk","◆","#956d40","Yedi cüce halkından Uzunsakallar; Khazad-dûm ve Erebor ile bağlantılıdır.","The Longbeards, one of seven Dwarf peoples, associated with Khazad-dûm and Erebor.","Die Langbärte, eines der sieben Zwergenvölker, verbunden mit Khazad-dûm und Erebor.",""],["Eorl Hanedanı","♞","#687c40","Rohan’ın kurucusu Eorl’un kraliyet soyu.","Royal house of Eorl, founder of Rohan.","Königshaus Eorls, des Gründers von Rohan.",""],["Finarfin Hanedanı / House of Finarfin","","#516a83","Finrod Felagund ve Galadriel’in mensup olduğu Noldor kraliyet soyu.","Noldorin royal lineage of Finrod Felagund and Galadriel.","Königliches Noldor-Geschlecht von Finrod Felagund und Galadriel.","silmarils"],["Fingolfin Hanedanı / House of Fingolfin","✦","#435b80","Fingon ve Turgon’un da mensup olduğu Noldor kraliyet soyu.","Noldorin royal lineage including Fingon and Turgon.","Königliches Noldor-Geschlecht, zu dem Fingon und Turgon gehören.","silmarils"],["Eärendil ve Elwing / Eärendil & Elwing","✧","#4d6884","Elrond, Eärendil ve Elwing’in oğludur. Baba tarafından Fingolfin’in, anne tarafından Thingol ve Melian’ın soyuna bağlanır; kardeşi Elros Númenor’un ilk kralıdır.","Elrond is the son of Eärendil and Elwing, descended from Fingolfin on his father’s side and Thingol and Melian on his mother’s. His brother Elros became Númenor’s first king.","Elrond ist der Sohn Eärendils und Elwings. Väterlicherseits stammt er von Fingolfin ab, mütterlicherseits von Thingol und Melian. Sein Bruder Elros wurde Númenors erster König.","beren-luthien"]]],["Orta Dünya’nın güçleri","Powers of Middle-earth","Mächte Mittelerdes",[["Gondor & Rohan","♜","#506f57","Batı’nın insan krallıkları; Sauron’a karşı direnişin önemli merkezleri.","Human kingdoms of the West and major centres of resistance to Sauron.","Menschenreiche des Westens und wichtige Zentren des Widerstands gegen Sauron.","numenor"],["Mordor","◉","#8b3930","Sauron’un hüküm sürdüğü ülke; ork orduları ve Nazgûl onun hizmetindedir.","Sauron’s realm, served by armies of Orcs and the Nazgûl.","Saurons Reich, dem Orkheere und die Nazgûl dienen.","ring"],["Isengard","♜","#666975","Saruman’ın güç merkezi; Yüzük Savaşı sırasında bağımsız bir tehdit oluşturur.","Saruman’s stronghold, an independent threat during the War of the Ring.","Sarumans Festung, eine eigenständige Bedrohung im Ringkrieg.",""],["Ayrıkvadi & Lothlórien","✧","#527f70","Elflerin bilgi, koruma ve kadim gelenek merkezleri.","Elven centres of knowledge, protection and ancient tradition.","Elfische Zentren des Wissens, Schutzes und alter Traditionen.","eregion"]]]],"frieren":[["Yolculuğun izleri","Traces of the journey","Spuren der Reise",[["Büyü / Magic","","#4a5240","Frieren’in yolculuğunda büyü ve öğrenme önemli yer tutar.","Magic and learning shape Frieren’s journey.","Magie und Lernen prägen Frierens Reise.",""],["Grimoire","","#4a5240","Büyü kitapları yeni büyülerin keşfine aracılık eder.","Spellbooks help uncover new spells.","Zauberbücher helfen, neue Zauber zu entdecken.",""],["Mavi ay otu / Blue-moon weed","","#4a5240","Himmel’in memleketiyle bağlantılı bir çiçek.","A flower associated with Himmel’s hometown.","Eine Blume, die mit Himmels Heimat verbunden ist.",""],["Himmel’in heykeli / Himmel’s statue","","#4a5240","Kahramanların geçmiş macerasının hatırası.","A reminder of the heroes’ past adventure.","Eine Erinnerung an das frühere Abenteuer der Helden.",""],["Yolculuk / Journey","","#4a5240","Anılar ve yeni karşılaşmalarla ilerleyen yolculuk.","A journey shaped by memories and new encounters.","Eine Reise voller Erinnerungen und neuer Begegnungen.",""]]]],"black-clover":[["Büyü dünyası","World of magic","Welt der Magie",[["Kara Boğalar / Black Bulls","","#4a5240","Yami’nin liderliğindeki Büyü Şövalyeleri birliği.","Magic Knights squad led by Yami.","Magierorden unter Yamis Führung.",""],["Clover Krallığı / Clover Kingdom","","#4a5240","Asta ve Yuno’nun büyüdüğü krallık.","Kingdom where Asta and Yuno grew up.","Königreich, in dem Asta und Yuno aufwuchsen.",""],["Grimoire","","#4a5240","Büyücülerin büyülerini geliştirmesine yardımcı olan kitaplar.","Books that help mages develop their spells.","Bücher, mit denen Magier ihre Zauber entwickeln.",""],["Spade Krallığı / Spade Kingdom","","#4a5240","Dört krallıktan biri.","One of the four kingdoms.","Eines der vier Königreiche.",""],["Diamond Krallığı / Diamond Kingdom","♦","#765f88","Askerî büyü araştırmalarıyla tanınan komşu krallık.","Neighbouring kingdom known for military magic research.","Nachbarreich, bekannt für militärische Magieforschung.",""],["Heart Krallığı / Heart Kingdom","♥","#447e66","Doğal mana ve ruh büyüsü gelenekleriyle tanınır.","Known for natural mana and spirit magic traditions.","Bekannt für natürliche Mana- und Geistmagie.",""]]]],"delicious-in-dungeon":[["Zindan ve yaratıklar","Dungeon and creatures","Dungeon und Kreaturen",[["Zindan / Dungeon","","#4a5240","Macera ekibinin keşfettiği yeraltı dünyası.","Underground world explored by the adventurers.","Unterirdische Welt, die die Abenteurer erkunden.",""],["Mimic","","#4a5240","Sandık biçiminde saklanan yaratık.","Creature disguised as a treasure chest.","Kreatur, die sich als Schatztruhe tarnt.",""],["Canavar mutfağı / Monster cooking","","#4a5240","Senshi’nin zindan kaynaklarını kullanarak hazırladığı yemekler.","Meals Senshi prepares using dungeon resources.","Gerichte, die Senshi aus Ressourcen des Dungeons zubereitet.",""],["Kızıl ejderha / Red dragon","","#4a5240","Macera ekibinin karşılaştığı büyük tehditlerden biri.","One of the major threats encountered by the party.","Eine der großen Bedrohungen für die Gruppe.",""],["Yürüyen mantar / Walking mushroom","","#4a5240","Zindanın kendine özgü canlılarından biri.","One of the dungeon’s distinctive creatures.","Eines der besonderen Lebewesen des Dungeons.",""]]]]};
 const cardImages:Record<string,string>={"Gryffindor":"harry-potter/gryffindor-crest.webp","Hufflepuff":"harry-potter/hufflepuff-crest.webp","Ravenclaw":"harry-potter/ravenclaw-crest.webp","Slytherin":"harry-potter/slytherin-crest.webp","Ölüm Yiyenler / Death Eaters":"harry-potter/death-eaters.webp","Zümrüdüanka Yoldaşlığı / Order of the Phoenix":"harry-potter/order-of-the-phoenix.webp","Dumbledore’un Ordusu / Dumbledore’s Army":"harry-potter/dumbledors-army.webp","Ölüm Yadigârları / Deathly Hallows":"harry-potter/deathly-hallow.webp","Sihir Bakanlığı / Ministry of Magic":"harry-potter/ministry-of-magic.webp","Elfler / Elves":"lord-of-the-rings/elves.webp","Cüceler / Dwarves":"lord-of-the-rings/dwarves.webp","İnsanlar / Men":"lord-of-the-rings/men.webp","Hobbitler / Hobbits":"lord-of-the-rings/hobbits.webp","Orklar / Orcs":"lord-of-the-rings/orcs.webp","Troller / Trolls":"lord-of-the-rings/trolls.webp","Uruk-hai":"lord-of-the-rings/uruk-hai.webp","Elendil Hanedanı":"lord-of-the-rings/elendil.webp","Durin’in halkı / Durin’s Folk":"lord-of-the-rings/durin.webp","Eorl Hanedanı":"lord-of-the-rings/eorl.webp","Finarfin Hanedanı / House of Finarfin":"lord-of-the-rings/finrod-felagund.webp","Gondor & Rohan":"lord-of-the-rings/gondor.webp","Mordor":"lord-of-the-rings/mordor.webp","Isengard":"lord-of-the-rings/isengard.webp","Ayrıkvadi & Lothlórien":"lord-of-the-rings/elven-realms.webp","frieren:Büyü / Magic":"anime/frieren-magic.webp","frieren:Grimoire":"anime/frieren-grimoire.webp","frieren:Mavi ay otu / Blue-moon weed":"anime/frieren-blue-moon-weed.webp","frieren:Himmel’in heykeli / Himmel’s statue":"anime/frieren-himmel-statue.webp","frieren:Yolculuk / Journey":"anime/frieren-travel-case.webp","black-clover:Kara Boğalar / Black Bulls":"anime/black-clover-black-bulls.webp","black-clover:Clover Krallığı / Clover Kingdom":"anime/black-clover-clover-kingdom.webp","black-clover:Clover":"anime/black-clover-clover-symbol.webp","black-clover:Grimoire":"anime/black-clover-grimoire.webp","black-clover:Spade Krallığı / Spade Kingdom":"anime/black-clover-spade-symbol.webp","delicious-in-dungeon:Zindan / Dungeon":"anime/delicious-in-dungeon-dungeon.webp","delicious-in-dungeon:Mimic":"anime/delicious-in-dungeon-mimic.webp","delicious-in-dungeon:Canavar mutfağı / Monster cooking":"anime/delicious-in-dungeon-monster-cooking.webp","delicious-in-dungeon:Kızıl ejderha / Red dragon":"anime/delicious-in-dungeon-red-dragon.webp","delicious-in-dungeon:Yürüyen mantar / Walking mushroom":"anime/delicious-in-dungeon-walking-mushroom.webp"};
 if(world==="warcraft")factionSections[world]=[
 [ "Azeroth’un toplulukları","Factions of Azeroth","Gruppierungen Azeroths",[
 ["Alliance","⚜","#476696","Azeroth’un başlıca ittifaklarından biri.","One of Azeroth’s major alliances.","Eines der großen Bündnisse Azeroths.",""],
 ["Horde","◆","#874039","Azeroth’un farklı halklarını bir araya getiren topluluk.","A faction uniting different peoples of Azeroth.","Eine Gruppierung verschiedener Völker Azeroths.",""]]],
 ["Azeroth’un bölgeleri","Regions of Azeroth","Regionen Azeroths",[
 ["Eastern Kingdoms","♜","#526c58","Birçok insan ve elf krallığının bulunduğu kıta.","A continent home to many human and elven kingdoms.","Ein Kontinent mit vielen Menschen- und Elfenreichen.","stratholme"],
 ["Kalimdor","✦","#8a744a","Azeroth’un batısındaki kıta.","The western continent of Azeroth.","Der westliche Kontinent Azeroths.",""],
 ["Northrend","❄","#486c88","Azeroth’un kuzeyindeki kıta.","The northern continent of Azeroth.","Der nördliche Kontinent Azeroths.",""]]]
 ];
 const sectionList=realmSections(world,locale);
 const split=world==="lord-of-the-rings"&&!view;
 const sections=(factionSections[world]??[]).map((entry,index)=>({entry,index}));
 const factionPanels=(indices:number[])=>sections.filter(s=>indices.includes(s.index)).map(({entry:[tr,en,de,cards],index:sectionIndex})=>{
 const section=sectionList[sectionIndex];if(view&&section?.key!==view)return null;const Icon=world==="harry-potter"&&sectionIndex===0?Castle:section?.key==="houses"?Crown:section?.key==="powers"?Shield:section?.key==="atlas"?Map:section?.key==="peoples"?UsersRound:BookOpenCheck;const compactPower=split&&sectionIndex===2;const compactPeople=split&&sectionIndex===0;return <section className={styles.realmPanel+" "+styles.sharedFactionPanel+(compactPower?" "+styles.middlePowerPanel:compactPeople?" "+styles.middlePeoplePanel:"")} key={en}><div className={styles.panelHeading}><h2><Icon size={22}/><span>{t(tr,en,de)}</span></h2>{!view&&section&&<a href={"#"+section.key}>{t("Tümünü gör","View all","Alle anzeigen")} <ArrowRight size={14}/></a>}{view&&<a href="#overview">{t("Keşfete dön","Back to explore","Zur Übersicht")} <ArrowRight size={14}/></a>}</div><HogwartsHouseGrid animated={world==="harry-potter"&&sectionIndex===0} locale={locale} href={rows.find(r=>r.href.endsWith("/hogwarts"))?.href}>{(view?cards:cards.slice(0,compactPeople?4:world==="harry-potter"&&sectionIndex===0?4:5)).map(([name,mark,tone,trBody,enBody,deBody,slug])=>{const related=rows.find(r=>slug&&r.href.endsWith("/"+slug));const house=world==="harry-potter";const emblem=house?hogwartsEmblems[name]:undefined;const asset=house?undefined:cardImages[world+":"+name]??cardImages[name];const parts=name.split(" / ");const title=locale==="tr"?parts[0]:parts[1]??parts[0];const spoiler=(!!related&&isSpoiler(related.href)&&!(house&&sectionIndex===0))||(house&&sectionIndex===1&&/Death Eaters|Phoenix|Army|Hallows/.test(name))||(world==="lord-of-the-rings"&&(/Isengard|Elendil|Finarfin|Fingolfin|Eärendil/.test(name)))||(world==="black-clover"&&/Spade|Grimoire/.test(name));const PowerIcon=[Shield,Flame,Swords,TreePine][cards.findIndex(card=>card[0]===name)]??Landmark;return <button type="button" key={name} data-house={world==="harry-potter"&&sectionIndex===0?name.toLowerCase():undefined} className={styles.houseCard+" "+styles.guideLoreCard+(emblem?" "+styles.hogwartsEmblemCard:"")+(compactPower?" "+styles.middlePowerCard:"")} style={{...(house&&!emblem?{minHeight:188,paddingTop:130,alignItems:"center",textAlign:"center" as const}:{}),backgroundPosition:world==="lord-of-the-rings"?"center 12%":"center",backgroundSize:world==="harry-potter"&&asset?"100% 100%,auto 92%":"cover",backgroundRepeat:"no-repeat",backgroundColor:house?"#100e17":tone+"33",backgroundImage:compactPower?"radial-gradient(ellipse at 30% 0%,"+tone+"77,transparent 75%),linear-gradient(150deg,"+tone+"33,#10171e)":asset?"linear-gradient(0deg,#090c0ff5,transparent 70%),url(https://sabqnocmojsvqchufplj.supabase.co/storage/v1/object/public/universes/"+asset+")":"radial-gradient(ellipse at 50% 22%,"+tone+"55,transparent 70%),linear-gradient(145deg,"+tone+"16,#100e17)"}} data-selected={tip?.id===name} {...bind({id:name,name:title,summary:"",body:t(trBody,enBody,deBody),href:related?.href,spoiler})}>{compactPower?<PowerIcon className={styles.middlePowerIcon} size={34} aria-hidden/>:emblem?<div className={styles.hogwartsEmblem}><Image src={emblem} fill sizes="(max-width:620px) 130px, 156px" alt="" className="object-contain"/></div>:house?<HouseAnimal name={name}/>:!asset&&<span aria-hidden="true" style={{position:"absolute",top:12,left:14,fontSize:36,color:"#f0dfbc",lineHeight:1}}>{mark}</span>}<strong>{title}</strong>{spoiler&&<SpoilerAlert locale={locale}/>}</button>})}</HogwartsHouseGrid></section>});
 const lore=rows.filter(r=>!r.href.includes("/character-")&&r.group===1);
 const order=guideOrder(world,locale);
 const rank=(r:Row)=>{const i=order.indexOf(r.href.split("/").pop()??"");return i<0?order.length:i};
 const guides=[...lore].sort((a,b)=>rank(a)-rank(b));
 return <div className={styles.atlas+" "+styles.guideAtlas+(!view?" "+styles.exploreFlow:"")}>
 {!view&&<>
 {(world==="lord-of-the-rings"||world==="harry-potter")&&<RealmArchive world={world} locale={locale}/>}
 {localized&&<RealmOverview {...localized} locale={locale} clover={world==="black-clover"} introOnly articles={localizedBooks(world,locale)} hub={rows[0].href.split("/").slice(0,-1).join("/")}/>}
 {world==="delicious-in-dungeon"&&locale==="tr"&&<RealmOverview {...meshiHub} introOnly articles={meshiBooks} hub={rows[0].href.split("/").slice(0,-1).join("/")}/>}
 {world==="black-clover"&&locale==="tr"&&<CloverOverview introOnly hub={rows[0].href.split("/").slice(0,-1).join("/")}/>}
 {world==="frieren"&&locale==="tr"&&<FrierenOverview introOnly hub={rows[0].href.split("/").slice(0,-1).join("/")}/>}
 {world==="warcraft"&&<RealmIntro world={world} locale={locale} hub={rows[0].href.split("/").slice(0,-1).join("/")}/>}
 <WorldTimeline world={world} locale={locale} rows={rows}/></>}

 {split?<><div className={styles.commandDeck+" "+styles.middleCommandDeck}>{factionPanels([0,2])}</div>{factionPanels([1])}</>:factionPanels(sections.map(s=>s.index))}

 {!view&&<>
 <RealmGuidePreview world={world} locale={locale} rows={guides} title={world==="harry-potter"?t("Büyücülük Dünyasını Keşfet","Explore the Wizarding World","Entdecke die Zauberwelt"):world==="lord-of-the-rings"?t("Orta Dünya rehber serisi","Middle-earth guide series","Mittelerde-Leitfaden"):undefined} newsRows={rows.filter(r=>keysList[r.group]==="news")}/>
 <section className={styles.startSection}><div className={styles.panelHeading}><h2><Route size={23}/>{t("Nereden başlamalıyım?","Where to start","Wo anfangen?")}</h2></div>
 <div className={styles.grid}>{[3,4,2].map(i=>{const r=rows.find(r=>r.group===i);return r?<button type="button" key={i} className={styles.route} style={{backgroundImage:"linear-gradient(0deg,#08111dfc,#08111d44),url("+r.image+")"}} onClick={()=>jump(i)}><strong>{labels[i]} ↗</strong>{isSpoiler(r.href)?<SpoilerAlert locale={locale}/>:r.title}</button>:null})}</div></section>
 </>}
 {tip&&typeof document!=="undefined"&&createPortal(<div ref={panel} id={atlasId} role="region" aria-label={tip.name} className={styles.floatingLore} style={position} onPointerEnter={cancelClose} onPointerLeave={scheduleClose} onFocus={cancelClose} onBlur={scheduleClose}><button type="button" className={styles.closeLore} aria-label={t("Kapat","Close","Schließen")} onClick={dismiss}>×</button><h3>{tip.name}</h3>{tip.summary&&<p>{tip.summary}</p>}{tip.fields&&<dl>{tip.fields.map(([label,value],i)=><div key={label+i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}{tip.spoiler?<Spoiler key={tip.id} locale={locale}><p>{tip.body}</p></Spoiler>:<p>{tip.body}</p>}{tip.href&&<Link href={tip.href}>{t("İlgili lore içeriğini oku","Read related lore","Passenden Lore-Beitrag lesen")} <ArrowRight size={14}/></Link>}</div>,document.body)}

 </div>
}


function HouseAnimal({name}:{name:string}){
 const id=useId().replaceAll(":","");
 const type=["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"].includes(name)?name:name.includes("Death Eaters")?"dark":name.includes("Phoenix")?"phoenix":name.includes("Army")?"army":name.includes("Hallows")?"hallows":"ministry";
 const colors:Record<string,[string,string]>={Gryffindor:["#ffe3a0","#a36b2d"],Hufflepuff:["#ffdf88","#a67b39"],Ravenclaw:["#e6c69a","#92704b"],Slytherin:["#d5e6d9","#789c8a"],dark:["#b7d4bd","#52765d"],phoenix:["#ffe3a1","#b55331"],army:["#e2d4ff","#8272c9"],ministry:["#e5c4ff","#9761ae"],hallows:["#e9e2cb","#9b94aa"]};
 const [light,shade]=colors[type],g="url(#"+id+"-metal)";
 return <svg viewBox="0 0 144 128" aria-hidden="true" style={{position:"absolute",top:5,left:"50%",transform:"translateX(-50%)",width:134,height:122,filter:"drop-shadow(0 0 12px "+shade+"45)"}}>
 <defs><linearGradient id={id+"-metal"} x1="0" y1="0" x2="1" y2="1"><stop stopColor={light}/><stop offset=".55" stopColor={shade}/><stop offset="1" stopColor={light}/></linearGradient></defs>
 {["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"].includes(type)&&<g fill="none" stroke={g}><path d="M23 14Q72 4 121 14V61Q119 95 72 118Q25 95 23 61Z" strokeWidth="1.5"/><path d="M29 19Q72 10 115 19V61Q113 91 72 111Q31 91 29 61Z" opacity=".4"/><path d="M15 30L9 48 14 73M129 30L135 48 130 73" strokeWidth="1.5"/></g>}
 {type==="Gryffindor"&&<g fill={g} stroke={light} strokeWidth=".6"><path d="M51 79Q38 68 47 53L42 46 48 36 45 29 55 31 62 23 70 29 79 25 83 32 95 35 96 43 88 48 79 46 76 53 86 62 99 57 103 62 89 73 76 66 72 78 86 91 81 100 62 93 56 103 44 100 53 87Z"/><path d="M48 55Q31 49 36 37Q40 30 35 24Q25 37 30 51Q35 64 46 65" fill="none" stroke={g} strokeWidth="5"/><path d="M75 35L81 37 75 39Z" fill="#51242a"/><path d="M60 34L55 45 62 51 56 61M67 56L64 69" fill="none" stroke="#58382b" strokeWidth="2"/></g>}
 {type==="Hufflepuff"&&<g><path d="M32 77Q26 59 41 48Q59 36 77 45L88 39 101 43 114 58 107 66 94 65 87 81 76 91 65 89 66 79 49 82 44 93 32 92Z" fill={g}/><path d="M79 46L88 42 101 50 110 60 103 64 91 54 85 64 79 60 90 49Z" fill="#322719"/><path d="M42 51Q51 47 59 48M37 61Q49 55 61 57M38 69Q51 65 66 65" fill="none" stroke="#69502c" strokeWidth="1.8"/><circle cx="101" cy="53" r="2" fill="#171219"/></g>}
 {type==="Ravenclaw"&&<g fill={g}><path d="M67 42Q67 28 80 29L92 34 82 40 77 48 83 55Q101 38 115 28L109 51 99 65 87 71 79 75 82 87 72 103 62 87 65 75 45 70 32 57 29 30Q47 47 61 55Z"/><path d="M33 41L58 65M37 52L55 68M110 41L85 65M106 52L89 68M66 77L72 90 78 77" stroke="#635039" strokeWidth="1.7" fill="none"/><circle cx="81" cy="34" r="1.5" fill="#282035"/></g>}
 {type==="Slytherin"&&<g><path d="M91 32C62 18 40 38 59 50S101 63 89 81 44 95 43 77Q42 65 57 65" fill="none" stroke={g} strokeWidth="11" strokeLinecap="round"/><path d="M86 27L101 29 109 37 101 43 89 39Z" fill={g}/><path d="M103 37L114 40 117 37M114 40L117 44" fill="none" stroke={light}/><circle cx="101" cy="34" r="1.5" fill="#123b2b"/><path d="M60 33l4 7m-10 3 7 4m12 9-3 7m16 1-5 6m0 12-6-5m-15 11 1-7" stroke={shade} strokeWidth="2"/></g>}

 {type==="dark"&&<g transform="translate(19 0) scale(.74 1)"><path d="M72 7C48 5 35 18 36 36L30 48 43 55 50 52 54 67 62 72 83 72 91 65 94 52 103 55 114 48 108 35C109 17 95 5 72 7Z" fill={g}/><path d="M43 30Q56 20 68 36L61 47 45 44ZM101 30Q88 20 76 36L83 47 99 44ZM72 43l-6 12h12Z" fill="#15241d"/><path d="M45 15Q59 10 67 21M99 15Q85 10 77 21M54 57Q72 53 90 57M61 59v12m7-13v14m8-14v14m7-13v12" fill="none" stroke="#426250" strokeWidth="1.8"/><path d="M72 72C112 52 124 84 91 92S29 81 40 65C50 53 103 79 89 101S41 124 36 111Q32 98 54 102" fill="none" stroke="#14251d" strokeWidth="14" strokeLinecap="round"/><path d="M72 72C112 52 124 84 91 92S29 81 40 65C50 53 103 79 89 101S41 124 36 111Q32 98 54 102" fill="none" stroke={g} strokeWidth="10" strokeLinecap="round"/><path d="M48 97Q63 91 70 103L60 111 48 107Z" fill={g}/><circle cx="61" cy="101" r="1.5" fill="#15241d"/></g>}
 {type==="phoenix"&&<g fill={g}><path d="M76 73C93 59 98 45 89 35L90 25 99 32 104 42 98 37 95 42C111 61 91 83 72 87Q83 77 76 73ZM83 38C52 34 42 17 45 3Q32 13 38 31Q24 23 19 9Q14 34 42 48Q21 44 13 31Q15 58 50 60Q28 63 22 54Q32 77 63 71Q49 81 40 78Q58 91 76 73Z"/><path d="M74 87C54 88 48 101 61 108Q52 94 68 96C78 103 60 113 77 125Q71 113 83 110Q91 117 96 122Q91 107 82 103Q93 100 105 109Q99 96 82 93Z"/><path d="M37 28Q53 46 75 49M29 48Q48 58 72 56M46 68L72 63" fill="none" stroke="#b65a32" strokeWidth="1.5"/></g>}
 {type==="army"&&<g fill={g}><text x="72" y="35" textAnchor="middle" fontFamily="Georgia,serif" fontSize="12" letterSpacing="1.8">DUMBLEDORE’S</text><text x="72" y="64" textAnchor="middle" fontFamily="Georgia,serif" fontSize="31" fontWeight="700" letterSpacing="2">ARMY</text><g stroke={g} strokeLinecap="round" fill="none"><path d="M30 112L107 76M114 112L37 76" strokeWidth="3.5"/><path d="M29 112L47 104M115 112L97 104" strokeWidth="6"/><path d="M20 92Q72 64 124 92M27 100Q72 120 117 100" opacity=".7"/>{[[108,75],[36,75],[72,86]].map(([x,y],i)=><path key={i} d={"M"+(x-5)+" "+y+"h10M"+x+" "+(y-5)+"v10"} strokeWidth="1.5"/>)}</g></g>}
 {type==="ministry"&&<g fill={g}><path d="M18 91L49 29 43 17H67L61 33 72 75 83 33 77 17H101L95 29 126 91 132 95H104L106 88 90 51 72 113 54 51 38 88 40 95H12Z"/><path d="M72 45V109M50 30L68 67M94 30L76 67" stroke="#f1d9ff" strokeWidth="1.2"/>{Array.from({length:8},(_,i)=><path key={i} d={"M72 45L"+(49-i*2)+" "+(22+i*7)+"M72 45L"+(95+i*2)+" "+(22+i*7)} stroke="#ead5f7" strokeWidth=".7" opacity=".75"/>)}</g>}
 {type==="hallows"&&<g fill="none" stroke={g} strokeLinejoin="round"><path d="M72 18L129 110H15Z" strokeWidth="4"/><circle cx="72" cy="77" r="32" strokeWidth="3.5"/><path d="M72 7L72 122" stroke={light} strokeWidth="3" strokeLinecap="round"/><path d="M72 9L70 26 74 26 72 9Z M69 30Q65 35 69 40H75Q79 35 75 30Z M69 53Q65 59 69 65H75Q79 59 75 53Z M68 80Q64 86 68 93H76Q80 86 76 80Z M68 105Q65 111 68 118H76Q79 111 76 105Z" fill={g} stroke="#19151f" strokeWidth="1"/><path d="M70 122H74" stroke={light} strokeWidth="3" strokeLinecap="round"/></g>}

 </svg>
}
