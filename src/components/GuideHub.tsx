import {characterCardsFor,sheetProfile,shortCharacterSummary,sheetLanguages,characterDisplayTitle} from "@/lib/character-sheet";
import {characters} from "@/lib/realm-characters";
import {portraitFor} from "@/lib/universe-media";
import LorePager from "./LorePager";
import MiddleEarthArticle from "./MiddleEarthArticle";
import {middleEarthArticle,middleEarthPack} from "@/lib/middle-earth-pack";
import HogwartsArticle from "./HogwartsArticle";
import {hogwartsArticle,hogwartsNewSlugs,hogwartsArticles} from "@/lib/hogwarts-content";
import {localizedBooks} from "@/lib/anime/books";
import {animeHub} from "@/lib/anime/hubs";
import AnimeArticle from "./AnimeArticle";
import Spoiler from "./Spoiler";
import WorkSheet from "./WorkSheet";
import {workFacts,arcFacts,workSummary} from "@/lib/work-facts";
import {arcPages} from "@/lib/realm-episodes";
import MeshiArticle from "./MeshiArticle";
import {meshiBooks} from "@/lib/meshiBooks";
import {CloverArticle} from "./CloverLore";
import {cloverBooks} from "@/lib/cloverBooks";
import {cloverHub} from "@/lib/cloverHub";
import {FrierenArticle} from "./FrierenLore";
import {books} from "@/lib/frieren-tr";
import RealmPerson from "./RealmPerson";
import RealmScreen from "./DuneScreen";
import {characterSeo,spoilerSafeDescription,featuredSeo} from "@/lib/universe-seo";
import {readerQuestions} from "@/lib/reader-questions";
import {RealmLabels} from "./RealmLabels";
import {pageMetadata} from "@/lib/seo";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import {middleEarthDepth} from "@/lib/middle-earth-depth";
import {universeDepth} from "@/lib/universe-depth";
import {arcDepth} from "@/lib/arc-depth";
import {characterDepth} from "@/lib/character-depth";
import {leadSentences} from "@/lib/universe-seo";
import s from "./DuneDiscover.module.css";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {type Locale,universePaths,universeLabels,messages,localizedPath} from "@/lib/i18n";
import {worlds,guide} from "@/lib/world-guide";
import type {CSSProperties} from "react";
import {designText} from "@/lib/game-hubs";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import DuneTabs from "./DuneTabs";


