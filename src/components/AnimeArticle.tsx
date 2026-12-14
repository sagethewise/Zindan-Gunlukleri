import Link from "next/link";
import {localizedBooks} from "@/lib/anime/books";
import en from "@/lib/anime/content-en.json";
import de from "@/lib/anime/content-de.json";
import {characters} from "@/lib/realm-characters";
import {Comparison} from "./FrierenLore";
import Spoiler from "./Spoiler";

const terms:Record<string,string[][]>={
 frieren:[["Zoltraak","visualization","Visualisierung","mana suppression","Manaunterdrückung","flower field spell","Blumenfeldzauber"],["Äußerst","Ende","Aureole","Northern Plateau","Nördliches Hochplateau","Granat"],["Aura","demons","Dämonen","Demon King","Dämonenkönig"],["Continental Magic Association","Kontinentaler Magieverband","first-class exam","Erstklassigenprüfung"]],
 "black-clover":[["Clover Kingdom","Königreich Clover","Spade","Heart","Diamond","Hino"],["grimoires","Grimoires","grimoire","Grimoire","Anti Magic","Antimagie"],["Magic Knights","Magieritter","Black Bulls","Schwarzer Stier"],["Qliphoth","devils","Teufel"]],
 "delicious-in-dungeon":[["Golden Kingdom","Goldenen Königreichs"],["resurrection","Wiederbelebung","ancient magic","alte Magie"],["living armor","Lebende Rüstungen","mimics","Mimiks"],["Canaries","Kanarienvögel"]]
};

export default function AnimeArticle({locale,world,slug,hub}:{locale:"en"|"de";world:string;slug:string;hub:string}){
 const t=(a:string,b:string)=>locale==="en"?a:b;
 const books=localizedBooks(world,locale);
 const cast=characters(world,locale);
 const sections={en,de}[locale][slug as keyof typeof en];
 const links=new Map<string,string>();
 terms[world].forEach((list,i)=>list.forEach(term=>links.set(term,books[i].slug)));
 for(const person of cast)for(const token of [person.title,person.title.split(" ")[0]]){
  if(token.length>3&&!links.has(token)&&!["The","King","Land","Serie"].includes(token.split(" ")[0]))links.set(token,person.slug);
 }
 for(const p of cast)if(["Serie","Land"].includes(p.title))links.set(p.title,p.slug);
 const pattern=new RegExp("(?<![\\p{L}])("+Array.from(links.keys(),s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}])","gu");
 function inline(text:string){
  return text.split(pattern).map((s,i)=>{
   const target=links.get(s);
   return i%2&&target&&target!==slug?<Link key={i} href={hub+"/"+target}>{s}</Link>:s;
  });
 }
 const notice=world==="black-clover"?t("Through episode 170. Manga spoilers are marked separately.","Bis Folge 170. Manga-Spoiler sind gesondert gekennzeichnet."):world==="frieren"?t("This guide covers season one of Frieren.","Dieser Leitfaden behandelt die erste Staffel von Frieren."):t("Covers season one. Character profiles may include later events.","Zur ersten Staffel. Figurenprofile können spätere Ereignisse enthalten.");
 return <>
 <aside><strong>{t("Spoiler warning","Spoilerwarnung")}</strong> · {notice} {t("Open only the sections you want to read.","Öffne nur die Abschnitte, die du lesen möchtest.")}</aside>
 {sections.map(({label,blocks},i)=><Spoiler key={i} locale={locale} enabled={!!label} label={"Spoiler · "+label}>
 {blocks.map(({text,rows,kind},k)=>{
  const id="section-"+i+"-"+k;
  if(kind==="h2")return <h2 id={id} key={id}>{text}</h2>;
  if(kind==="h3")return <h3 id={id} key={id}>{text}</h3>;
  if(kind==="table")return <Comparison key={id} title={label||rows[0].join(", ")} rows={rows}/>;
  return <p key={id}>{inline(text)}</p>;
 })}
 </Spoiler>)}
 {slug==="karakterler"&&Array.from(new Set(cast.map(p=>"group" in p?String(p.group):p.affiliation))).map(group=><section key={group}>
 <h2>{group}</h2>
 {cast.filter(p=>("group" in p?p.group:p.affiliation)===group).map(p=><Spoiler key={p.slug} label={p.title+(p.slug==="character-marcille"?t(" · Beyond season one"," · Nach Staffel 1"):"")+" · Spoiler"} locale={locale}>
 <strong>{p.affiliation}</strong><p>{p.body} {p.more}</p>
 <Link href={hub+"/"+p.slug}>{p.title} ↗</Link>
 {books.filter(b=>b.slug===p.read[0]&&b.slug!==slug).map(b=><p key={b.slug}><Link href={hub+"/"+b.slug}>{b.title}</Link></p>)}
 </Spoiler>)}</section>)}
 <h2>{t("Explore further","Weiterlesen")}</h2>
 <ul>{books.filter(b=>b.slug!==slug).map(b=><li key={b.slug}><Link href={hub+"/"+b.slug}>{b.title}</Link></li>)}
 {books.length===4&&<li><Link href={hub+"#characters"}>{t("Character guide","Figurenübersicht")}</Link></li>}</ul>
 <Link href={hub}>← {t("Back to the world guide","Zurück zur Weltübersicht")}</Link>
 </>;
}
