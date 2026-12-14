import {worldTitle} from "@/lib/universe-catalog";
import {worlds} from "@/lib/world-guide";
import {GuideHub} from "./GuideHub";
import {StarHub} from "./StarHub";
import {DuneHub} from "./DuneHub";
import Link from "next/link";
import type {CSSProperties} from "react";
import {ArrowUpRight} from "lucide-react";
import Breadcrumbs from "./Breadcrumbs";
import {messages,localizedPath,universePaths} from "@/lib/i18n";
import {universeLabels,type Locale} from "@/lib/i18n";
import styles from "./Universe.module.css";
import {categories,categoryTitle,pairs} from "@/lib/universe-catalog";
import WorldTabs,{type Entry} from "./WorldTabs";
import {notFound} from "next/navigation";
const copy={
 tr:[
 "Warcraft III’te bir şehri kurtarmak için verilen karar, yıllar sonra World of Warcraft’ta bir zindanın konusu olur. Arthas’ın hikâyesini takip etmek için The Culling bölümünden başlayıp Stratholme’a bu kez bir oyuncunun gözünden dönün.",
 "Kahramanlar dünyayı kurtardıktan sonra ne yapar? Elf büyücü Frieren için on yıllık bir macera kısa bir an. Yol arkadaşları içinse hayatlarının büyük bir kısmı. Manga ve anime, aynı yolculuğu yıllar sonra yeniden hatırlamanın ne demek olduğunu anlatıyor."
 ],
 en:[
 "A decision made to save a city in Warcraft III becomes a dungeon years later in World of Warcraft. Follow Arthas from the mission The Culling to the streets of Stratholme, this time as an adventurer.",
 "What do heroes do after saving the world? A decade on the road is a fleeting moment for the elven mage Frieren and a large part of her companions’ lives. The manga and anime revisit that journey through the memories it leaves behind."
 ],
 de:[
 "Eine Entscheidung zur Rettung einer Stadt in Warcraft III wird Jahre später zum Thema eines Dungeons in World of Warcraft. Folge Arthas in der Mission The Culling und kehre dann als Abenteurer nach Stratholme zurück.",
 "Was tun Helden, nachdem sie die Welt gerettet haben? Zehn Jahre auf Reisen sind für die Elfenmagierin Frieren ein Augenblick, für ihre Gefährten ein großer Teil ihres Lebens. Manga und Anime erzählen davon, wie sich die Erinnerung an diese Reise mit der Zeit verändert."
 ]
};


function sections(locale:Locale,world:string,name:string){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const overview=t("Genel Bakış","Overview","Überblick"), games=t("Oyunlar","Games","Spiele"), books=t("Kitaplar","Books","Bücher");
 const first=(body:string):Entry=>({label:overview,title:name,body});
 const list=copy[locale];
 switch(world){

 case "warcraft":return [first(list[0]),{label:"Lore",title:"Azeroth",body:t("Azeroth’un geçmişini Karanlık Portal’ın açılışından itibaren takip edin.","Trace Azeroth’s history from the opening of the Dark Portal.","Verfolge Azeroths Geschichte ab der Öffnung des Dunklen Portals."),href:localizedPath(locale,"games","azeroth-warcraft-universe-lore-guide"),link:"Warcraft Lore"},{label:games,title:"World of Warcraft",body:t("Azeroth maceranız için oyun sürümünü seçin.","Choose your edition of World of Warcraft.","Wähle deine Version von World of Warcraft."),href:localizedPath(locale,"games","hub/world-of-warcraft"),link:"World of Warcraft"}];
 case "frieren":return [first(list[1]),{label:t("Anime & Manga","Anime & Manga","Anime & Manga"),title:"Frieren: Beyond Journey’s End",body:t("Hikâyeyi ilk ciltte veya animenin ilk bölümünde, kahramanların başkente dönüşüyle başlatın.","Start with volume one or episode one as the heroes return to the capital.","Beginne mit Band eins oder Folge eins, wenn die Helden in die Hauptstadt zurückkehren.")}];
 default:return [first(t("Uzak gelecekte insanlığın İmparatorluğu sayısız cephede savaşıyor. Masaüstü minyatür oyunlarından romanlara uzanan bu evrende her ordu aynı galaksiyi farklı bir gözle görüyor.","In the far future, the Imperium of Man fights on countless fronts. Each army offers a different view of the galaxy, from tabletop battles to novels.","In ferner Zukunft kämpft das Imperium der Menschheit an zahllosen Fronten. Jede Armee zeigt eine andere Perspektive auf die Galaxis.")),{label:books,title:"Eisenhorn · Dan Abnett",body:t("Engizisyonun izinde bir polisiye için Gregor Eisenhorn’un ilk üç romanıyla başlayın.","Explore the Inquisition through Gregor Eisenhorn’s first three investigations.","Lerne die Inquisition mit Gregor Eisenhorns ersten drei Ermittlungen kennen.")+" Xenos → Malleus → Hereticus."}];
 }
}

