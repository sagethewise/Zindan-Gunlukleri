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
export default function Universes({locale}:{locale:Locale}){
 const labels=universeLabels[locale];
 return <main className={styles.page}><h1>{labels[0]}</h1>
 {["Dune","Warcraft","Frieren"].map((name,i)=><article key={name} id={name.toLowerCase()} className={i===0?styles.desert:undefined}>
 <small>{labels[i+1]}</small><h2>{name}</h2><p>{copy[locale][i]}</p></article>)}</main>
}