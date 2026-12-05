import Image from "next/image";
import {Suspense,type CSSProperties} from "react";
import Link from "next/link";
import {ArrowRight,ArrowUpRight,Play,BarChart3} from "lucide-react";
import {hubs,designText,type Hub} from "@/lib/game-hubs";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {getAllPostsByType} from "@/lib/posts";
import {fetchYouTubeVideos,fetchLatestChannelVideos,fetchPublicChannelVideos,type VideoItem,type ChannelVideo} from "@/lib/youtube";
import GuideCatalog from "./GuideCatalog";
import GuideCards from "./GuideCards";
import {GUIDE_CARD_SIZES,HOME_CARD_SIZES,HOME_VIDEO_SIZES,CONTENT_IMAGE_SIZES} from "@/lib/image-sizes";
import BrandMark from "./BrandMark";
import {isGuide,isNews,type CatalogQuery} from "@/lib/content-kind";
import HomeMotion from "./HomeMotion";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";
const youtube="https://www.youtube.com/@gg_asli";
async function getVideos(){const apiVideos=await fetchLatestChannelVideos();const latest=apiVideos.length>=4?apiVideos:await fetchPublicChannelVideos();if(latest.length>=4)return Array.from(new Map(latest.map(v=>[v.id,v])).values()).slice(0,4);const fallback=(await Promise.all([fetchYouTubeVideos("DnD"),fetchYouTubeVideos("BG3"),fetchYouTubeVideos("Diablo")])).flat();return Array.from(new Map([...apiVideos,...latest,...fallback].map(v=>[v.id,v])).values()).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,4);}
function WowCollage(){
 const editions=[{name:"Midnight",image:"/images/wow-midnight-logo.webp"},{name:"Forever",image:"/images/wow-forever-cover.webp"},{name:"Classic",image:"/images/wow-classic-logo.webp"}];
 return <div className="dd-wow-collage" role="img" aria-label="World of Warcraft: Midnight, Forever and Classic">{editions.map(e=><div key={e.name} className={"dd-wow-edition dd-wow-"+e.name.toLowerCase()}><Image src={e.image} alt="" fill sizes="(max-width:767px) 25vw, 30vw" className="object-contain"/></div>)}</div>;
}
function HubCards({locale}:{locale:Locale}){
 return <div className="dd-hub-grid">{hubs.map(h=><Link key={h.id} href={localizedPath(locale,"games","hub/"+h.id)} style={{"--hub-accent":h.accent} as CSSProperties} className={"dd-hub-card group"+(h.id==="world-of-warcraft"?" dd-wow-hub":(h.id==="magic-the-gathering"||h.id==="diablo-v")?" dd-wow-hub dd-mtg-hub":"")}>{h.id==="world-of-warcraft"?<WowCollage/>:(h.id==="magic-the-gathering"||h.id==="diablo-v")?<div className="dd-mtg-art"><Image src={h.image} alt={h.name} fill sizes="(max-width:767px) 100vw, 850px" className="object-contain"/></div>:<Image src={h.image} alt={h.name} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500"/>}<div className="dd-hub-fade"/><div className="dd-hub-info"><span className="dd-kicker" style={{color:h.accent}}>{h.slugs.length?String(h.slugs.length).padStart(2,"0")+" / "+({tr:"İÇERİK",en:"ARTICLES",de:"BEITRÄGE"}[locale]):designText[locale].gameLabel}</span><h3>{h.name}</h3><p>{h.text[locale]}</p><ArrowUpRight size={18}/></div></Link>)}</div>
}
function VideoCards({videos,locale,imageSizes=GUIDE_CARD_SIZES}:{videos:(VideoItem|ChannelVideo)[];locale:Locale;imageSizes?:string}){
 const d=designText[locale],m=messages[locale];
 if(!videos.length)return <div className="dd-empty">{m.empty} <a className="dd-text-link" href={youtube} target="_blank" rel="noreferrer">{m.watch} <ArrowUpRight size={15}/></a></div>;
 return <div className="dd-video-grid">{videos.map(v=><a key={v.id} href={"https://www.youtube.com/watch?v="+v.id} target="_blank" rel="noreferrer" className="dd-guide-card group"><div className="dd-guide-image"><Image fill sizes={imageSizes} alt={v.title} src={"https://img.youtube.com/vi/"+v.id+"/hqdefault.jpg"} className="object-cover"/><span className="dd-video-play"><Play size={20} fill="currentColor"/></span></div><div className="dd-guide-info"><span className="dd-kicker">{d.videoLabel}{v.category!=="YouTube"?" · "+v.category:""}{v.date&&" · "+new Date(v.date).toLocaleDateString(locale,{month:"short",day:"numeric",year:"numeric"})}</span><h3>{v.title}</h3></div></a>)}</div>
}
function HomeVideoFallback({locale}:{locale:Locale}){
 const loading={tr:"Videolar yükleniyor…",en:"Loading videos…",de:"Videos werden geladen…"}[locale];
 return <div role="status" aria-busy="true"><span className="sr-only">{loading}</span><div className="dd-video-grid" aria-hidden="true">{Array.from({length:4},(_,i)=><div key={i} className="dd-guide-card"><div className="dd-guide-image" style={{background:"var(--dd-raised)"}}/><div className="dd-guide-info" style={{minHeight:104}}><span className="block h-3 w-1/2 rounded dd-theme-skeleton"/><span className="block h-4 w-5/6 rounded dd-theme-skeleton"/></div></div>)}</div></div>;
}
async function HomeLatestVideos({locale}:{locale:Locale}){
 return <VideoCards videos={await getVideos()} locale={locale} imageSizes={HOME_VIDEO_SIZES}/>;
}
const homeCopy={
 tr:{news:"Diyarlardan Haberler",newsIntro:"Oyun dünyalarından en yeni gelişmeler, duyurular ve sezon haberleri.",guides:"Oyuncu Rehberleri",guideIntro:"Build’ler, başlangıç rehberleri ve maceralarını kolaylaştıracak ipuçları.",videos:"YouTube'da İzle",videoIntro:"Kanalımıza yüklenen son videolar. Birlikte keşfetmeye devam ediyoruz.",newsLabel:"HABERLER",guideLabel:"REHBERLER",videoLabel:"VİDEOLAR"},
 en:{news:"News from the Realms",newsIntro:"The latest updates, announcements and seasons across gaming worlds.",guides:"Player Guides",guideIntro:"Builds, beginner guides and tips for your next adventure.",videos:"Watch on YouTube",videoIntro:"The newest uploads from our channel. Keep exploring with us.",newsLabel:"NEWS",guideLabel:"GUIDES",videoLabel:"VIDEOS"},
 de:{news:"Nachrichten aus den Reichen",newsIntro:"Aktuelle Meldungen, Ankündigungen und Saisons aus der Spielewelt.",guides:"Spielleitfäden",guideIntro:"Charakteraufbauten, Einsteigerleitfäden und Tipps für dein nächstes Abenteuer.",videos:"Auf YouTube ansehen",videoIntro:"Die neuesten Uploads unseres Kanals. Entdecke die Welten mit uns.",newsLabel:"NACHRICHTEN",guideLabel:"LEITFÄDEN",videoLabel:"VIDEOS"}
} as const;
function ForeverAnalyticsFeature({locale}:{locale:Locale}){
 const t={
 tr:{label:"WORLD OF WARCRAFT FOREVER / VERİ MERKEZİ",title:"WoW Forever Class Analytics",description:"Class popülerliği, faction dağılımı, level 60 istatistikleri ve tarihsel trendler. Kaynakları ayrı tutan, günlük census arşivi.",cta:"Forever Analizleri’ni keşfet",insights:"Forever incelemelerini oku"},
 en:{label:"WORLD OF WARCRAFT FOREVER / DATA CENTER",title:"WoW Forever Class Analytics",description:"Explore class popularity, faction distribution, level 60 statistics and historical trends with a daily census archive that keeps sources separate.",cta:"Explore Forever Analytics",insights:"Read Forever class insights"},
 de:{label:"WORLD OF WARCRAFT FOREVER / DATENCENTER",title:"WoW Forever Klassenstatistik",description:"Klassenbeliebtheit, Fraktionsverteilung, Stufe-60-Statistiken und historische Trends mit einem täglichen Census-Archiv und getrennten Datenquellen.",cta:"Forever-Statistik entdecken",insights:"Forever-Einblicke lesen"}
 }[locale];
 const hub=localizedPath(locale,"games","hub/world-of-warcraft");
 return <section className="dd-section dd-home-forever" aria-labelledby="forever-feature-title"><div className="dd-home-forever-art" aria-hidden="true"><Image src="/images/wow-forever-cover.webp" alt="" fill sizes="(max-width:640px) 100vw, 320px" className="object-contain"/></div><div className="dd-home-forever-copy"><span className="dd-kicker"><BarChart3 size={16} aria-hidden="true"/>{t.label}</span><h2 id="forever-feature-title">{t.title}</h2><p>{t.description}</p><div className="dd-home-forever-links"><Link className="dd-button primary" href={foreverAnalyticsPath(locale)}>{t.cta}<ArrowRight size={16}/></Link><Link className="dd-text-link" href={hub+"?view=class-insights#articles"}>{t.insights}<ArrowRight size={15}/></Link></div></div></section>;
}
// Keep newer publication days first; apply editorial priority within each day.
// A same-day release batch stays together instead of being cut off at four cards.
function homeNews(posts:ReturnType<typeof getAllPostsByType>){
 const priority=(post:ReturnType<typeof getAllPostsByType>[number])=>{
  const tags=post.metadata.tags??[];
  if(tags.includes("Forever"))return 0;
  if(tags.includes("Diablo IV")||tags.includes("Diablo V")||post.metadata.category==="Diablo")return 1;
  if(tags.includes("Midnight"))return 2;
  return 3;
 };
 const day=(post:ReturnType<typeof getAllPostsByType>[number])=>post.metadata.date.slice(0,10);
 const sorted=posts.filter(isNews).sort((a,b)=>day(b).localeCompare(day(a))||priority(a)-priority(b)||(Date.parse(b.metadata.date)||0)-(Date.parse(a.metadata.date)||0)||a.slug.localeCompare(b.slug));
 const cutoff=sorted[3];
 return cutoff&&day(cutoff)?sorted.filter((p,i)=>i<4||day(p)===day(cutoff)):sorted.slice(0,4);
}
export async function DungeonHome({locale}:{locale:Locale}){
 const d=designText[locale],m=messages[locale],copy=homeCopy[locale];
 const posts=getAllPostsByType("oyun"),news=homeNews(posts),guides=posts.filter(isGuide).slice(0,4);
 return <div className="dd-shell dd-home"><HomeMotion/>
  <section className="dd-hero"><div className="dd-hero-content"><span className="dd-kicker">{d.eyebrow}</span><h1>{d.heroTitle}</h1><p className="dd-hero-line">{d.heroLine}</p><p className="dd-hero-description">{m.intro}</p><div className="dd-actions"><Link className="dd-button primary" href={localizedPath(locale,"games")}>{d.browse}<ArrowRight size={18}/></Link><a className="dd-button secondary" href={youtube} target="_blank" rel="noreferrer"><Play size={16}/>{m.watch}</a></div></div><div className="dd-hero-art" aria-hidden="true"><div className="dd-orbit orbit-one"/><div className="dd-orbit orbit-two"/><div className="dd-orbit orbit-three"/><BrandMark className="dd-hero-mark"/><span className="dd-art-caption" lang="en">DUNGEON<br/>DIARIES</span></div><div className="dd-hero-index">D / D</div></section>
  <nav className="dd-home-jump" aria-label={m.explore}><a href="#latest-news"><span>01</span>{copy.news}<ArrowRight size={15}/></a><a href="#player-guides"><span>02</span>{copy.guides}<ArrowRight size={15}/></a><a href="#latest-videos"><span>03</span>{copy.videos}<ArrowRight size={15}/></a></nav>
  <section id="latest-news" className="dd-section dd-home-news"><div className="dd-section-head"><div><p className="dd-kicker">01 / {copy.newsLabel}</p><h2>{copy.news}</h2><p>{copy.newsIntro}</p></div><Link className="dd-text-link" href={localizedPath(locale,"games")+"?view=news#articles"}>{d.viewAll}<ArrowRight size={16}/></Link></div><GuideCards posts={news} locale={locale} imageSizes={HOME_CARD_SIZES}/></section>
  <ForeverAnalyticsFeature locale={locale}/>
  <section id="player-guides" className="dd-section dd-home-guides"><div className="dd-section-head"><div><p className="dd-kicker">02 / {copy.guideLabel}</p><h2>{copy.guides}</h2><p>{copy.guideIntro}</p></div><Link className="dd-text-link" href={localizedPath(locale,"games")+"?view=guides#articles"}>{d.viewAll}<ArrowRight size={16}/></Link></div><GuideCards posts={guides} locale={locale} imageSizes={HOME_CARD_SIZES}/></section>
  <section id="latest-videos" className="dd-section dd-home-videos"><div className="dd-section-head"><div><p className="dd-kicker">03 / {copy.videoLabel}</p><h2>{copy.videos}</h2><p>{copy.videoIntro}</p></div><a className="dd-text-link" href={youtube} target="_blank" rel="noreferrer">{m.watch}<ArrowUpRight size={16}/></a></div><Suspense fallback={<HomeVideoFallback locale={locale}/>}><HomeLatestVideos locale={locale}/></Suspense></section>
 </div>
}
export function GameIndex({locale,query={}}:{locale:Locale;query?:CatalogQuery}){const d=designText[locale];return <div className="dd-shell dd-games-index"><section className="dd-page-head"><p className="dd-kicker">{d.gameLabel} / {hubs.length}</p><h1>{d.hubTitle}</h1><p>{d.hubIntro}</p></section><HubCards locale={locale}/><GuideCatalog posts={getAllPostsByType("oyun").map(({slug,metadata})=>({slug,metadata}))} locale={locale} query={query}/></div>}
export async function GameHub({locale,hub,query={}}:{locale:Locale;hub:Hub;query?:CatalogQuery}){
 const d=designText[locale],posts=getAllPostsByType("oyun").filter(p=>(hub.slugs as readonly string[]).includes(p.slug));
 const videos=hub.category?await fetchYouTubeVideos(hub.category):[];
 const warcraft=hub.id==="world-of-warcraft";
 return <div className="dd-shell dd-games-hub dd-warcraft-hub dd-game-portal" style={{"--hub-accent":hub.accent} as CSSProperties}>
  <Link href={localizedPath(locale,"games")} className="dd-text-link dd-warcraft-back">← {d.back}</Link>
  <section className="dd-warcraft-hero" aria-labelledby="game-hub-title">
   {warcraft?<div className="dd-warcraft-hero-scene" aria-hidden="true"><div className="dd-warcraft-faction alliance"/><div className="dd-warcraft-faction horde"/></div>:<div className={"dd-portal-art"+(hub.id==="magic-the-gathering"?" is-logo":"")} aria-hidden="true"><Image priority src={hub.image} alt="" fill sizes={CONTENT_IMAGE_SIZES} className="object-cover"/></div>}
   <div className="dd-warcraft-hero-center">
    {warcraft&&<div className="dd-warcraft-logo" aria-hidden="true"/>}
    <h1 id="game-hub-title" className={warcraft?"sr-only":"dd-portal-title"}>{hub.name}</h1>
    <p className="dd-warcraft-brand" lang="en">DUNGEON DIARIES</p><p className="dd-warcraft-subtitle">{hub.text[locale]}</p>
    {warcraft&&<a className="dd-warcraft-everpath" href="https://everpath.zindangunlukleri.com/" target="_blank" rel="noopener noreferrer">{({tr:"Everpath’i aç",en:"Open Everpath",de:"Everpath öffnen"}[locale])}<ArrowUpRight size={15}/></a>}
   </div>
  </section>
  <GuideCatalog posts={posts.map(({slug,metadata})=>({slug,metadata}))} locale={locale} hubId={hub.id} query={query}/>
  {hub.category&&<section className="dd-section dd-portal-videos"><div className="dd-section-head"><div><h2>{d.videos}</h2><p>{d.videoNote}</p></div></div><VideoCards videos={videos} locale={locale}/></section>}
 </div>
}
