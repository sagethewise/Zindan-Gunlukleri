import Link from "next/link";
import {marked} from "marked";
import {middleEarthArticle,middleEarthPack} from "@/lib/middle-earth-pack";
import type {Locale} from "@/lib/i18n";
import Spoiler from "./Spoiler";

export default function MiddleEarthArticle({locale,slug,hub}:{locale:Locale;slug:string;hub:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const a=middleEarthArticle(locale,slug);
 if(!a)return null;
 const pack=middleEarthPack(locale);
 const terms:Record<string,string[]>={ainulindale:["Eru Ilúvatar","Aulë","Yavanna","Oromë","Valar","Maiar","Melian","Melkor","Eönwë"],irklar:["Elfler","Cüceler","İnsanlar","Elves","Dwarves","Men","Elben","Zwerge","Menschen","Noldor","Sindar","Teleri","Edain"],silmarils:["Silmariller","Silmarils","Silmaril","Doriath","Glaurung","Ungoliant","Lúthien","Öfke Savaşı","War of Wrath","Krieg des Zorns"]};
 const links=new Map<string,string>();
 for(const [id,list] of Object.entries(terms))if(id!==slug)for(const word of list)links.set(word,id);
 const pattern=new RegExp("(?<![\\p{L}])("+Array.from(links.keys()).sort((x,y)=>y.length-x.length).join("|")+")(?![\\p{L}])","gu");
 function html(markdown:string){
  const seen=new Set<string>();
  const clean=markdown.replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(pattern,word=>{
   if(seen.has(word))return word;
   seen.add(word);return "["+word+"]("+hub+"/"+links.get(word)+")";
  });
  return marked.parse(clean,{async:false,gfm:true});
 }
 const blocks=a.markdown.split(/(?=^## )/m).map(x=>x.trim()).filter(Boolean).map((part,i)=>{
  const heading=part.match(/^## (.+)$/m)?.[1]??"";
  let body=heading?part.replace(/^## .+\n+/,""):part;
  if(slug==="ainulindale"&&i===2)body=body.replace("Gandalf'a (Olórin)","Olórin'e");
  return {heading,body,index:i};
 });
 const sectionHtml=(body:string)=><div className="overflow-x-auto" dangerouslySetInnerHTML={{__html:html(body)}}/>;
 const label=(i:number)=>t("Hikâye ayrıntıları · Bölüm ","Story details · Section ","Handlungsdetails · Abschnitt ")+i;
 return <>
 <aside><strong>{t("Kaynak notu","Source note","Quellenhinweis")}</strong> · {a.source}</aside>
 <aside><strong>{t("Spoiler uyarısı","Spoiler warning","Spoilerwarnung")}</strong> · {t("Temel dünya bilgileri açık; önemli kimlikler, soy ilişkileri ve hikâyelerin sonuçları kapalıdır.","World-building is visible; major identities, lineage revelations and story outcomes are hidden by default.","Grundlagen der Welt sind sichtbar; wichtige Identitäten, Verwandtschaftsenthüllungen und Ausgänge der Geschichten bleiben zunächst verborgen.")}</aside>
 {blocks.map(({heading,body,index:i})=>{
  // Identical section order in all three locales. Keep spoiler headings inside the closed disclosure.
  if(slug==="silmarils"&&i===3){
   const lines=body.split("\n");
   const table=lines.filter(l=>l.startsWith("|"));
   const safe=table.map(l=>l.split("|").slice(0,-2).join("|")+"|").join("\n");
   const fate=table.map(l=>{const cells=l.split("|");return "|"+cells[1]+"|"+cells[cells.length-2]+"|"}).join("\n");
   return <section key={i}><h2 id={"middle-earth-"+i}>{heading}</h2>{sectionHtml(lines.filter(l=>!l.startsWith("|")).join("\n")+"\n\n"+safe)}<Spoiler locale={locale} label={t("Elf yurtlarının kaderi · Spoiler","Fate of the Elven realms · Spoilers","Schicksal der Elbenreiche · Spoiler")}>{sectionHtml(fate)}</Spoiler></section>;
  }
  const critical=(slug==="silmarils"&&i>0)||(slug==="ainulindale"&&(i===3||i===4));
  if(critical)return <Spoiler key={i} locale={locale} label={label(i)}>{heading&&<h2 id={"middle-earth-"+i}>{heading}</h2>}{sectionHtml(body)}</Spoiler>;
  // Isolate later-story revelations embedded in otherwise introductory race lore.
  if(slug==="irklar"&&(i===1||i===5||i===6)){
   const pieces=body.split(/\n\s*\n/);
   return <section key={i}>{heading&&<h2 id={"middle-earth-"+i}>{heading}</h2>}{pieces.map((p,j)=>{
    const risk=/Öfke Savaşı|War of Wrath|Krieg des Zorns|Sméagol|Gollum|Glaurung|Ancalagon|Shelob|Kankra|Fëanor'un isyanı|Fëanor's rebellion|Fëanors Aufstand/u.test(p);
    return <Spoiler key={j} enabled={risk} locale={locale}>{sectionHtml(p)}</Spoiler>;
   })}</section>;
  }
  return <section key={i}>{heading&&<h2 id={"middle-earth-"+i}>{heading}</h2>}{sectionHtml(body)}</section>;
 })}
 <h2>{t("Rehber serisine devam et","Continue the guide series","Weiter in der Leitfadenreihe")}</h2>
 <ul>{pack.articles.map((item,i)=>item.slug!==slug?<li key={item.slug}><Link href={hub+"/"+item.slug}>{i+1}. {item.title}</Link></li>:null)}</ul>
 <Link href={hub}>← {t("Orta Dünya ana sayfası","Middle-earth home","Zur Mittelerde-Übersicht")}</Link>
 </>;
}