export function GuideHub({locale,world,crumbs}:{locale:Locale;world:string;crumbs:{name:string;path:string}[]}){
 const {name,rows,keys,labels}=guide(world,locale);
 const i=worlds.indexOf(world),accent=["#f5ce8c","#e0d698","#ffa390","#f5c878","#ffda88","#ccfff3"][i];
 const intro=rows[0].body;
 const themes=["#17121e","#111a13","#19111c","#1b1710","#111925","#11201e"];
 const glow=["#493044","#364a2e","#46283f","#594025","#315c8e","#31584e"];
 const art=world==="frieren"?"/images/universes/frieren.svg":world==="warcraft"?"/images/wow1.jpeg":"/images/universes/"+world+".webp";
 const subtitle=[
 {tr:"Büyücülük dünyasının sırları, Hogwarts ve büyülü maceralar.",en:"Secrets of the wizarding world, Hogwarts and magical adventures.",de:"Geheimnisse der Zauberwelt, Hogwarts und magische Abenteuer."},
 {tr:"Orta Dünya’nın tarihi, halkları, güçleri ve unutulmaz hikâyeleri.",en:"The history, peoples, powers and unforgettable stories of Middle-earth.",de:"Geschichte, Völker, Mächte und unvergessliche Geschichten Mittelerdes."},
 {tr:"Büyü krallıkları, grimoires ve Büyücü Kral olma yolculuğu.",en:"Magic kingdoms, grimoires and the journey to become Wizard King.",de:"Magische Königreiche, Grimoires und der Weg zum König der Magier."},
 {tr:"Zindanın ekosistemi, yaratıkları ve lezzetli maceraları.",en:"Dungeon ecosystems, creatures and culinary adventures.",de:"Ökosysteme, Kreaturen und kulinarische Abenteuer im Dungeon."},
 {tr:"Azeroth’un tarihi ve hikâyeleri.",en:"The history and stories of Azeroth.",de:"Geschichte und Geschichten Azeroths."},
 {tr:"Bir maceranın ardından zaman, anılar ve büyüyle dolu yeni bir yolculuk.",en:"After the adventure, a new journey through time, memory and magic.",de:"Nach dem Abenteuer beginnt eine Reise durch Zeit, Erinnerungen und Magie."}
 ][i][locale];
 return <div className={"dd-shell dd-games-hub dd-warcraft-hub dd-game-portal dd-edition-page dd-universe-editorial "+s.cinematicGuide} data-world={world} style={{"--hub-accent":accent,"--edition-accent":accent,"--realm-bg":themes[i],"--realm-glow":glow[i],"--edition-dark":themes[i],"--edition-panel":glow[i],"--edition-glow":["#4d5181","#415c37","#68303b","#774627","#315c8e","#417c80"][i],"--edition-line":"#657489"} as CSSProperties}>
 <Breadcrumbs locale={locale} items={crumbs}/>
 <section className={s.cinematicHero+" "+s.guideHero} style={{backgroundImage:"linear-gradient(90deg,"+themes[i]+"ed,"+themes[i]+"55 57%,transparent),linear-gradient(0deg,"+themes[i]+",transparent 48%),url("+art+")"}} aria-labelledby="game-hub-title"><h1 id="game-hub-title">{world==="black-clover"&&locale==="tr"?<>Black Clover<span className="sr-only">{cloverHub.title.slice(12)}</span></>:world==="frieren"&&locale==="tr"?<>Frieren<span className="sr-only">: Beyond Journey&apos;s End Evreni – Zaman, Büyü ve Unutulmuş Hatıralar</span></>:name}</h1><p>{world==="delicious-in-dungeon"&&locale==="tr"?"Dungeon Meshi · Zindan Ekolojisi, Büyü ve Gastronomi":world==="black-clover"&&locale==="tr"?"Büyü, Sınıf Çatışması ve Şeytan Anlaşmaları":world==="frieren"&&locale==="tr"?"Zaman, Büyü ve Unutulmuş Hatıralar":animeHub(world,locale)?.subtitle??subtitle}</p></section>
 {world==="warcraft"&&<div style={{display:"flex",gap:24,justifyContent:"center",paddingTop:16}}><Link className="dd-text-link" href={localizedPath(locale,"games","azeroth-warcraft-universe-lore-guide")}>Warcraft Lore ↗</Link><Link className="dd-text-link" href={localizedPath(locale,"games","hub/world-of-warcraft")}>World of Warcraft ↗</Link></div>}
 <DuneTabs guide={{name,intro}} locale={locale} labels={labels} keysList={keys} rows={rows} characterCards={characterCardsFor(world,locale,guide(world,locale).base,characters(world,locale))}/></div>
}
function story(locale:Locale,world:string,slug:string){
 const a=guide(world,locale).rows.find(r=>r.slug===slug);
 if(!a)notFound();return a;
}
export function guideInfo(locale:Locale,world:string,slug:string){
 const a=story(locale,world,slug);
 const sheet=sheetProfile(world,slug);
 if(sheet)return pageMetadata({...characterSeo({world,slug,name:characterDisplayTitle(world,slug,locale)??sheet.title,worldName:guide(world,locale).name,summary:shortCharacterSummary(world,slug,locale),locale}),locale,path:a.href,languages:Object.fromEntries(sheetLanguages(world,slug).map(l=>[l,guide(world,l).base+"/"+slug])),image:portraitFor(world,slug)});
 const middle=world==="lord-of-the-rings"?middleEarthArticle(locale,slug):undefined;
 if(middle)return {...pageMetadata({title:middle.seo,description:isSpoiler(a.href)?spoilerSafeDescription(a.title,guide(world,locale).name,locale):middle.description,locale,path:a.href,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+"/hub/fantastik/lord-of-the-rings/"+slug])),image:a.image}),title:{absolute:middle.seo}};
 const hp=world==="harry-potter"&&locale==="tr"?hogwartsArticle(slug):undefined;
 if(hp){
  const available=hogwartsNewSlugs.includes(slug)?(["tr"] as const):(["tr","en","de"] as const);
  return {...pageMetadata({title:hp.seo,description:isSpoiler(a.href)?spoilerSafeDescription(a.title,guide(world,locale).name,locale):hp.metaDescription,locale,path:a.href,languages:Object.fromEntries(available.map(l=>[l,guide(world,l).base+"/"+slug])),image:a.image}),title:{absolute:hp.seo}};
 }
 if(isSpoiler(a.href))a.body=workSummary(world,slug,locale)??spoilerSafeDescription(a.title,guide(world,locale).name,locale);
 const open=(arcDepth(world,slug,locale)??characterDepth(world,slug,locale))?.intro;
 if((world==="black-clover"||world==="frieren"||world==="delicious-in-dungeon")&&slug.startsWith("character-"))a.body=open?leadSentences(open):{tr:"Karakterin hikâyesi, yetenekleri ve bağlantıları. Spoiler içeren bilgileri kendin açabilirsin.",en:"Character story, abilities and connections. Reveal spoilers on demand.",de:"Geschichte, Fähigkeiten und Beziehungen. Du kannst Spoiler selbst einblenden."}[locale];
 const own=featuredSeo(world,slug,locale);
 if(own)return {...pageMetadata({...own,locale,path:a.href,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+"/hub/anime/"+world+"/"+slug])),image:a.image}),title:{absolute:own.title}};
 if((world==="frieren"||world==="black-clover"||world==="delicious-in-dungeon")){
 const b=(locale!=="tr"?localizedBooks(world,locale):world==="delicious-in-dungeon"?meshiBooks:world==="black-clover"?cloverBooks:books).find(r=>r.slug===slug);
 if(b||slug.startsWith("character-")){
 const title=b?.seo??a.title+" | "+guide(world,locale).name+" | Zindan Günlükleri";
 return {...pageMetadata({title,description:a.body,locale,path:a.href,languages:Object.fromEntries(Object.entries(universePaths).map(([l,p])=>[l,p+"/hub/anime/"+world+"/"+slug])),image:a.image}),title:{absolute:title}};
 }
 }
 if(open)a.body=leadSentences(open);
 else if(world==="delicious-in-dungeon"&&locale==="tr")a.body="Dungeon Meshi rehberi · "+a.title+". Hikâye ayrıntılarını isteğe bağlı olarak açabilirsin.";
 return pageMetadata({title:a.title+" | "+guide(world,locale).name,description:a.body,locale,path:a.href,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,guide(world,l).base+"/"+slug])),image:a.image});
}
export function GuideReader({locale,world,slug}:{locale:Locale;world:string;slug:string}){
 const {name,category,base:hub,keys,rows}=guide(world,locale);
 const a=story(locale,world,slug),root=universePaths[locale],labels=universeLabels[locale],back=hub+"#"+keys[a.group];
 const hp=world==="harry-potter"&&locale==="tr"?hogwartsArticle(slug):undefined;
 const localized=localizedBooks(world,locale).find(b=>b.slug===slug);
 const meshi=world==="delicious-in-dungeon"&&locale==="tr"?meshiBooks.findIndex(b=>b.slug===slug):-1;
 const clover=world==="black-clover"&&locale==="tr"?cloverBooks.find(b=>b.slug===slug):undefined;
 const book=world==="frieren"&&locale==="tr"?books.find(b=>b.slug===slug):undefined;
 const serial=slug.startsWith("arc-")?"arcs":keys[a.group]==="films"&&slug!=="films"?"films":null;
 const sequence=rows.filter(r=>serial?keys[r.group]===serial&&r.slug!=="films":slug==="films"?["films","series"].includes(keys[r.group])&&r.slug!==slug:["anime","season-two"].includes(slug)?r.slug.startsWith("arc-"):false);
 const current=sequence.findIndex(r=>r.slug===slug);
 const loreRows=rows.filter(r=>keys[r.group]==="lore");
 const orderedSlugs=world==="lord-of-the-rings"?middleEarthPack(locale).articles.map(r=>r.slug):world==="harry-potter"&&locale==="tr"?hogwartsArticles.map(r=>r.slug):locale!=="tr"?localizedBooks(world,locale).map(r=>r.slug):world==="frieren"?books.map(r=>r.slug):world==="black-clover"?cloverBooks.map(r=>r.slug):world==="delicious-in-dungeon"?meshiBooks.map(r=>r.slug):[];
 const ordered=orderedSlugs.flatMap(id=>loreRows.filter(r=>r.slug===id));
 const loreSequence=ordered.some(r=>r.slug===slug)?ordered:loreRows;
 const lorePager=keys[a.group]==="lore"&&loreSequence.some(r=>r.slug===slug);
 if(slug.startsWith("character-"))return <RealmPerson locale={locale} world={world} slug={slug} hub={hub} rows={rows}/>;
 const depth=world==="lord-of-the-rings"?middleEarthDepth(slug,locale):universeDepth(world,slug,locale);
 const arc=arcDepth(world,slug,locale);
 const range=arcPages.find(p=>p.world===world&&p.slug===slug)?.episode;
 const sheet=range?arcFacts(world,range,locale):workFacts(world,slug,locale);
 const openSources=!hp&&!localized&&!clover&&!book&&meshi<0&&!middleEarthArticle(locale,slug)?depth?.sources:undefined;
 const related=rows.filter(r=>r.slug!==slug).sort((x,y)=>Number(y.group===a.group)-Number(x.group===a.group)).slice(0,3);
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <div className={"dd-shell dd-editorial-reader "+s.reader}>
 {a.group===2?<><Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[category==="anime"?3:2],path:root+"/hub/"+category},{name,path:hub,href:back},{name:a.title,path:a.href}]}/>
 <div className={s.profile}><aside className={s.identity}>
 <div className={s.idTop}><div className={s.idPhoto}><Image fill priority src={a.image} sizes="170px" alt="" className="object-cover"/></div>
 <div className={s.idFacts}><small>{a.label}</small><h1>{a.title}</h1><p>{name}</p></div></div>
 <div className={s.idBadges}><RealmLabels locale={locale} world={world} section={keys[a.group]} slug={slug}/>{isSpoiler(a.href)&&<SpoilerAlert locale={locale}/>}</div>
 <div className={s.idLinks}><small>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</small>{related.map(b=><Link key={b.href} href={b.href}>{b.title} ↗</Link>)}</div></aside>
 <div className={"dd-reader-body "+s.bio}><article className="markdown-body" id="dd-article"><Spoiler enabled={world==="delicious-in-dungeon"||((world==="harry-potter"||world==="lord-of-the-rings")&&isSpoiler(a.href))} locale={locale}><p>{a.body}</p>
 {depth?.sections.map((part,i)=><section key={i}><h2>{part.title}</h2><p>{part.body}</p></section>)}
 <h2>{t("Yakından bakış","A closer look","Ein genauerer Blick")}</h2><p>{a.more}</p>
 {depth&&<details><summary>{t("Kaynaklar","Sources","Quellen")}</summary><ul>{depth.sources.map(z=><li key={z.title}>{z.url?<a href={z.url}>{z.title} ↗</a>:z.title}</li>)}</ul></details>}
 </Spoiler></article><Link className="dd-text-link" href={back}>← {name} · {a.label}</Link></div></div></>:<>
 <div className="dd-reader-head"><Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[category==="anime"?3:2],path:root+"/hub/"+category},{name,path:hub,href:back},{name:a.title,path:a.href}]}/>
 <div className="dd-kicker mt-5"><time dateTime="2026-12-14">{new Date("2026-12-14T12:00Z").toLocaleDateString(locale,{dateStyle:"long",timeZone:"UTC"})}</time> · Dungeon Diaries</div>
 <div className="dd-reader-tags"><span>{name}</span><span>{a.label}</span>{isSpoiler(a.href)&&<SpoilerAlert locale={locale}/>}</div><h1>{a.title}</h1><RealmLabels locale={locale} world={world} section={keys[a.group]} slug={slug}/>
 <div className="dd-reader-cover"><Image priority fill src={a.image} sizes="100vw" alt="" className="object-cover"/></div></div>
 <div className="dd-reader-layout"><GuideReaderNav key={slug} label={designText[locale].contents} articleId={world+"-"+slug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <WorkSheet data={sheet} locale={locale}/>
 <RealmScreen world={world} slug={slug} locale={locale}/>
 {arc&&<><h2 id="about">{t("Bu bölümler hakkında","About these episodes","Über diese Folgen")}</h2><p>{arc.intro}</p></>}
 {readerQuestions(world,slug,locale).map((item,i)=><section key={item.question}><h2 id={"question-"+(i+1)}>{item.question}</h2><p>{item.answer}</p></section>)}
 <Spoiler enabled={(world==="black-clover"||world==="frieren"||world==="delicious-in-dungeon")&&!localized&&!clover&&!book&&meshi<0&&isSpoiler(a.href)||(world==="harry-potter"&&!hp&&isSpoiler(a.href))||(world==="lord-of-the-rings"&&!middleEarthArticle(locale,slug)&&isSpoiler(a.href))||(world==="warcraft"&&isSpoiler(a.href))} locale={locale} key={slug}>
 {world==="lord-of-the-rings"&&middleEarthArticle(locale,slug)?<MiddleEarthArticle locale={locale} slug={slug} hub={hub}/>:hp?<HogwartsArticle slug={slug} hub={hub}/>:localized&&locale!=="tr"?<AnimeArticle key={slug} {...{locale,world,slug,hub}}/>:meshi>=0?<MeshiArticle key={slug} index={meshi} hub={hub}/>:clover?<CloverArticle book={clover} hub={hub}/>:book?<FrierenArticle book={book} hub={hub}/>:<>
 <h2 id="intro">{t("Genel bakış","Overview","Überblick")}</h2><p>{a.body}</p>
 {depth?<>{depth.sections.map((section,i)=><section key={i}><h2 id={"lore-"+i}>{section.title}</h2><p>{section.body}</p></section>)}<h2 id="focus">{t("Yakından bakış","A closer look","Ein genauerer Blick")}</h2><p>{a.more}</p></>:<><h2 id="focus">{t("Yakından bakış","A closer look","Ein genauerer Blick")}</h2><p>{a.more}</p></>}
 {arc&&<><h2 id="story">{t("Olayların akışı","What happens","Was passiert")}</h2><p>{arc.story}</p><h2 id="meaning">{t("Neden önemli?","Why it matters","Warum es wichtig ist")}</h2><p>{arc.meaning}</p><h2 id="people">{t("Öne çıkan karakterler","Main characters","Wichtige Figuren")}</h2><ul>{arc.people.flatMap(id=>rows.filter(r=>r.slug===id)).map(r=><li key={r.slug}><Link href={r.href}>{r.title}</Link></li>)}</ul></>}
 </>}
 </Spoiler>
 {openSources&&<><h2 id="sources">{t("Kaynaklar ve ileri okuma","Sources and further reading","Quellen und weiterführende Literatur")}</h2><ul>{openSources.map(s=><li key={s.title}>{s.url?<a href={s.url}>{s.title} ↗</a>:s.title}</li>)}</ul></>}
 {serial==="arcs"&&<small>{t("Bölüm aralıkları animeye göre hazırlanmış editoryal bir izleme rehberidir.","Episode ranges are an editorial guide to the anime.","Die Folgenbereiche sind eine redaktionelle Orientierung für den Anime.")}</small>}
 {sequence.length>0&&<div className={s.bookLinks} style={{marginBlock:20}}>{sequence.map((r,j)=>current<0||Math.abs(current-j)===1?<Link key={r.slug} href={r.href}>{current>j?"← ":""}{r.title}{current<j?" →":""}</Link>:null)}</div>}
 {slug==="harry-potter-series"&&<p><Link href={hub+"/hbo"}>{t("HBO’nun yayın duyurusu","HBO premiere announcement","HBO-Starttermin")} ↗</Link></p>}
 {slug==="hbo"&&<p><Link href={hub+"/harry-potter-series"}>{t("Dizi sayfası","Series page","Zur Serie")} ↗</Link></p>}
 {slug==="hbo"&&<a href="https://press.wbd.com/us/media-release/hbo-original-series-harry-potter-and-philosophers-stone-debut-around-world-christmas">HBO · Warner Bros. Discovery ↗</a>}
 {slug==="season-two"&&<a href="https://frieren-anime.jp/onair/">Frieren · On Air ↗</a>}
 {slug==="midnight"&&<a href="https://worldofwarcraft.blizzard.com/en-us/news/24264417">Blizzard · Midnight ↗</a>}
 </article>{lorePager?<LorePager locale={locale} items={loreSequence} slug={slug} back={back}/>:<Link className="dd-text-link" href={back}>← {name} · {a.label}</Link>}</div></div>
 {!lorePager&&<section className="dd-section"><div className="dd-section-head"><h2>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</h2></div><div className="dd-guide-grid">{related.map(r=><Link key={r.slug} className="dd-guide-card group" href={r.href}><div className="dd-guide-image"><Image src={r.image} alt="" fill sizes="360px" className="object-cover"/></div><div className="dd-guide-info"><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><span className="dd-kicker">{r.label}</span>{isSpoiler(r.href)&&<SpoilerAlert locale={locale}/>}</div><h3>{r.title}</h3>{!isSpoiler(r.href)&&<p>{r.body}</p>}</div></Link>)}</div></section>}</>}</div>
}