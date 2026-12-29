import type {Locale} from "./i18n";
import type {Snapshot} from "./everloot-trends";
import {tagLabel} from "./tag-translations";

/** Written answers under the charts, worked out from the latest archived sample. */
export function foreverAnswers(data:Snapshot["data"],locale:Locale):{question:string;answer:string}[]{
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const pct=(share:number)=>new Intl.NumberFormat(locale,{style:"percent",maximumFractionDigits:1}).format(share);
 const num=(n:number)=>new Intl.NumberFormat(locale).format(n);
 const day=new Intl.DateTimeFormat(locale,{dateStyle:"long",timeZone:"UTC"}).format(new Date(data.dataAsOf));
 const named=(c:{label:string;share:number})=>(locale==="tr"?c.label:tagLabel(c.label,locale))+" ("+pct(c.share)+")";
 const classes=[...data.classes].sort((a,b)=>b.count-a.count);
 const [first,second,third]=classes,last=classes.at(-1),beforeLast=classes.at(-2);
 const horde=data.factions.find(f=>f.label==="Horde"),alliance=data.factions.find(f=>f.label==="Alliance");
 const cap=data.levels.find(l=>/\b60$/.test(l.label));
 const out:{question:string;answer:string}[]=[];
 if(first&&second&&third&&last&&beforeLast&&classes.length>4)out.push(
  {question:t("WoW Forever’da en çok oynanan class hangisi?","What is the most played class in WoW Forever?","Was ist die meistgespielte Klasse in WoW Forever?"),
   answer:t(`${day} tarihli örneklemde ilk sırada ${named(first)} var. Onu ${named(second)} ve ${named(third)} izliyor.`,
    `In the sample of ${day} the most played class is ${named(first)}, followed by ${named(second)} and ${named(third)}.`,
    `In der Stichprobe vom ${day} liegt ${named(first)} vorn. Dahinter folgen ${named(second)} und ${named(third)}.`)},
  {question:t("En az oynanan class hangisi?","What is the least played class?","Welche Klasse wird am wenigsten gespielt?"),
   answer:t(`Son sırada ${named(last)}, hemen üstünde ${named(beforeLast)} var. Az oynanması zayıf olduğu anlamına gelmez, bu sayılar yalnızca tercihi gösterir.`,
    `${named(last)} is in last place, with ${named(beforeLast)} just above. Few players does not mean a weak class; these numbers only show what people choose.`,
    `Auf dem letzten Platz steht ${named(last)}, knapp davor ${named(beforeLast)}. Wenig gespielt heißt nicht schwach, die Zahlen zeigen nur, was gewählt wird.`)});
 if(horde&&alliance){
  const even=Math.abs(horde.share-alliance.share)<0.02,lead=horde.share>=alliance.share?horde:alliance,other=lead===horde?alliance:horde;
  out.push({question:t("Horde mu Alliance mı daha kalabalık?","Are there more Horde or Alliance players?","Gibt es mehr Horde oder Allianz?"),
   answer:t(`${named(lead)} önde, karşı tarafın payı ${pct(other.share)}. ${even?"Fark iki puandan az, yani iki taraf neredeyse eşit.":"Bu oran yalnızca veri gönderen eklenti kullanıcılarının gördüğü karakterleri sayar. Çoğu Horde ya da Alliance tarafında oynuyorsa sonuç o tarafa kayar."} Tek bir realm’de denge çok farklı olabilir.`,
    `${named(lead)} is ahead, and the other side has ${pct(other.share)}. ${even?"The gap is under two points, so the factions are almost even.":"The share only counts characters seen by the addon users who send data. If most of them play on one side, the result leans that way."} A single realm can look very different.`,
    `Vorn liegt ${named(lead)}, die Gegenseite kommt auf ${pct(other.share)}. ${even?"Der Abstand beträgt weniger als zwei Prozentpunkte, beide Seiten sind also fast gleich stark.":"Gezählt werden nur Charaktere, die den beitragenden Addon-Nutzern begegnet sind. Spielen die meisten von ihnen auf einer Seite, verschiebt sich das Ergebnis dorthin."} Auf einem einzelnen Realm kann es ganz anders aussehen.`)});
 }
 if(cap)out.push({question:t("Oyuncuların ne kadarı level 60?","How many players are level 60?","Wie viele Spieler sind Stufe 60?"),
  answer:t(`Örneklemdeki karakterlerin ${pct(cap.share)} kadarı level 60. Bu oran karakterleri sayar, oyuncuları değil: Yeni açılan her yan karakter oranı aşağı çeker.`,
   `${pct(cap.share)} of the characters in the sample are level 60. That counts characters, not players, so every new alt pulls the share down.`,
   `${pct(cap.share)} der Charaktere in der Stichprobe sind Stufe 60. Gezählt werden Charaktere, nicht Spieler. Jeder neue Zweitcharakter senkt also den Anteil.`)});
 out.push({question:t("WoW Forever’ı kaç kişi oynuyor?","How many people play WoW Forever?","Wie viele Leute spielen WoW Forever?"),
  answer:t(`Bunu yalnızca Blizzard bilir ve bir oyuncu sayısı yayımlamadı. Bu sayfadaki ${num(data.characters)} karakter bir örneklemdir. Sınıfları birbiriyle karşılaştırmaya yarar, toplam oyuncu sayısını göstermez.`,
   `Only Blizzard knows, and it has not published a player count. The ${num(data.characters)} characters on this page are a sample. They are good for comparing classes with each other, not for estimating the total.`,
   `Das weiß nur Blizzard, und eine Spielerzahl wurde nicht veröffentlicht. Die ${num(data.characters)} Charaktere auf dieser Seite sind eine Stichprobe. Damit lassen sich Klassen vergleichen, die Gesamtzahl verraten sie nicht.`)});
 return out;
}
