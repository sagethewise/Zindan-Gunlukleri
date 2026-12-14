import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";
type Production={title:string;id:string;cast:string;ratings?:[number,string,number|null,number]};
const films:Record<string,Production[]>={
 villeneuve:[
 {title:"Dune (2021)",id:"tt1160419",ratings:[8,"m/dune_2021",83,90],cast:"Timothée Chalamet|Paul Atreides;Rebecca Ferguson|Jessica;Oscar Isaac|Leto Atreides;Zendaya|Chani;Jason Momoa|Duncan Idaho;Josh Brolin|Gurney Halleck;Stellan Skarsgård|Vladimir Harkonnen;Javier Bardem|Stilgar;Sharon Duncan-Brewster|Liet-Kynes;Charlotte Rampling|Gaius Helen Mohiam"},
 {title:"Dune: Part Two (2024)",id:"tt15239678",ratings:[8.4,"m/dune_part_two",92,95],cast:"Timothée Chalamet|Paul Atreides;Zendaya|Chani;Rebecca Ferguson|Jessica;Javier Bardem|Stilgar;Austin Butler|Feyd-Rautha;Florence Pugh|Irulan;Christopher Walken|Shaddam IV;Léa Seydoux|Margot Fenring;Josh Brolin|Gurney Halleck;Dave Bautista|Glossu Rabban"}],
 adaptations:[
 {title:"Dune (1984)",id:"tt0087182",ratings:[6.2,"m/dune_1984",36,65],cast:"Kyle MacLachlan|Paul Atreides;Francesca Annis|Jessica;Jürgen Prochnow|Leto Atreides;Sean Young|Chani;Sting|Feyd-Rautha;Virginia Madsen|Irulan;Patrick Stewart|Gurney Halleck;Kenneth McMillan|Vladimir Harkonnen"},
 {title:"Frank Herbert’s Dune (2000)",id:"tt0142032",ratings:[6.9,"tv/frank_herberts_dune",null,72],cast:"Alec Newman|Paul Atreides;William Hurt|Leto Atreides;Saskia Reeves|Jessica;Barbora Kodetová|Chani;Julie Cox|Irulan;Uwe Ochsenknecht|Stilgar"},
 {title:"Children of Dune (2003)",id:"tt0287839",ratings:[7.2,"tv/children_of_dune",80,71],cast:"James McAvoy|Leto II;Jessica Brooks|Ghanima;Alec Newman|Paul Atreides;Daniela Amavia|Alia Atreides;Julie Cox|Irulan;Susan Sarandon|Wensicia;Edward Atterton|Duncan Idaho;Steven Berkoff|Stilgar"}],
 prophecy:[{title:"Dune: Prophecy (2024)",id:"tt10466872",ratings:[7.3,"tv/dune_prophecy",64,63],cast:"Emily Watson|Valya Harkonnen;Olivia Williams|Tula Harkonnen;Travis Fimmel|Desmond Hart;Jodhi May|Natalya;Mark Strong|Javicco Corrino;Sarah-Sofie Boussnina|Ynez;Chloe Lea|Lila;Josh Heuston|Constantine Corrino"}],
 "part-three":[{title:"Dune: Part Three (2026)",id:"tt31378509",cast:"Timothée Chalamet|Paul Atreides;Zendaya|Chani;Jason Momoa|Hayt;Florence Pugh|Irulan;Rebecca Ferguson|Jessica;Anya Taylor-Joy|Alia Atreides;Robert Pattinson|Scytale;Josh Brolin|Gurney Halleck;Javier Bardem|Stilgar;Charlotte Rampling|Gaius Helen Mohiam"}]
};
export default function DuneScreen({slug,locale}:{slug:string;locale:Locale}){
 const records=films[slug];if(!records)return null;
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const date=new Intl.DateTimeFormat(locale,{dateStyle:"long",timeZone:"UTC"}).format(new Date("2026-12-14"));
 const percent=(value:number|null)=>value===null?t("Puan yok","Not rated","Keine Wertung"):locale==="tr"?"%"+value:value+"%";
 return <section className={s.screenSheet} aria-label={t("Yapım bilgileri","Production details","Produktionsdetails")}>{records.map(({title,id,cast,ratings:r},i)=>{
 const imdb="https://www.imdb.com/title/"+id+"/";
 const rt="https://www.rottentomatoes.com/"+r?.[1];
 return <details key={id} open={i===0}><summary>{title} · {r?t("Oyuncular ve puanlar","Cast and ratings","Besetzung und Bewertungen"):t("Oyuncu kadrosu","Cast","Besetzung")}</summary>
 <div className={s.screenBody}>
 {r&&<><div className={s.screenScores}>
 <a href={imdb+"ratings/"} target="_blank" rel="noopener noreferrer">IMDb ↗<strong>{r[0].toLocaleString(locale,{minimumFractionDigits:1})}/10</strong></a>
 <a href={rt} target="_blank" rel="noopener noreferrer">Rotten Tomatoes · {t("Eleştirmen","Critics","Kritik")} ↗<strong>{percent(r[2])}</strong></a>
 <a href={rt} target="_blank" rel="noopener noreferrer">Rotten Tomatoes · {t("İzleyici","Audience","Publikum")} ↗<strong>{percent(r[3])}</strong></a>
 </div><small>{t("Puan kontrolü","Ratings checked","Bewertungen geprüft am")} · {date}</small></>}
 <b>{t("Başlıca oyuncular","Principal cast","Hauptbesetzung")}</b>
 <div className={s.screenCast}>{cast.split(";").map(pair=>{const [actor,role]=pair.split("|");return <div key={actor}><b>{actor}</b><span>{role}</span></div>})}</div>
 <a href={imdb+"fullcredits/"} target="_blank" rel="noopener noreferrer">{t("IMDb’de tüm kadroyu gör","Full cast on IMDb","Gesamte Besetzung auf IMDb")} ↗</a>
 </div></details>})}</section>
}