function Art({slug}:{slug:string}){
 if(categories.some(category=>category.id===slug)){
   return <div aria-hidden className={styles.art} style={{backgroundImage:"url(/images/universes/"+slug+".webp)"}}/>
 }
 if(slug==="warcraft"||slug==="frieren"||slug==="black-clover")return <div className={styles.art} style={{backgroundImage:"url("+(slug==="warcraft"?"/images/wow1.jpeg":"/images/universes/"+(slug==="frieren"?"frieren":"black-clover-five")+".svg")+")"}}/>;
 if(slug==="star-wars"||worlds.includes(slug))return <div className={styles.art} style={{backgroundImage:"url(/images/universes/"+slug+".webp)",backgroundPosition:slug==="star-wars"?"27% center":slug==="lord-of-the-rings"?"85% center":"center"}}/>;
 if(slug==="dune")return <div className={styles.art} style={{backgroundImage:"url(/images/dune/20.webp)"}}/>;
 const art:Record<string,string>={dune:styles.desert,frieren:styles.forest,"star-wars":styles.stars,"warhammer-40k":styles.iron};
 return <div aria-hidden className={styles.art+" "+(art[slug]??"")} style={art[slug]?undefined:{backgroundImage:"url(/images/wow1.jpeg)"}}/>
}
export default function Universes({locale,id,world}:{locale:Locale;id?:string;world?:string}){
 const title=universeLabels[locale][0],base=universePaths[locale];
 const category=categories.find(c=>c.id===id);
 const item=pairs.find(p=>p.id===id&&p.world===world);
 if((id&&!category)||(world&&!item))notFound();
 const crumbs=[{name:messages[locale].home,path:localizedPath(locale)},{name:title,path:base}];
 if(category)crumbs.push({name:categoryTitle(locale,category.id),path:base+"/hub/"+category.id});
 if(item)crumbs.push({name:worldTitle(locale,item.world,item.name),path:base+"/hub/"+item.id+"/"+item.world});
 const heading=category?categoryTitle(locale,category.id):title;
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 if(item&&worlds.includes(item.world))return <GuideHub locale={locale} world={item.world} crumbs={crumbs}/>;
 const star=item?.world==="star-wars";
 const dune=item?.world==="dune";
 return <div className={star?"dd-shell dd-games-hub dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-star":dune?"dd-shell dd-games-hub dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-dune":"dd-shell dd-games-index"} style={star?{"--hub-accent":"#ffd663","--edition-accent":"#ffd663","--edition-dark":"#09121f","--edition-panel":"#142642","--edition-glow":"#284a7c","--edition-line":"#536e95"} as CSSProperties:dune?{"--hub-accent":"#efbc78","--edition-accent":"#efbc78","--edition-dark":"#1c1716","--edition-panel":"#392a20","--edition-glow":"#825330","--edition-line":"#876442"} as CSSProperties:undefined}>
 <Breadcrumbs locale={locale} items={crumbs}/>
 {star?<StarHub locale={locale}/>:item?.world==="dune"?<DuneHub locale={locale}/>:item?<>
 <section className={styles.hero}><Art slug={item.world}/><span className="dd-kicker">{heading}</span><h1>{item.name}</h1></section>
 <WorldTabs key={item.world} entries={sections(locale,item.world,item.name)}/>
 </>:<>
 <section className="dd-page-head"><p className="dd-kicker">{category?title:messages[locale].explore}</p><h1>{heading}</h1>{!category&&<p>{t("Bilim kurgu, fantastik dünyalar ve anime evrenlerini keşfet.","Discover worlds of science fiction, fantasy and anime.","Entdecke Welten der Science-Fiction, Fantasy und Anime.")}</p>}</section>
 {!category&&<nav className={styles.tabs} aria-label={title}>{categories.map(c=><a className="dd-text-link" key={c.id} href={"#"+c.id}>{categoryTitle(locale,c.id)} ↓</a>)}</nav>}
 {(category?[category]:categories).map(cat=><section key={cat.id} id={cat.id} className="dd-section" style={{scrollMarginTop:120}}>
 {!category&&<div className="dd-section-head"><h2>{categoryTitle(locale,cat.id)}</h2><Link className="dd-text-link" href={base+"/hub/"+cat.id}>{t("Tümünü keşfet","Explore all","Alle entdecken")} →</Link></div>}
 <div className={"dd-hub-grid "+styles.cards} style={{gridTemplateColumns:undefined}}>{cat.worlds.map(([slug,name],i)=>{
 const accent=["#ffc481","#82c2ff","#e7beff"][i%3];
 return <Link key={slug} className="dd-hub-card group" style={{"--hub-accent":accent} as CSSProperties} href={base+"/hub/"+cat.id+"/"+slug}>
 <Art slug={slug}/><div className="dd-hub-fade"/><div className="dd-hub-info"><span className="dd-kicker" style={{color:accent}}>{categoryTitle(locale,cat.id)}</span><h3>{worldTitle(locale,slug,name)}</h3><ArrowUpRight size={18}/></div>
 </Link>})}</div></section>)}</>}
 </div>
}
