import Image from "next/image";
import {type CSSProperties} from "react";
import Link from "next/link";
import {ArrowRight,ArrowUpRight,BarChart3,Compass,Map,Route,Pickaxe} from "lucide-react";
import {designText,wowEditions,wowEditionForHub,type Hub} from "@/lib/game-hubs";
import {localizedPath,messages,universePaths,type Locale} from "@/lib/i18n";
import {categories,categoryTitle,worldTitle} from "@/lib/universe-catalog";
import realmStyles from "./Universe.module.css";
import {getAllPostsByType} from "@/lib/posts";
import HybridHub from "./HybridHub";
import GamesDiscovery from "./GamesDiscovery";
import GuideCatalog from "./GuideCatalog";
import AllPages from "./AllPages";
import Breadcrumbs,{gameBreadcrumbs} from "./Breadcrumbs";
import GuideCards from "./GuideCards";
import {contentKind,contentText,contentViews} from "@/lib/content-kind";
import {isGuide,isNews,foreverNewsPriority,type CatalogQuery} from "@/lib/content-kind";
import {wowName} from "@/lib/wow-names-de";
import {dungeons} from "@/lib/forever-dungeons";
import HomeMotion from "./HomeMotion";
import ConceptDCarousel from "./ConceptDCarousel";
import {guideTranslation} from "@/lib/guide-translations";
import {BuildPatchBadge} from "./BuildPatchStatus";
import {hubForGuide} from "@/lib/game-hubs";
import "./concept-d.css";
import DungeonTimer from "./DungeonTimer";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
/** Keep original cover artwork for articles; expose just the crest on edition cards. */
function EditionLogo({edition,scope}:{edition:"retail"|"forever"|"classic";scope:string}){
 const id="dd-logo-"+scope+"-"+edition;
 if(edition==="retail")return <Image src="/images/wow-midnight-logo.webp" alt="" fill sizes="(max-width:520px) 36vw, (max-width:1840px) 33vw, 590px" className="object-contain"/>;
 if(edition==="forever")return <svg className="dd-edition-logo-cutout" viewBox="215 49 590 465" aria-hidden="true" focusable="false"><defs><clipPath id={id}><path d="M500 55 L549 100 Q602 111 632 139 L663 139 L663 179 Q688 225 692 296 L748 296 L749 287 L787 288 L796 303 L790 315 L766 318 L766 350 L792 354 L801 371 L791 385 L737 384 L692 377 Q676 405 662 421 L661 439 L626 440 Q572 476 549 480 L503 506 L461 470 Q405 457 375 432 L335 435 L335 405 L307 375 L230 375 L222 361 L238 349 L238 316 L224 310 L228 296 L309 296 Q310 229 334 186 L334 138 L375 139 Q414 112 456 101 Z"/></clipPath></defs><image href="/images/wow-forever-cover.webp" width="1000" height="563" clipPath={"url(#"+id+")"}/></svg>;
 return <svg className="dd-edition-logo-cutout" viewBox="112 95 670 300" aria-hidden="true" focusable="false"><defs><clipPath id={id}><path d="M121 250 L143 236 L153 207 L183 190 L200 163 L235 145 L259 139 L266 113 L363 113 Q449 86 523 112 L638 113 L628 139 L664 150 L692 169 L713 171 L735 191 L751 221 L759 245 L779 250 L757 260 L750 295 L732 319 L705 343 L676 357 L644 336 L533 336 L504 350 L449 343 L414 355 L383 338 L254 340 L224 357 L200 347 L170 326 L148 300 L139 267 Z"/></clipPath><clipPath id={id+"-word"}><rect x="239" y="353" width="430" height="34"/></clipPath><filter id={id+"-gold"} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.99  0 0 0 0 0.88  0 0 0 0 0.59  1.2 1.2 1.2 0 -1.25"/></filter></defs><image href="/images/wow-classic-logo.webp" width="900" height="506" clipPath={"url(#"+id+")"}/><g clipPath={"url(#"+id+"-word)"}><image href="/images/wow-classic-logo.webp" width="900" height="506" filter={"url(#"+id+"-gold)"}/></g></svg>;
}
const homeCopy={
 tr:{news:"Oyun Günlükleri",newsIntro:"Oyun dünyalarından en yeni gelişmeler, duyurular ve sezon haberleri.",guides:"Oyuncu Rehberleri",guideIntro:"Build’ler, başlangıç rehberleri ve maceralarını kolaylaştıracak ipuçları.",videos:"YouTube'da İzle",videoIntro:"Kanalımıza yüklenen son videolar. Birlikte keşfetmeye devam ediyoruz.",newsLabel:"HABERLER",guideLabel:"REHBERLER",videoLabel:"VİDEOLAR"},
 en:{news:"Gaming Diaries",newsIntro:"The latest updates, announcements and seasons across gaming worlds.",guides:"Player Guides",guideIntro:"Builds, beginner guides and tips for your next adventure.",videos:"Watch on YouTube",videoIntro:"The newest uploads from our channel. Keep exploring with us.",newsLabel:"NEWS",guideLabel:"GUIDES",videoLabel:"VIDEOS"},
 de:{news:"Gaming-Tagebücher",newsIntro:"Aktuelle Meldungen, Ankündigungen und Saisons aus der Spielewelt.",guides:"Spieler-Guides",guideIntro:"Charakteraufbauten, Einsteigerleitfäden und Tipps für dein nächstes Abenteuer.",videos:"Auf YouTube ansehen",videoIntro:"Die neuesten Uploads unseres Kanals. Entdecke die Welten mit uns.",newsLabel:"NACHRICHTEN",guideLabel:"LEITFÄDEN",videoLabel:"VIDEOS"}
} as const;
function ForeverAnalyticsFeature({locale}:{locale:Locale}){
 const t={
 tr:{label:"WORLD OF WARCRAFT FOREVER / VERİ MERKEZİ",title:"WoW Forever Class Analytics",description:"Class popülerliği, faction dağılımı, level 60 istatistikleri ve tarihsel trendler. Kaynakları ayrı tutan, günlük census arşivi.",cta:"Forever Analizleri’ni keşfet",insights:"Forever incelemelerini oku"},
 en:{label:"WORLD OF WARCRAFT FOREVER / DATA CENTER",title:"WoW Forever Class Analytics",description:"Explore class popularity, faction distribution, level 60 statistics and historical trends with a daily census archive that keeps sources separate.",cta:"Explore Forever Analytics",insights:"Read Forever class insights"},
 de:{label:"WORLD OF WARCRAFT FOREVER / DATENCENTER",title:"WoW Forever Klassenstatistik",description:"Klassenbeliebtheit, Fraktionsverteilung, Stufe-60-Statistiken und historische Trends mit einem täglichen Census-Archiv und getrennten Datenquellen.",cta:"Forever-Statistik entdecken",insights:"Forever-Einblicke lesen"}
 }[locale];
 const hub=localizedPath(locale,"games","hub/world-of-warcraft-forever");
 return <section className="dd-section dd-home-forever" aria-labelledby="forever-feature-title"><div className="dd-home-forever-art" aria-hidden="true"><Image src="/images/wow-forever-cover.webp" alt="" fill sizes="(max-width:640px) 100vw, (max-width:1840px) 28vw, 500px" className="object-contain"/></div><div className="dd-home-forever-copy"><span className="dd-kicker"><BarChart3 size={16} aria-hidden="true"/>{t.label}</span><h2 id="forever-feature-title">{t.title}</h2><p>{t.description}</p><div className="dd-home-forever-links"><Link className="dd-button primary" href={foreverAnalyticsPath(locale)}>{t.cta}<ArrowRight size={16}/></Link><Link className="dd-d-outline" href={hub+"?view=class-insights#articles"}>{t.insights}<ArrowRight size={15}/></Link></div></div></section>;
}
// Always place Forever news first, then retain chronological order and same-day editorial priority.
// Homepage remains compact: a maximum of six news cards.
function homeNews(posts:ReturnType<typeof getAllPostsByType>){
 const priority=(post:ReturnType<typeof getAllPostsByType>[number])=>{
  const tags=post.metadata.tags??[];
  if(foreverNewsPriority(post)===0)return 0;
  if(tags.includes("Diablo IV")||tags.includes("Diablo V")||post.metadata.category==="Diablo")return 1;
  if(tags.includes("Midnight"))return 2;
  return 3;
 };
 const day=(post:ReturnType<typeof getAllPostsByType>[number])=>post.metadata.date.slice(0,10);
 const sorted=posts.filter(isNews).sort((a,b)=>foreverNewsPriority(a)-foreverNewsPriority(b)||day(b).localeCompare(day(a))||priority(a)-priority(b)||(Date.parse(b.metadata.date)||0)-(Date.parse(a.metadata.date)||0)||a.slug.localeCompare(b.slug));
 return sorted.slice(0,6);
}
function EverpathFeature({locale}:{locale:Locale}){const t={tr:{label:"03 / KEŞİF",title:"Everpath yolculuğunu başlat",body:"Azeroth’u kendi hızında keşfet. Etkileşimli atlas, meslekler, görevler ve seyahat bilgileriyle World of Warcraft Forever maceranı planla.",atlas:"Living Atlas",prof:"Meslekler",travel:"Seyahat",cta:"Everpath’i keşfet"},en:{label:"03 / EXPLORE",title:"Start your Everpath journey",body:"Explore Azeroth at your own pace. Plan your World of Warcraft Forever adventure with an interactive atlas, professions, quests and travel information.",atlas:"Living Atlas",prof:"Professions",travel:"Travel",cta:"Explore Everpath"},de:{label:"03 / ENTDECKEN",title:"Beginne deine Everpath-Reise",body:"Entdecke Azeroth in deinem eigenen Tempo. Plane dein World-of-Warcraft-Forever-Abenteuer mit interaktivem Atlas, Berufen, Quests und Reiseinformationen.",atlas:"Living Atlas",prof:"Berufe",travel:"Reisen",cta:"Everpath entdecken"}}[locale];return <section id="everpath" className="dd-section dd-everpath-feature" aria-labelledby="everpath-feature-title"><div className="dd-everpath-art"><Image src="/images/covers/wow-world-map-blizzard.webp" alt="" fill sizes="(max-width:767px) 100vw, 40vw" className="object-cover"/><Compass size={70} strokeWidth={1.25} aria-hidden="true"/></div><div className="dd-everpath-copy"><p className="dd-kicker">{t.label} · EVERPATH</p><h2 id="everpath-feature-title">{t.title}</h2><p>{t.body}</p><div className="dd-everpath-tools"><span><Map size={16}/>{t.atlas}</span><span><Pickaxe size={16}/>{t.prof}</span><span><Route size={16}/>{t.travel}</span></div><a className="dd-button primary" href="https://everpath.zindangunlukleri.com/">{t.cta}<ArrowUpRight size={17}/></a></div></section>}
function RealmsFeature({locale}:{locale:Locale}){
 const copy={tr:{title:"Diyarları Keşfet",body:"Her dünyanın anlatılmayı bekleyen bir hikâyesi var.",label:"DİYARLAR",cta:"Tüm diyarlar"},en:{title:"Explore the Realms",body:"Every world has a story waiting to be told.",label:"REALMS",cta:"All realms"},de:{title:"Entdecke die Welten",body:"Jede Welt hat eine Geschichte, die darauf wartet, erzählt zu werden.",label:"WELTEN",cta:"Alle Welten"}}[locale];
 const base=universePaths[locale];
 return <section id="realms" className="dd-section dd-home-realms" aria-labelledby="home-realms-title">
 <div className="dd-d-heading"><p className="dd-kicker">04 / {copy.label}</p><h2 id="home-realms-title">{locale==="tr"?<>Diyarları <span>Keşfet</span></>:copy.title}</h2><p>{copy.body}</p><Link href={base} className="dd-text-link">{copy.cta}<ArrowRight size={16}/></Link></div>
 <div className={"dd-hub-grid "+realmStyles.cards}>{categories.map((category,i)=><Link key={category.id} href={base+"/hub/"+category.id} className="dd-hub-card group" style={{"--hub-accent":["#ffc481","#82c2ff","#e7beff"][i]} as CSSProperties}><Image src={"/images/universes/"+category.id+".webp"} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1000px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500"/><div className="dd-hub-fade"/><div className="dd-hub-info"><h3>{categoryTitle(locale,category.id)}</h3><p>{category.worlds.map(([slug,name])=>worldTitle(locale,slug,name)).join(" · ")}</p><ArrowUpRight size={18}/></div></Link>)}</div>
 </section>
}
function HomeDigestRow({post,locale,index}:{post:ReturnType<typeof getAllPostsByType>[number];locale:Locale;index?:number}){
 const t=guideTranslation(post,locale),hub=hubForGuide(post.slug);
 const date=new Date(post.metadata.date).toLocaleDateString(locale,{year:"numeric",month:"short",day:"numeric"});
 return <Link className={"dd-d-digest-row"+(index!==undefined?" indexed":"")} href={localizedPath(locale,"games",post.slug)}>{index!==undefined&&<span className="dd-d-index">{String(index).padStart(2,"0")}</span>}<div><p className="dd-kicker">{date}{hub?" · "+hub.name:""}</p><h3>{t.title}</h3><BuildPatchBadge post={post} locale={locale}/>{index===undefined&&<span className="dd-text-link">{{tr:"Haberi oku",en:"Read news",de:"Nachricht lesen"}[locale]} <ArrowUpRight size={14}/></span>}</div>{index!==undefined&&<ArrowUpRight size={16} aria-hidden="true"/>}</Link>
}
export async function DungeonHome({locale}:{locale:Locale}){
 const d=designText[locale],m=messages[locale],copy=homeCopy[locale];
 const posts=getAllPostsByType("oyun"),news=homeNews(posts),guides=posts.filter(isGuide).slice(0,5);
 return <div className="dd-shell dd-home dd-home-concept-d"><HomeMotion/>
  <ConceptDCarousel locale={locale} title={d.heroTitle} eyebrow={d.eyebrow} intro={m.intro} browse={d.browse}/>
  <nav className="dd-home-jump" aria-label={m.explore}><a href="#latest-news"><span>01</span><span className="dd-d-jump-label">{copy.news}<ArrowRight size={16} aria-hidden="true"/></span></a><a href="#player-guides"><span>02</span><span className="dd-d-jump-label">{copy.guides}<ArrowRight size={16} aria-hidden="true"/></span></a><a href="#realms"><span>03</span><span className="dd-d-jump-label">{{tr:"Diyarları Keşfet",en:"Explore the Realms",de:"Entdecke die Welten"}[locale]}<ArrowRight size={16} aria-hidden="true"/></span></a></nav>
  <section className="dd-d-raid-wrap"><div className="dd-d-heading"><p className="dd-kicker">WoW Forever · {{tr:"Raid takvimi",en:"Raid schedule",de:"Raid-Zeitplan"}[locale]}</p><h2>{{tr:"Macera için ",en:"Get ready for ",de:"Bereit für "}[locale]}<span>{{tr:"hazır ol.",en:"adventure.",de:"dein Abenteuer."}[locale]}</span></h2><p>{{tr:"Bir sonraki haftalık reseti ve raid rehberlerini tek yerden takip et.",en:"Track the next weekly reset and raid guides in one place.",de:"Verfolge den nächsten Wochenreset und die Raid-Guides an einem Ort."}[locale]}</p></div><DungeonTimer locale={locale} initialNow={Date.now()}/></section>
  <section id="latest-news" className="dd-section dd-home-news"><div className="dd-d-heading"><p className="dd-kicker">01 / {copy.newsLabel}</p><h2>{locale==="tr"?<>Oyun <span>Günlükleri</span></>:copy.news}</h2><p>{copy.newsIntro}</p></div><GuideCards posts={news.slice(0,3)} locale={locale} imageSizes="(max-width:640px) 100vw, (max-width:1000px) 50vw, 480px"/><div className="dd-d-compact-news">{news.slice(3).map(p=><HomeDigestRow key={p.slug} post={p} locale={locale}/>)}</div><div className="dd-d-section-action"><Link className="dd-d-outline" href={localizedPath(locale,"games")+"?view=news#articles"}>{{tr:"Tüm haberler",en:"All news",de:"Alle Nachrichten"}[locale]}<ArrowRight size={16}/></Link></div></section>
  <ForeverAnalyticsFeature locale={locale}/>
  <section id="player-guides" className="dd-section dd-home-guides"><div className="dd-section-head"><div><p className="dd-kicker">02 / {copy.guideLabel}</p><h2>{copy.guides}</h2><p>{copy.guideIntro}</p></div></div><div className="dd-d-guide-composition"><GuideCards posts={guides.slice(0,1)} locale={locale} imageSizes="(max-width:800px) 100vw, 800px"/><div className="dd-d-guide-digest">{guides.slice(1).map((p,i)=><HomeDigestRow key={p.slug} post={p} locale={locale} index={i+2}/>)}<div className="dd-d-guide-all"><Link className="dd-d-outline" href={localizedPath(locale,"games")+"?view=guides#articles"}>{{tr:"Tüm rehberleri keşfet",en:"Explore all guides",de:"Alle Guides entdecken"}[locale]}<ArrowRight size={16}/></Link></div></div></div></section>
  <RealmsFeature locale={locale}/>
  <EverpathFeature locale={locale}/>
 </div>
}
export function GameIndex({locale,query={}}:{locale:Locale;query?:CatalogQuery}){return <div className="dd-shell dd-games-index"><Breadcrumbs locale={locale} items={gameBreadcrumbs(locale)}/><GamesDiscovery locale={locale} analytics={foreverAnalyticsPath(locale)}/><GuideCatalog posts={getAllPostsByType("oyun").map(({slug,metadata})=>({slug,metadata}))} locale={locale} query={query}/><AllPages locale={locale} items={getAllPostsByType("oyun").map(p=>({href:localizedPath(locale,"games",p.slug),title:guideTranslation(p,locale).title}))}/></div>}

const editionCopy={
 tr:{choose:"Azeroth deneyimini seç",back:"World of Warcraft merkezine dön",explore:"Keşfet",news:"Haberler",guides:"Rehberler",dungeons:"Dungeon rehberleri",raids:"Raid rehberleri",analytics:"Forever analizleri",insights:"Forever incelemeleri",lore:"Ortak Warcraft Lore",classicTitle:"Classic dungeon referansları",classicNote:"Aşağıdaki liste klasik zindanların ortak referansıdır. Rehberlerdeki Forever'a özgü değişiklikler, loot verileri ve önerilen seviyeler Classic için doğrulanmış sayılmaz.",openReference:"Ortak rehbere git",level:"Referans seviye",retailNote:"Midnight haberleri ve güncellemeleri. Housing, koleksiyonlar ve diğer rehberler hazır oldukça bu alana eklenecek.",common:"Ortak Warcraft içerikleri"},
 en:{choose:"Choose your Azeroth experience",back:"Back to the World of Warcraft hub",explore:"Explore",news:"News",guides:"Guides",dungeons:"Dungeon guides",raids:"Raid guides",analytics:"Forever analytics",insights:"Forever insights",lore:"Shared Warcraft lore",classicTitle:"Classic dungeon references",classicNote:"This list is a shared reference for classic dungeons. Forever-specific changes, loot data and recommended levels in the linked guides are not verified for Classic.",openReference:"Open shared reference",level:"Reference level",retailNote:"Midnight news and updates. Housing, collections and other guides will be added as they become available.",common:"Shared Warcraft content"},
 de:{choose:"Wähle dein Azeroth-Erlebnis",back:"Zurück zur World-of-Warcraft-Übersicht",explore:"Entdecken",news:"Nachrichten",guides:"Guides",dungeons:"Dungeon-Guides",raids:"Raid-Guides",analytics:"Forever-Statistiken",insights:"Forever-Einblicke",lore:"Gemeinsame Warcraft-Lore",classicTitle:"Classic-Dungeon-Referenzen",classicNote:"Diese Liste dient als gemeinsame Referenz für klassische Dungeons. Forever-spezifische Änderungen, Beutedaten und empfohlene Stufen in den verlinkten Guides sind für Classic nicht bestätigt.",openReference:"Gemeinsame Referenz öffnen",level:"Referenzstufe",retailNote:"Midnight-Nachrichten und Updates. Housing, Sammlungen und weitere Guides werden ergänzt, sobald sie verfügbar sind.",common:"Gemeinsame Warcraft-Inhalte"}
} as const;
function WowEditionCards({locale}:{locale:Locale}){
 const t=editionCopy[locale];
 return <section id="editions" className="dd-section dd-edition-section" aria-labelledby="dd-edition-heading"><div className="dd-section-head"><h2 id="dd-edition-heading">{t.choose}</h2></div><div className="dd-edition-grid">{wowEditions.map(e=><Link key={e.id} href={localizedPath(locale,"games","hub/"+e.id)} className={"dd-edition-card dd-edition-"+e.edition} style={{"--edition-accent":e.accent} as CSSProperties}><div className="dd-edition-art"><EditionLogo edition={e.edition} scope="picker"/></div><div className="dd-edition-card-body"><span className="dd-kicker">{e.subtitle}</span><h3>{e.name}</h3><p>{e.text[locale]}</p><span className="dd-edition-cta">{t.explore}<ArrowRight size={16}/></span></div></Link>)}</div></section>;
}
function EditionSharedLinks({locale}:{locale:Locale}){
 const t=editionCopy[locale],parent=localizedPath(locale,"games","hub/world-of-warcraft");
 return <nav className="dd-edition-shared-links" aria-label={t.explore}><Link href={parent+"?view=lore#articles"}>{t.lore}<ArrowRight size={14} aria-hidden="true"/></Link><Link href={parent+"?view=news#articles"}>{t.common}<ArrowRight size={14} aria-hidden="true"/></Link></nav>;
}
function ClassicReferences({locale}:{locale:Locale}){
 const t=editionCopy[locale],forever=localizedPath(locale,"games","hub/world-of-warcraft-forever");
 return <section id="articles" className="dd-section dd-classic-reference"><div className="dd-section-head"><h2>{t.classicTitle}</h2></div><p className="dd-classic-note">{t.classicNote}</p><div className="dd-classic-grid">{dungeons.filter(d=>d.kind==="classic").sort((a,b)=>a.min-b.min||a.name.localeCompare(b.name)).map(d=><Link key={d.id} href={forever+"?view=dungeon-guides&dungeon="+encodeURIComponent(d.id)+"#articles"} className="dd-classic-card"><span className="dd-kicker">{wowName(d.zone,locale)}</span><h3>{wowName(d.name,locale)}</h3><p>{t.level}: {d.min}–{d.max}</p><span className="dd-edition-cta">{t.openReference}<ArrowUpRight size={15}/></span></Link>)}</div></section>;
}

export async function GameHub({locale,hub,query={}}:{locale:Locale;hub:Hub;query?:CatalogQuery}){
 const posts=getAllPostsByType("oyun").filter(p=>(hub.slugs as readonly string[]).includes(p.slug));
 const summaries=posts.map(({slug,metadata})=>({slug,metadata}));
 if(["world-of-warcraft-forever","diablo-iv","baldurs-gate-3"].includes(hub.id))return <HybridHub hub={hub} locale={locale} query={query} posts={summaries}/>;
 const parent=hub.id==="world-of-warcraft",edition=wowEditionForHub(hub.id),classic=edition?.edition==="classic";
 const t=editionCopy[locale],copy=contentText[locale];
 const label=(tr:string,en:string,de:string)=>({tr,en,de}[locale]);
 const root=localizedPath(locale,"games","hub/"+hub.id);
 const view=typeof query.view==="string"?query.view:"";
 const special=parent&&["class-analytics","raid-guides","dungeon-guides","class-insights"].includes(view);
 const sections=contentViews.filter(v=>summaries.some(p=>contentKind(p)===v));
 const gameType:Record<string,string>={"diablo-v":"ARPG","path-of-exile":"ARPG","magic-the-gathering":"TCG",divinity:"CRPG","dungeons-dragons":"TTRPG","world-of-darkness":"TTRPG","elder-scrolls":"RPG"};
 const world:Record<string,string>={"diablo-v":"Sanctuary","path-of-exile":"Wraeclast","magic-the-gathering":label("Çoklu Evren","Multiverse","Multiversum"),divinity:"Rivellon","dungeons-dragons":"Forgotten Realms","world-of-darkness":"World of Darkness","elder-scrolls":"Tamriel"};
 const title=edition?.edition==="retail"?"WoW Midnight":hub.name;
 const latest=summaries.length>=4&&!parent&&!view?summaries.slice(0,3):[];
 const jump=parent?"#editions":"#articles";
 const action=parent?t.choose:classic?t.dungeons:copy.all;
 return <div id="overview" className="dd-shell hp hp-library" style={{"--tone":hub.accent} as CSSProperties}>
 <Breadcrumbs locale={locale} items={gameBreadcrumbs(locale,hub)}/>
 <header className="hp-hero"><Image src={edition?"/images/games/wow1.webp":hub.image} fill priority alt="" sizes="(max-width:1440px) 100vw,1376px" className={hub.id==="magic-the-gathering"?"hp-emblem":""}/>
 <div><small>{gameType[hub.id]||"MMORPG"} / {world[hub.id]||"Azeroth"}</small><h1>{title}</h1><p>{hub.text[locale]}</p>
 <div className="hp-actions"><Link href={jump}>{action} →</Link>
 {edition?<Link href={localizedPath(locale,"games","hub/world-of-warcraft")}>{t.choose} →</Link>:parent?<Link href="https://everpath.zindangunlukleri.com/">Everpath ↗</Link>:<Link href={localizedPath(locale,"games")}>{messages[locale].games} →</Link>}</div></div></header>
 <nav className="hp-nav" aria-label={title}><Link href={root+"#overview"} aria-current={!view?"page":undefined}>{label("Genel Bakış","Overview","Überblick")}</Link>
 {parent&&<Link href="#editions">{label("Sürümler","Editions","Versionen")}</Link>}
 {classic&&<Link href="#articles">{t.dungeons}</Link>}
 {sections.map(v=><Link key={v} aria-current={view===v?"page":undefined} href={root+"?view="+v+"#articles"}>{copy[v]}</Link>)}
 </nav>
 <div className="hp-meta"><b><small>{label("Tür","Genre","Genre")}</small>{gameType[hub.id]||"MMORPG"}</b><b><small>{label("Dünya","World","Welt")}</small>{world[hub.id]||"Azeroth"}</b>
 {parent?<b><small>{label("Sürümler","Editions","Versionen")}</small>Forever · Midnight · Classic</b>:classic?<b><small>{label("Seviye","Level","Stufe")}</small>1–60</b>:<b><small>{copy.all}</small>{posts.length}</b>}
 <Link href={localizedPath(locale,"games")}>{messages[locale].games} →</Link></div>
 {parent&&<WowEditionCards locale={locale}/>}
 {latest.length>0&&<section><header><h2>{label("Öne çıkanlar","Highlights","Im Fokus")}</h2></header><div className="hp-news">{latest.map((p,i)=><Link key={p.slug} href={localizedPath(locale,"games",p.slug)}><span><Image src={p.metadata.coverImage||hub.image} alt="" fill sizes={i?"180px":"840px"}/></span><div><small>{copy[contentKind(p)]}</small><h3>{guideTranslation(p,locale).title}</h3><em>{t.explore} →</em></div></Link>)}</div></section>}
 {classic&&!posts.length?<ClassicReferences locale={locale}/>:posts.length>0&&<div className={special?"hp-detail dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-forever":"dd-games-index hp-list"}>
 <GuideCatalog key={view} posts={summaries} locale={locale} hubId={hub.id} embedded={special} compactHub={!special} query={query}/></div>}
 {edition&&<EditionSharedLinks locale={locale}/>}
 <AllPages locale={locale} items={summaries.map(p=>({href:localizedPath(locale,"games",p.slug),title:guideTranslation(p,locale).title}))}/>
 </div>
}
