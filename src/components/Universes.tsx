import Link from "next/link";
import type {CSSProperties} from "react";
import {ArrowUpRight} from "lucide-react";
import Breadcrumbs from "./Breadcrumbs";
import {messages,localizedPath,universePaths} from "@/lib/i18n";
import {universeLabels,type Locale} from "@/lib/i18n";
import styles from "./Universe.module.css";
const copy={
 tr:[
 "Bir gezegenin en değerli kaynağı su mu, baharat mı? Arrakis’te bir Fremen ile bir imparatorluk tüccarından farklı yanıtlar alırsınız. Frank Herbert’in Dune romanıyla başlayın. Denis Villeneuve’ün ilk iki filmini izlerken suyun kimler arasında, hangi koşullarda paylaşıldığına dikkat edin.",
 "Warcraft III’te bir şehri kurtarmak için verilen karar, yıllar sonra World of Warcraft’ta bir zindanın konusu olur. Arthas’ın hikâyesini takip etmek için The Culling bölümünden başlayıp Stratholme’a bu kez bir oyuncunun gözünden dönün.",
 "Kahramanlar dünyayı kurtardıktan sonra ne yapar? Elf büyücü Frieren için on yıllık bir macera kısa bir an. Yol arkadaşları içinse hayatlarının büyük bir kısmı. Manga ve anime, aynı yolculuğu yıllar sonra yeniden hatırlamanın ne demek olduğunu anlatıyor."
 ],
 en:[
 "Which matters more on Arrakis, water or spice? A Fremen and an imperial merchant might disagree. Start with Frank Herbert’s Dune. As you watch Denis Villeneuve’s first two films, look for who shares water with whom, and on what terms.",
 "A decision made to save a city in Warcraft III becomes a dungeon years later in World of Warcraft. Follow Arthas from the mission The Culling to the streets of Stratholme, this time as an adventurer.",
 "What do heroes do after saving the world? A decade on the road is a fleeting moment for the elven mage Frieren and a large part of her companions’ lives. The manga and anime revisit that journey through the memories it leaves behind."
 ],
 de:[
 "Was ist auf Arrakis wertvoller, Wasser oder Gewürz? Ein Fremen und ein imperialer Händler würden wohl unterschiedlich antworten. Beginne mit Frank Herberts Dune. Achte in den ersten beiden Filmen von Denis Villeneuve darauf, wer mit wem Wasser teilt und unter welchen Bedingungen.",
 "Eine Entscheidung zur Rettung einer Stadt in Warcraft III wird Jahre später zum Thema eines Dungeons in World of Warcraft. Folge Arthas in der Mission The Culling und kehre dann als Abenteurer nach Stratholme zurück.",
 "Was tun Helden, nachdem sie die Welt gerettet haben? Zehn Jahre auf Reisen sind für die Elfenmagierin Frieren ein Augenblick, für ihre Gefährten ein großer Teil ihres Lebens. Manga und Anime erzählen davon, wie sich die Erinnerung an diese Reise mit der Zeit verändert."
 ]
};

const names=["Dune","Warcraft","Frieren"];
const colors=["#ffc481","#82c2ff","#e7beff"];
const intro={tr:"Keşfetmek istediğin evreni seç.",en:"Choose a universe to explore.",de:"Wähle eine Welt zum Erkunden."};
function Art({index}:{index:number}){
 return <div aria-hidden className={styles.art+" "+([styles.desert,"",styles.forest][index])} style={index===1?{backgroundImage:"url(/images/wow1.jpeg)"}:undefined}/>
}
export default function Universes({locale,id}:{locale:Locale;id?:string}){
 const labels=universeLabels[locale],base=universePaths[locale];
 const selected=names.findIndex(n=>n.toLowerCase()===id);
 const crumbs=[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:base}];
 if(selected>=0)crumbs.push({name:names[selected],path:base+"/hub/"+id});
 return <div className="dd-shell dd-games-index">
 <Breadcrumbs locale={locale} items={crumbs}/>
 {selected>=0&&<article className={styles.hero}>
 <Art index={selected}/><span className="dd-kicker" style={{color:colors[selected]}}>{labels[selected+1]}</span>
 <h1>{names[selected]}</h1><p>{copy[locale][selected]}</p>
 {id==="warcraft"&&<Link className="dd-text-link" href={localizedPath(locale,"games","hub/world-of-warcraft")}>World of Warcraft →</Link>}
 </article>}
 <section className="dd-page-head">{selected<0?<><p className="dd-kicker">{labels[0]} / {names.length}</p><h1>{labels[0]}</h1><p>{intro[locale]}</p></>:<Link className="dd-text-link" href={base}>← {labels[0]}</Link>}</section>
 <div className="dd-hub-grid">{names.map((name,i)=>i===selected?null:
 <Link key={name} className="dd-hub-card group" style={{"--hub-accent":colors[i]} as CSSProperties} href={base+"/hub/"+name.toLowerCase()}>
 <Art index={i}/><div className="dd-hub-fade"/><div className="dd-hub-info"><span className="dd-kicker" style={{color:colors[i]}}>{labels[i+1]}</span><h3>{name}</h3><ArrowUpRight size={18}/></div>
 </Link>)}</div></div>
}
