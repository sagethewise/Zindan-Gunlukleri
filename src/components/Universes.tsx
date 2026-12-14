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


function sections(locale:Locale,world:string,name:string){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const overview=t("Genel Bakış","Overview","Überblick"), games=t("Oyunlar","Games","Spiele"), film=t("Film & Diziler","Film & TV","Filme & Serien"), books=t("Kitaplar","Books","Bücher");
 const first=(body:string):Entry=>({label:overview,title:name,body});
 const list=copy[locale];
 switch(world){
 case "dune":return [
 first(list[0]),
 {label:t("Haberler","News","Nachrichten"),title:"Dune: Awakening · Blood and Ice",body:t("1 Aralık 2026 · Funcom, ücretsiz Blood and Ice genişlemesini yayımladı. Oyuncular artık Arrakis’in kutup bölgesi Polar Sink’i keşfedebiliyor.","1 December 2026 · Funcom released Blood and Ice as a free expansion. Players can now explore the Polar Sink on Arrakis.","1. Dezember 2026 · Funcom hat die kostenlose Erweiterung Blood and Ice veröffentlicht. Spieler können nun die Polsenke auf Arrakis erkunden."),href:"https://duneawakening.com/news/",link:"Funcom"},
 {label:"Lore",title:"Arrakis",body:t("Çölde bir kumsolucanının izini sürmek ile imparatorluğun ticaretini anlamak aynı yere çıkar. Solucanların yaşam döngüsü baharatın oluşumuyla bağlantılıdır. Uzay Loncası’nın kılavuzlarıysa yıldızlar arasında güvenli rota seçmek için bu baharata bağımlıdır.","The lifecycle of the sandworms is intertwined with spice production. Spacing Guild navigators rely on spice to chart safe routes between stars. That is how the ecology of one desert shapes an empire.","Der Lebenszyklus der Sandwürmer hängt mit der Entstehung des Gewürzes zusammen. Die Navigatoren der Raumfahrergilde brauchen es für sichere Reisen zwischen Sternen. So prägt die Ökologie einer Wüste ein ganzes Imperium.")},
 {label:books,title:t("Frank Herbert’in altı romanı","Frank Herbert’s six novels","Frank Herberts sechs Romane"),body:t("Yayın sırasıyla okuyun. Dune → Dune Mesihi → Dune Çocukları → Dune Tanrı İmparatoru → Dune Sapkınları → Dune Rahibeler Meclisi.","Read in publication order. Dune → Dune Messiah → Children of Dune → God Emperor of Dune → Heretics of Dune → Chapterhouse: Dune.","In der Reihenfolge der Veröffentlichung mit den Originaltiteln. Dune → Dune Messiah → Children of Dune → God Emperor of Dune → Heretics of Dune → Chapterhouse: Dune.")},
 {label:film,title:"Dune · Dune: Part Two · Dune: Prophecy",body:t("Paul Atreides’in öyküsü için önce Dune (2021), ardından Dune: Part Two (2024) ile başlayın. Bene Gesserit’in kökenini merak ediyorsanız binlerce yıl öncesine giden Dune: Prophecy dizisine geçin.","Follow Paul in Dune (2021) and Dune: Part Two (2024). For the origins of the Bene Gesserit, step back thousands of years with the series Dune: Prophecy.","Beginne mit Dune (2021) und Dune: Part Two (2024). Die Serie Dune: Prophecy führt Jahrtausende zurück zu den Ursprüngen der Bene Gesserit.")},
 {label:games,title:"Dune: Awakening · Dune: Spice Wars",body:t("Arrakis’i yürüyerek keşfetmek, su bulmak ve üs kurmak için Awakening’i seçin. Bir hanedanı yönetip baharat ticaretine ve siyasete yön vermek istiyorsanız Spice Wars ile başlayın.","Choose Awakening for survival and base building on Arrakis. Choose Spice Wars to lead a faction through trade, diplomacy and warfare.","In Awakening erkundest du Arrakis und baust eine Basis. In Spice Wars führst du eine Fraktion durch Handel, Diplomatie und Krieg.")}
 ];
 case "warcraft":return [first(list[1]),{label:"Lore",title:"Azeroth",body:t("Azeroth’un geçmişini Karanlık Portal’ın açılışından itibaren takip edin.","Trace Azeroth’s history from the opening of the Dark Portal.","Verfolge Azeroths Geschichte ab der Öffnung des Dunklen Portals."),href:localizedPath(locale,"games","azeroth-warcraft-universe-lore-guide"),link:"Warcraft Lore"},{label:games,title:"World of Warcraft",body:t("Azeroth maceranız için oyun sürümünü seçin.","Choose your edition of World of Warcraft.","Wähle deine Version von World of Warcraft."),href:localizedPath(locale,"games","hub/world-of-warcraft"),link:"World of Warcraft"}];
 case "frieren":return [first(list[2]),{label:t("Anime & Manga","Anime & Manga","Anime & Manga"),title:"Frieren: Beyond Journey’s End",body:t("Hikâyeyi ilk ciltte veya animenin ilk bölümünde, kahramanların başkente dönüşüyle başlatın.","Start with volume one or episode one as the heroes return to the capital.","Beginne mit Band eins oder Folge eins, wenn die Helden in die Hauptstadt zurückkehren.")}];
 case "star-wars":return [first(t("Galaktik İmparatorluk’a karşı direnişi Luke, Leia ve Han’ın gözünden izleyin. Jedi ve Sith arasındaki mücadelenin siyasi sonuçları, farklı kuşakların hikâyelerini birbirine bağlar.","Join Luke, Leia and Han in the rebellion against the Galactic Empire. The conflict between Jedi and Sith connects generations.","Begleite Luke, Leia und Han im Kampf gegen das Galaktische Imperium. Der Konflikt zwischen Jedi und Sith verbindet Generationen.")),{label:film,title:t("Orijinal üçleme","Original trilogy","Originaltrilogie"),body:"IV · A New Hope → V · The Empire Strikes Back → VI · Return of the Jedi"}];
 default:return [first(t("Uzak gelecekte insanlığın İmparatorluğu sayısız cephede savaşıyor. Masaüstü minyatür oyunlarından romanlara uzanan bu evrende her ordu aynı galaksiyi farklı bir gözle görüyor.","In the far future, the Imperium of Man fights on countless fronts. Each army offers a different view of the galaxy, from tabletop battles to novels.","In ferner Zukunft kämpft das Imperium der Menschheit an zahllosen Fronten. Jede Armee zeigt eine andere Perspektive auf die Galaxis.")),{label:books,title:"Eisenhorn · Dan Abnett",body:t("Engizisyonun izinde bir polisiye için Gregor Eisenhorn’un ilk üç romanıyla başlayın.","Explore the Inquisition through Gregor Eisenhorn’s first three investigations.","Lerne die Inquisition mit Gregor Eisenhorns ersten drei Ermittlungen kennen.")+" Xenos → Malleus → Hereticus."}];
 }
}

function Art({slug}:{slug:string}){
 if(categories.some(category=>category.id===slug)){
   return <div aria-hidden className={styles.art} style={{backgroundImage:"url(/images/universes/"+slug+".webp)"}}/>
 }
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
 return <div className="dd-shell dd-games-index">
 <Breadcrumbs locale={locale} items={crumbs}/>
 {item?<>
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
