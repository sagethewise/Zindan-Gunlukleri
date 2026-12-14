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
 const overview=t("Genel Bakış","Overview","Überblick"), games=t("Oyunlar","Games","Spiele"), film=t("Film & Diziler","Film & TV","Filme & Serien"), books=t("Kitaplar","Books","Bücher");
 const first=(body:string):Entry=>({label:overview,title:name,body});
 const list=copy[locale];
 switch(world){

 case "warcraft":return [first(list[0]),{label:"Lore",title:"Azeroth",body:t("Azeroth’un geçmişini Karanlık Portal’ın açılışından itibaren takip edin.","Trace Azeroth’s history from the opening of the Dark Portal.","Verfolge Azeroths Geschichte ab der Öffnung des Dunklen Portals."),href:localizedPath(locale,"games","azeroth-warcraft-universe-lore-guide"),link:"Warcraft Lore"},{label:games,title:"World of Warcraft",body:t("Azeroth maceranız için oyun sürümünü seçin.","Choose your edition of World of Warcraft.","Wähle deine Version von World of Warcraft."),href:localizedPath(locale,"games","hub/world-of-warcraft"),link:"World of Warcraft"}];
 case "frieren":return [first(list[1]),{label:t("Anime & Manga","Anime & Manga","Anime & Manga"),title:"Frieren: Beyond Journey’s End",body:t("Hikâyeyi ilk ciltte veya animenin ilk bölümünde, kahramanların başkente dönüşüyle başlatın.","Start with volume one or episode one as the heroes return to the capital.","Beginne mit Band eins oder Folge eins, wenn die Helden in die Hauptstadt zurückkehren.")}];
 case "star-wars":return [first(t("Galaktik İmparatorluk’a karşı direnişi Luke, Leia ve Han’ın gözünden izleyin. Jedi ve Sith arasındaki mücadelenin siyasi sonuçları, farklı kuşakların hikâyelerini birbirine bağlar.","Join Luke, Leia and Han in the rebellion against the Galactic Empire. The conflict between Jedi and Sith connects generations.","Begleite Luke, Leia und Han im Kampf gegen das Galaktische Imperium. Der Konflikt zwischen Jedi und Sith verbindet Generationen.")),{label:film,title:t("Orijinal üçleme","Original trilogy","Originaltrilogie"),body:"IV · A New Hope → V · The Empire Strikes Back → VI · Return of the Jedi"}];
 default:return [first(t("Uzak gelecekte insanlığın İmparatorluğu sayısız cephede savaşıyor. Masaüstü minyatür oyunlarından romanlara uzanan bu evrende her ordu aynı galaksiyi farklı bir gözle görüyor.","In the far future, the Imperium of Man fights on countless fronts. Each army offers a different view of the galaxy, from tabletop battles to novels.","In ferner Zukunft kämpft das Imperium der Menschheit an zahllosen Fronten. Jede Armee zeigt eine andere Perspektive auf die Galaxis.")),{label:books,title:"Eisenhorn · Dan Abnett",body:t("Engizisyonun izinde bir polisiye için Gregor Eisenhorn’un ilk üç romanıyla başlayın.","Explore the Inquisition through Gregor Eisenhorn’s first three investigations.","Lerne die Inquisition mit Gregor Eisenhorns ersten drei Ermittlungen kennen.")+" Xenos → Malleus → Hereticus."}];
 }
}

function Art({slug}:{slug:string}){
 if(categories.some(category=>category.id===slug)){
   return <div aria-hidden className={styles.art} style={{backgroundImage:"url(/images/universes/"+slug+".webp)"}}/>
 }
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
 if(item)crumbs.push({name:item.name,path:base+"/hub/"+item.id+"/"+item.world});
 const cards=category?category.worlds:categories.map(c=>[c.id,categoryTitle(locale,c.id)]);
 const heading=category?categoryTitle(locale,category.id):title;
 const dune=item?.world==="dune";
 return <div className={dune?"dd-shell dd-games-hub dd-warcraft-hub dd-game-portal dd-edition-page dd-edition-dune":"dd-shell dd-games-index"} style={dune?{"--hub-accent":"#efbc78","--edition-accent":"#efbc78","--edition-dark":"#1c1716","--edition-panel":"#392a20","--edition-glow":"#825330","--edition-line":"#876442"} as CSSProperties:undefined}>
 <Breadcrumbs locale={locale} items={crumbs}/>
 {item?.world==="dune"?<DuneHub locale={locale}/>:item?<>
 <section className={styles.hero}><Art slug={item.world}/><span className="dd-kicker">{heading}</span><h1>{item.name}</h1></section>
 <WorldTabs key={item.world} entries={sections(locale,item.world,item.name)}/>
 </>:<>
 <section className="dd-page-head"><p className="dd-kicker">{category?title:messages[locale].explore} / {cards.length}</p><h1>{heading}</h1></section>
 <div className={"dd-hub-grid "+styles.cards}>{cards.map(([slug,name],i)=>{
 const accent=["#ffc481","#82c2ff","#e7beff"][i];
 return <Link key={slug} className="dd-hub-card group" style={{"--hub-accent":accent} as CSSProperties} href={base+"/hub/"+(category?category.id+"/":"")+slug}>
 <Art slug={slug}/><div className="dd-hub-fade"/><div className="dd-hub-info"><span className="dd-kicker" style={{color:accent}}>{heading}</span><h3>{name}</h3><ArrowUpRight size={18}/></div>
 </Link>})}</div></>}
 </div>
}
