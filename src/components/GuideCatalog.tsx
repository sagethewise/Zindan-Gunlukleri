"use client";
import {BuildPatchBadge} from "./BuildPatchStatus";
import {useEffect,useMemo,useRef,useState,useSyncExternalStore} from "react";
import {usePathname} from "next/navigation";
import {Search,BookOpen,Newspaper,ScrollText,Swords,BarChart3,Scale,PawPrint,Compass,ArrowUpRight,ChevronLeft,ChevronRight,Castle} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {designText,hubs,findHub,wowEditions} from "@/lib/game-hubs";
import type {PostSummary} from "@/lib/types";
import {tagSearchText} from "@/lib/tag-translations";
import {guideTranslation} from "@/lib/guide-translations";
import {catalogQueryString,contentInView,contentLabel,contentText,contentViews,isGossip,foreverNewsPriority,type CatalogQuery,type ContentView,hubCatalogView} from "@/lib/content-kind";
import GuideCards from "./GuideCards";
import {CATALOG_CARD_SIZES} from "@/lib/image-sizes";
import dynamic from "next/dynamic";
import {foreverAnalyticsPath} from "@/lib/forever-analytics-seo";

// Load only the requested guide. Keep SSR for deep links and crawlers.
const RaidGuides=dynamic(()=>import("./RaidGuides"));
const DungeonGuides=dynamic(()=>import("./DungeonGuides"));
const ClassAnalytics=dynamic(()=>import("./ClassAnalytics"));

function subscribe(listener:()=>void) {
 window.addEventListener("popstate",listener);
 window.addEventListener("dd-catalog-change",listener);
 return()=>{window.removeEventListener("popstate",listener);window.removeEventListener("dd-catalog-change",listener)};
}
const currentSearch=()=>window.location.search.slice(1);
const tabIcons={guides:BookOpen,news:Newspaper,lore:ScrollText,"class-insights":Swords};
const analysisSlugs=["wow-forever-class-population-december-2026","wow-forever-rogue-mage-warlock-analysis","wow-forever-hunter-level-60-paradox","wow-forever-leveling-class-analysis","wow-forever-casual-class-analysis","wow-forever-hybrid-class-comparison","wow-forever-endgame-class-outlook"];
const analysisIcons=[BarChart3,Scale,PawPrint,BarChart3,Compass,Scale,Swords];
const guideTopics=["all","legacy","reputation","professions","class","camping","dungeons"] as const;
type GuideTopic=typeof guideTopics[number];
const topicLabels={
 tr:{title:"Hızlı Rehberler",label:"Rehber kategorisi",all:"Tümü",legacy:"Legacy",reputation:"Reputation",professions:"Profession",class:"Class",camping:"Camping",dungeons:"Dungeon"},
 en:{title:"Quick Guides",label:"Guide category",all:"All",legacy:"Legacy",reputation:"Reputation",professions:"Professions",class:"Class",camping:"Camping",dungeons:"Dungeon"},
 de:{title:"Schnell-Guides",label:"Guide-Kategorie",all:"Alle",legacy:"Legacy",reputation:"Ruf",professions:"Berufe",class:"Klassen",camping:"Camping",dungeons:"Dungeons"}
} as const;
const topicTags:Record<Exclude<GuideTopic,"all">,string[]>={legacy:["legacy","legacy system"],reputation:["reputation"],professions:["professions","profession","crafting"],class:["class","classes","class insights","class analysis","build","builds","leveling","druid","hunter","mage","paladin","priest","rogue","shaman","warlock","warrior"],camping:["camping","camp"],dungeons:["dungeon","dungeons"]};
function inGuideTopic(p:PostSummary,topic:GuideTopic){return topic==="all"||(p.metadata.tags??[]).some(tag=>topicTags[topic].includes(tag.toLowerCase()))}
function PortalRows({posts,locale}:{posts:PostSummary[];locale:Locale}){return <div className="dd-warcraft-rows">{posts.map(p=>{const t=guideTranslation(p,locale),index=analysisSlugs.indexOf(p.slug),Icon=index<0?ArrowUpRight:analysisIcons[index];return <Link key={p.slug} href={localizedPath(locale,"games",p.slug)} className="dd-warcraft-row group"><div className="dd-warcraft-row-art">{p.metadata.coverImage?<Image src={p.metadata.coverImage} alt="" fill sizes="(max-width:400px) calc(100vw - 48px), (max-width:700px) 34vw, (max-width:767px) 32vw, (max-width:1285px) 28vw, 360px" className="object-cover"/>:<div className="dd-image-fallback">DD</div>}</div><div className="dd-warcraft-row-copy"><span className="dd-warcraft-row-kind"><Icon size={17} aria-hidden="true"/>{contentLabel(p,locale)}</span><h3>{t.title}</h3><BuildPatchBadge post={p} locale={locale}/><p>{t.summary.replace(/\*\*/g,"")}</p><time dateTime={p.metadata.date}>{new Date(p.metadata.date).toLocaleDateString(locale,{day:"numeric",month:"short",year:"numeric"})}</time></div><Icon className="dd-warcraft-watermark" size={100} aria-hidden="true"/></Link>})}</div>}

