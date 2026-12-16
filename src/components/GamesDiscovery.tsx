"use client";
import {useRef,useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight,ChevronLeft,ChevronRight,Search} from "lucide-react";
import {hubs,wowEditions,type Hub} from "@/lib/game-hubs";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import "./games-discovery.css";

const pick=(id:string)=>hubs.find(h=>h.id===id)!;
const featured=[hubs[0],pick("diablo-iv"),pick("baldurs-gate-3"),pick("path-of-exile")];
const worlds=[wowEditions[1],wowEditions[2],wowEditions[0],...hubs.slice(1).filter(h=>h.id!=="diablo-v")];
function genre(h:Hub){
 if(h.id.startsWith("world-of-warcraft"))return "MMORPG";
 switch(h.id){
 case "diablo-iv":case "path-of-exile":return "ARPG";
 case "baldurs-gate-3":case "divinity":return "CRPG";
 case "magic-the-gathering":return "TCG";
 case "world-of-darkness":case "dungeons-dragons":return "TTRPG";
 default:return "RPG";
 }
}
const title=(h:Hub)=>h.id==="world-of-warcraft-retail"?"WoW Midnight":h.id==="path-of-exile"?"Path of Exile 2":h.name;
export default function GamesDiscovery({locale,analytics}:{locale:Locale;analytics:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de}[locale]);
 const [active,setActive]=useState(0),[filter,setFilter]=useState(""),[q,setQ]=useState("");
 const rail=useRef<HTMLDivElement>(null);
 const link=(h:Hub)=>localizedPath(locale,"games","hub/"+h.id);
 const hero=featured[active],future=pick("diablo-v"),forever=link(worlds[0]);
 const visible=worlds.filter(h=>(!filter||genre(h)===filter)&&(title(h)+" "+h.name).toLocaleLowerCase(locale).includes(q.trim().toLocaleLowerCase(locale)));
 const art=(h:Hub,sizes:string,priority=false)=><Image alt="" src={h.image} sizes={sizes} fill priority={priority} className={["world-of-warcraft-retail","world-of-warcraft-classic","magic-the-gathering"].includes(h.id)?"gd-logo":""}/>;
 const enter=t("Keşfet","Explore","Entdecken");
 const shortcuts=[
 [t("Dungeon & Raid","Dungeons & raids","Dungeons & Raids"),t("Taktikler ve ganimetler","Tactics and loot","Taktiken und Beute"),forever+"?view=dungeon-guides#articles"],
 [t("Build rehberleri","Build guides","Build-Guides"),"Diablo IV",link(featured[1])+"?view=guides#articles"],
 [t("Sınıf analizleri","Class analytics","Klassenanalysen"),"WoW Forever",analytics],
 ["Everpath",t("Azeroth haritası","Atlas of Azeroth","Atlas von Azeroth"),"https://everpath.zindangunlukleri.com/"],
 [t("Lore & Hikâyeler","Lore & stories","Lore & Geschichten"),"Warcraft",link(featured[0])+"?view=lore#articles"],
 [t("Meslek rehberleri","Profession guides","Berufsguides"),"WoW Forever",localizedPath(locale,"games","wow-forever-professions-starter-guide")]
 ];
 return <div className="gd">
 <header><h1>{t("Bir sonraki maceranı keşfet.","Discover your next adventure.","Entdecke dein nächstes Abenteuer.")}</h1>
 <p>{t("Oyun dünyaları, rehberler, haberler ve oyuncu araçları.","Game worlds, guides, news and player tools.","Spielwelten, Guides, Neuigkeiten und Tools.")}</p></header>
 <section className="gd-feature"><div className="gd-hero">{art(hero,"(max-width:760px) 100vw, 70vw",true)}
 <div><small>{t("Öne çıkan oyun","Featured game","Spiel im Fokus")}</small><h2>{title(hero)}</h2>
 <p>{active===0?t("Bir dünya. Farklı maceralar.","One world. Different adventures.","Eine Welt. Viele Abenteuer."):hero.text[locale]}</p>
 {active===0&&<div className="gd-tags">{wowEditions.map(e=><Link key={e.id} href={link(e)}>{e.edition==="classic"?"Classic":e.subtitle}</Link>)}</div>}
 <Link className="gd-cta" href={link(hero)}>{active===0?t("Azeroth’u keşfet","Explore Azeroth","Azeroth entdecken"):enter} <ArrowRight size={15}/></Link></div></div>
 <div className="gd-picks">{featured.map((h,i)=><button key={h.id} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{art(h,"120px")}</span><b>{title(h)}<small>{genre(h)}</small></b><ArrowRight size={14}/></button>)}</div></section>
 <section><h2>{t("Oyun dünyaları","Game worlds","Spielwelten")}</h2><p>{t("Favori oyununu seç, tüm içeriklerini ve rehberlerini keşfet.","Pick a game to explore its articles and guides.","Wähle ein Spiel und entdecke alle Beiträge und Guides.")}</p>
 <div className="gd-tools">{["","MMORPG","ARPG","CRPG","RPG","TTRPG","TCG"].map(g=><button key={g} aria-pressed={filter===g} onClick={()=>{setFilter(g);rail.current?.scrollTo(0,0)}}>{g==="TTRPG"?t("Masaüstü RPG","Tabletop RPG","Pen & Paper"):g==="TCG"?t("Kart oyunları","Card games","Kartenspiele"):g||messages[locale].all}</button>)}
 <label><Search size={15}/><input aria-label={t("Oyun ara","Search games","Spiel suchen")} placeholder={t("Oyun ara…","Search games…","Spiel suchen…")} value={q} onChange={e=>{setQ(e.target.value);rail.current?.scrollTo(0,0)}}/></label></div>
 <div ref={rail} className="gd-rail">{visible.map(h=><Link key={h.id} href={link(h)}><span style={{background:h.accent+"33"}}>{art(h,"240px")}</span><b>{title(h)}<small>{genre(h)}</small></b></Link>)}</div>
 <div className="gd-count"><span role="status">{visible.length} / {worlds.length} {t("oyun","games","Spiele")}</span>{[-1,1].map(dir=><button key={dir} aria-label={dir<0?t("Önceki","Previous","Zurück"):t("Sonraki","Next","Weiter")} onClick={()=>{const el=rail.current;if(el)el.scrollBy({left:dir*(el.clientWidth+18),behavior:"smooth"})}}>{dir<0?<ChevronLeft/>:<ChevronRight/>}</button>)}</div></section>
 <section><h2>{t("Şu anda gündemde","In the spotlight","Im Fokus")}</h2><div className="gd-grid">{[worlds[0],featured[1],featured[3]].map(h=><Link key={h.id} href={link(h)} style={{background:"linear-gradient(115deg,"+h.accent+"55,#141921)"}}><small>{t("Editörün seçimi","Editor’s pick","Unsere Empfehlung")}</small><h3>{title(h)}</h3><p>{h.text[locale]}</p><em>{enter} →</em></Link>)}</div></section>
 <section><h2>{t("Macerana hazırlan","Prepare for adventure","Bereite dich vor")}</h2><div className="gd-grid gd-links">{shortcuts.map(([name,desc,url],i)=>i===0?<div className="gd-instance" key={name}><em>01</em><b><Link href={url}>Dungeon</Link> &amp; <Link href={forever+"?view=raid-guides#articles"}>Raid</Link><small>{desc}</small></b></div>:<Link key={name} href={url}><em>0{i+1}</em><b>{name}<small>{desc}</small></b><ArrowRight size={15}/></Link>)}</div></section>
 <section><h2>{t("Yaklaşan oyunlar","Upcoming games","Kommende Spiele")}</h2><Link className="gd-future" href={link(future)}><span>{art(future,"230px")}</span><b>{future.name}<small>{future.text[locale]}</small></b><em>{t("Gelişmeleri takip et","Follow updates","Neuigkeiten ansehen")} →</em></Link></section>
 </div>
}