export default function GuideCatalog({posts,locale,hubId,query={},compactHub=false,embedded=false}:{embedded?:boolean;compactHub?:boolean;posts:PostSummary[];locale:Locale;hubId?:string;query?:CatalogQuery}){
 const pathname=usePathname(),initialSearch=catalogQueryString(query);
 const searchString=useSyncExternalStore(subscribe,currentSearch,()=>initialSearch);
 const params=useMemo(()=>new URLSearchParams(searchString),[searchString]);
 const d=designText[locale],m=messages[locale],copy=contentText[locale],portal=Boolean(hubId)&&!compactHub;
 const requestedGame=params.get("game")??"";
 const filter=hubId??(hubs.some(h=>h.id===requestedGame)?requestedGame:""),search=params.get("q")??"",sort=params.get("sort")==="oldest"?"oldest":"newest";
 const editionFilter=hubId==="world-of-warcraft"?wowEditions.find(e=>e.edition===params.get("edition")):undefined;
 const pool=useMemo(()=>posts.filter(p=>(!filter||(findHub(filter)?.slugs as readonly string[]|undefined)?.includes(p.slug))&&(!editionFilter||editionFilter.slugs.includes(p.slug))),[posts,filter,editionFilter]);
 const parentWow=hubId==="world-of-warcraft",forever=hubId==="world-of-warcraft-forever",retail=hubId==="world-of-warcraft-retail",wow=forever||(parentWow&&["class-insights","class-analytics","raid-guides","dungeon-guides"].includes(params.get("view")??"")),activeView=hubCatalogView(pool,params,hubId),analytics=activeView==="class-analytics",view:ContentView=analytics?"class-insights":wow&&activeView==="class-insights"?"guides":activeView,gossipOnly=view==="news"&&params.get("gossip")==="1";
 const sections=["overview","bosses","loot","access","prep"];
 const section=Math.max(0,sections.indexOf(params.get("section")||"overview"));
 const changeSection=(index:number)=>update({section:index?sections[index]:null},true);
 const dungeon=wow&&params.get("view")==="dungeon-guides";
 const guideKind=wow&&view==="guides"?(activeView==="class-insights"?"insights":params.get("guideKind")==="insights"?"insights":params.get("guideKind")==="guides"?"guides":"all"):"all";
 const guideCopy={tr:{all:"Tüm rehberler ve incelemeler",guides:"Rehberler",insights:"Forever İncelemeleri",dungeons:"Dungeon Rehberleri",previous:"Önceki sekmeler",next:"Sonraki sekmeler"},en:{all:"All guides and insights",guides:"Guides",insights:"Forever Insights",dungeons:"Dungeon Guides",previous:"Previous tabs",next:"Next tabs"},de:{all:"Alle Guides und Einblicke",guides:"Guides",insights:"Forever-Einblicke",dungeons:"Dungeon-Guides",previous:"Vorherige Tabs",next:"Weitere Tabs"}}[locale];
 const navRef=useRef<HTMLElement>(null),[edges,setEdges]=useState({left:false,right:false});
 const raid=wow&&params.get("view")==="raid-guides";
 const raidLabel={tr:"Raid Rehberleri",en:"Raid Guides",de:"Raid-Guides"}[locale];
 const analyticsLabel={tr:"Forever Analizleri",en:"Forever Analytics",de:"Forever-Statistiken"}[locale];
 const counts={guides:contentInView(pool,"guides").length+(wow?contentInView(pool,"class-insights").length:0),news:contentInView(pool,"news").length,lore:contentInView(pool,"lore").length,"class-insights":contentInView(pool,"class-insights").length};
 const hasGossip=pool.some(isGossip);
 const showTopics=!(embedded&&activeView==="class-insights")&&forever&&view==="guides"&&!raid&&!dungeon&&!analytics;
 const requestedTopic=params.get("guideTopic");
 const guideTopic:GuideTopic=showTopics&&guideTopics.some(t=>t===requestedTopic)?requestedTopic as GuideTopic:"all";
 const topics=topicLabels[locale];
 const topicPool=pool.filter(p=>contentInView([p],"guides").length||contentInView([p],"class-insights").length);
 const showLoreTopics=retail&&params.get("view")==="lore"&&view==="lore";
 const loreTopics=["Expansion Stories","Characters","Races and Factions","Cosmology","Books","Short Stories","Timeline"] as const;
 const loreLabels={tr:{"Expansion Stories":"Genişleme hikâyeleri",Characters:"Karakterler","Races and Factions":"Irklar ve fraksiyonlar",Cosmology:"Kozmoloji",Books:"Kitaplar","Short Stories":"Kısa hikâyeler",Timeline:"Zaman çizelgesi",all:"Tümü",label:"Lore konusu"},en:{"Expansion Stories":"Expansion stories",Characters:"Characters","Races and Factions":"Races and factions",Cosmology:"Cosmology",Books:"Books","Short Stories":"Short stories",Timeline:"Timeline",all:"All",label:"Lore topic"},de:{"Expansion Stories":"Erweiterungsgeschichten",Characters:"Charaktere","Races and Factions":"Völker und Fraktionen",Cosmology:"Kosmologie",Books:"Bücher","Short Stories":"Kurzgeschichten",Timeline:"Zeitleiste",all:"Alle",label:"Lore-Thema"}}[locale];
 const lorePool=contentInView(pool,"lore");
 const availableLoreTopics=loreTopics.filter(topic=>lorePool.some(p=>p.metadata.tags?.includes(topic)));
 const requestedLoreTopic=params.get("loreTopic");
 const loreTopic=showLoreTopics?availableLoreTopics.find(topic=>topic===requestedLoreTopic)??"all":"all";
 const allGames=!portal&&!params.get("view")&&!gossipOnly;
 const filtered=useMemo(()=>(allGames?pool.slice():wow&&view==="guides"?guideKind==="insights"?contentInView(pool,"class-insights"):guideKind==="guides"?contentInView(pool,"guides"):pool.filter(p=>contentInView([p],"guides").length||contentInView([p],"class-insights").length):contentInView(pool,view,gossipOnly)).filter(p=>inGuideTopic(p,guideTopic)).filter(p=>loreTopic==="all"||p.metadata.tags?.includes(loreTopic)).filter(p=>{const t=guideTranslation(p,locale);return (t.title+" "+t.summary+" "+tagSearchText(p.metadata.tags??[],locale)).toLocaleLowerCase(locale).includes(search.toLocaleLowerCase(locale));}).sort((a,b)=>(view==="news"?foreverNewsPriority(a)-foreverNewsPriority(b):0)||(sort==="newest"?Date.parse(b.metadata.date)-Date.parse(a.metadata.date):Date.parse(a.metadata.date)-Date.parse(b.metadata.date))||a.slug.localeCompare(b.slug)),[allGames,pool,locale,view,gossipOnly,search,sort,wow,guideKind,guideTopic,loreTopic]);
 const perPage=compactHub&&!hubId?3:6;
 const pages=Math.ceil(filtered.length/perPage);
 const page=Math.min(pages,Math.max(1,parseInt(params.get("page")||"1",10)||1));
 function go(n:number){update({page:String(n)});document.getElementById("articles")?.scrollIntoView({block:"start"})}
 function update(values:Record<string,string|null>,replace=false){
  const url=new URL(window.location.href);
  if(compactHub&&!hubId)url.searchParams.set("scope","catalog");
  if((!portal||embedded)&&!("page" in values))url.searchParams.delete("page");
  for(const [key,value] of Object.entries(values)){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key)}
  window.history[replace?"replaceState":"pushState"](window.history.state,"",url.pathname+url.search+url.hash);
  window.dispatchEvent(new Event("dd-catalog-change"));
 }
 function viewHref(next:ContentView|"class-analytics"|"raid-guides"|"dungeon-guides"){const url=new URLSearchParams(searchString);if(compactHub){if(!hubId)url.set("scope","catalog");for(const key of ["page","class","build","q","gossip","game"])url.delete(key)}url.set("view",next);url.delete("guideKind");url.delete("guideTopic");url.delete("loreTopic");url.delete("dungeon");if(next!=="news")url.delete("gossip");if(next==="class-analytics"||next==="raid-guides"||next==="dungeon-guides"){url.delete("q");url.delete("sort")}return pathname+"?"+url.toString()+"#articles"}
 function syncEdges(){const el=navRef.current;if(el)setEdges({left:el.scrollLeft>2,right:el.scrollLeft+el.clientWidth<el.scrollWidth-2})}
 function scrollTabs(direction:number){const el=navRef.current;if(el)el.scrollBy({left:direction*Math.max(160,el.clientWidth*.65),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}
 useEffect(()=>{if(!wow||!navRef.current)return;const el=navRef.current;const refresh=()=>setEdges({left:el.scrollLeft>2,right:el.scrollLeft+el.clientWidth<el.scrollWidth-2});const active=el.querySelector<HTMLElement>('a[aria-current="page"]');if(active){const a=active.getBoundingClientRect(),b=el.getBoundingClientRect();if(a.left<b.left)el.scrollLeft-=b.left-a.left+6;else if(a.right>b.right)el.scrollLeft+=a.right-b.right+6}refresh();const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(refresh):null;observer?.observe(el);window.addEventListener("resize",refresh);return()=>{observer?.disconnect();window.removeEventListener("resize",refresh)}},[wow,activeView,raid,dungeon,view]);
 return <section id="articles" className={"dd-section dd-content-catalog"+(portal?" dd-warcraft-catalog":"")} aria-label={copy.all}>
  {!(embedded&&(raid||dungeon))&&<div className="dd-section-head"><h2>{embedded&&activeView==="news"&&!dungeon&&!raid?copy.news:embedded&&activeView==="class-insights"?copy["class-insights"]:dungeon?guideCopy.dungeons:raid?raidLabel:analytics?analyticsLabel:showTopics?topics.title:showLoreTopics?copy.lore:wow&&view==="guides"?copy.guides:copy.all}</h2>{!portal&&<p>{{tr:"Haberler, oyuncu rehberleri, analizler ve lore içerikleri.",en:"News, player guides, analysis and lore.",de:"Neuigkeiten, Spielguides, Analysen und Lore."}[locale]}</p>}{!analytics&&!raid&&!dungeon&&<span className="dd-kicker" aria-live="polite" aria-atomic="true">{filtered.length} / {showTopics?topicPool.length:showLoreTopics?lorePool.length:pool.length} {copy.count}</span>}</div>}
  {!embedded&&<div className={wow?"dd-tabrail":"dd-standard-tabs"}>{wow&&<button type="button" className="dd-tabrail-arrow" aria-label={guideCopy.previous} disabled={!edges.left} onClick={()=>scrollTabs(-1)}><ChevronLeft size={18}/></button>}<nav ref={navRef} className={"dd-content-switch"+(wow?" dd-wow-scrollnav":"")} aria-label={copy.viewLabel} onScroll={wow?syncEdges:undefined}>{compactHub?<Link href={pathname+"#articles"} aria-current={allGames?"page":undefined}>{m.all}</Link>:!portal&&<a href={pathname+"#articles"} aria-current={allGames?"page":undefined} onClick={e=>{e.preventDefault();update({view:null,gossip:null})}}>{m.all}</a>}{contentViews.filter(next=>(!compactHub||counts[next]>0||(!allGames&&next===view)||(next==="news"&&(params.has("class")||params.has("build"))))&&(!wow||next!=="class-insights")&&(next!=="class-insights"||counts[next]>0||view===next)&&(!retail||counts[next]>0||view===next)).map(next=>{const Icon=tabIcons[next];if(compactHub)return <Link key={next} href={viewHref(next)} aria-current={!allGames&&view===next?"page":undefined}>{copy[next]}</Link>;return <a key={next} href={viewHref(next)} aria-current={!allGames&&!analytics&&!raid&&!dungeon&&view===next?"page":undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();update({view:next,dungeon:null,guideKind:null,guideTopic:null,loreTopic:null,gossip:next!=="news"?null:params.get("gossip")})}}>{portal&&<Icon size={20} aria-hidden="true"/>}{copy[next]} <span>{counts[next]}</span></a>})}{wow&&<>{[{id:"class-analytics",label:analyticsLabel,active:analytics,Icon:BarChart3},{id:"raid-guides",label:raidLabel,active:raid,Icon:Swords},{id:"dungeon-guides",label:guideCopy.dungeons,active:dungeon,Icon:Castle}].map(item=><a key={item.id} href={viewHref(item.id as "class-analytics"|"raid-guides"|"dungeon-guides")} aria-current={item.active?"page":undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();update({view:item.id,dungeon:null,q:null,sort:null,gossip:null,guideKind:null,guideTopic:null})}}><item.Icon size={20} aria-hidden="true"/>{item.label}</a>)}</>}</nav>{wow&&<button type="button" className="dd-tabrail-arrow" aria-label={guideCopy.next} disabled={!edges.right} onClick={()=>scrollTabs(1)}><ChevronRight size={18}/></button>}</div>}
  {dungeon?<DungeonGuides section={section} onSection={changeSection} locale={locale} initialDungeon={params.get("dungeon")} onSelectDungeon={id=>update({view:"dungeon-guides",dungeon:id,raid:null,section:null})}/>:raid?<RaidGuides locale={locale} selectedId={params.get("raid")} section={section} onSection={changeSection} onSelect={raid=>update({view:"raid-guides",raid,dungeon:null,section:null})}/>:analytics?<><Link className="dd-text-link" href={foreverAnalyticsPath(locale)}>{({tr:"Forever Analizleri veri merkezini aç",en:"Open Forever Analytics center",de:"Forever-Statistikzentrum öffnen"}[locale])} <ArrowUpRight size={15}/></Link><ClassAnalytics locale={locale}/></>:<>
  {showTopics&&<div className="dd-forever-quick-topics" role="group" aria-label={topics.label}>{guideTopics.map(topic=><button type="button" key={topic} aria-pressed={guideTopic===topic} onClick={()=>update({view:"guides",guideKind:null,guideTopic:topic==="all"?null:topic})}>{topics[topic]}<span>{topicPool.filter(p=>inGuideTopic(p,topic)).length}</span></button>)}</div>}
  <div className="dd-filter">{showLoreTopics&&<select aria-label={loreLabels.label} value={loreTopic} onChange={e=>update({loreTopic:e.target.value==="all"?null:e.target.value})}><option value="all">{loreLabels.all}</option>{availableLoreTopics.map(topic=><option key={topic} value={topic}>{loreLabels[topic]}</option>)}</select>}{parentWow&&!wow&&<select aria-label={d.filter} value={editionFilter?.edition??""} onChange={e=>update({edition:e.target.value||null,view:"news",q:null,gossip:null})}><option value="">{m.all}</option>{wowEditions.map(e=><option key={e.id} value={e.edition}>{e.name}</option>)}</select>}{wow&&view==="guides"&&!(embedded&&activeView==="class-insights")&&<select aria-label={guideCopy.all} value={guideKind} onChange={e=>update({view:"guides",guideKind:e.target.value==="all"?null:e.target.value,guideTopic:null})}><option value="all">{guideCopy.all}</option><option value="guides">{guideCopy.guides}</option><option value="insights">{guideCopy.insights}</option></select>}<label className="dd-search"><Search size={18}/><input aria-label={copy.search} placeholder={copy.search} value={search} onChange={e=>update({q:e.target.value||null},true)}/></label>{!hubId&&!compactHub&&<select aria-label={d.filter} value={filter} onChange={e=>update({game:e.target.value||null,view:allGames?null:view,gossip:gossipOnly?"1":null})}><option value="">{m.all}</option>{hubs.filter(h=>h.slugs.length).map(h=><option key={h.id} value={h.id}>{h.name}</option>)}</select>}<select aria-label={d.latest} value={sort} onChange={e=>update({sort:e.target.value==="newest"?null:e.target.value})}><option value="newest">{d.latest}</option><option value="oldest">{d.oldest}</option></select>{view==="news"&&hasGossip&&<label className="dd-gossip-filter"><input type="checkbox" checked={gossipOnly} onChange={e=>update({view:"news",gossip:e.target.checked?"1":null})}/>{copy.onlyGossip}</label>}</div>
  {showTopics&&(guideTopic!=="all"||search||guideKind!=="all"||sort==="oldest")&&<button type="button" className="dd-text-link dd-topic-reset" onClick={()=>update({q:null,sort:null,guideKind:null,guideTopic:null,view:"guides"})}>{copy.reset}</button>}
  {filtered.length?(portal&&!embedded?<PortalRows posts={filtered} locale={locale}/>:<><GuideCards spoilerMode={compactHub} posts={filtered.slice((page-1)*perPage,page*perPage)} locale={locale} imageSizes={CATALOG_CARD_SIZES}/>
 {pages>1&&<nav className="gd-pages" aria-label={copy.all}>
 <button disabled={page<=1} aria-label={{tr:"Önceki sayfa",en:"Previous page",de:"Vorherige Seite"}[locale]} onClick={()=>go(page-1)}><ChevronLeft size={16}/></button>
 {Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-page)<=1).map((n,i,ns)=><span key={n} style={{display:"flex",alignItems:"center",gap:5}}>{i>0&&ns[i-1]+1<n&&"…"}<button aria-current={n===page?"page":undefined} onClick={()=>go(n)}>{n}</button></span>)}
 <button disabled={page>=pages} aria-label={{tr:"Sonraki sayfa",en:"Next page",de:"Nächste Seite"}[locale]} onClick={()=>go(page+1)}><ChevronRight size={16}/></button></nav>}</>):<div className="dd-empty"><p>{view==="lore"&&!counts.lore?copy.loreEmpty:copy.empty}</p>{!showTopics&&(search||gossipOnly||(guideKind!=="all"&&!(embedded&&activeView==="class-insights"))||guideTopic!=="all"||loreTopic!=="all"||filter&&!hubId)&&<button type="button" className="dd-text-link" onClick={()=>update({q:null,gossip:null,game:null,sort:null,view:embedded?activeView:null,guideKind:null,guideTopic:null,loreTopic:null,edition:null})}>{copy.reset}</button>}</div>}
  </>}

 </section>
}
