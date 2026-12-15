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
 const terms:Record<string,string[]>={ainulindale:["Eru Ilúvatar","Aulë","Yavanna","Oromë","Valar","Maiar","Melian","Melkor","Eönwë"],irklar:["Elfler","Cüceler","İnsanlar","Elves","Dwarves","Men","Elben","Zwerge","Menschen","Noldor","Sindar","Teleri","Edain"],silmarils:["Silmariller","Silmarils","Silmaril","Doriath","Glaurung","Ungoliant","Lúthien","Öfke Savaşı","War of Wrath","Krieg des Zorns"],numenor:["Númenor","Annatar","Celebrimbor","Eregion","Akallabêth","Elendil","Isildur","Narya","Nenya","Vilya","Son İttifak","Last Alliance","Letzte Bündnis"],"ucuncu-cag":["Gandalf","Saruman","Dol Guldur","Smaug","Shire","Auenland","Hobbit","Frodo","Yüzük Savaşı","War of the Ring","Ringkrieg","Angmar"],"cografya-buyu":["Palantír","Palantíri","palantíri","Mithril","mithril","Narsil","Andúril","Glamdring","Orcrist","Gurthang","Düz Yol","Straight Road","Gerade Weg","Mordor","Moria"],karakterler:["Galadriel","Aragorn","Arwen","Elrond","Elros","Fëanor","Glorfindel","Círdan","Legolas","Gimli","Boromir","Samwise","Samweis","Thorin","Melian","Thingol","Eärendil","Elwing","Théoden","Éowyn","Faramir","Tom Bombadil","Gollum","Sméagol"]};
 const links=new Map<string,string>();
 for(const [id,list] of Object.entries(terms))if(id!==slug)for(const word of list)if(!links.has(word))links.set(word,id);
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
  // Encyclopedia: keep the basic names visible and put late-story identities and outcomes behind disclosures.
  if(slug==="karakterler"&&(i===1||i===4)){
   const lines=body.split("\n").filter(l=>l.startsWith("|"));
   const cells=lines.map(l=>l.split("|").slice(1,-1).map(x=>x.trim()));
   const names=cells.slice(2).map((row,j)=>{
    const name=row[0].split(" (")[0].split(" /")[0];
    const identity=i===1&&j>=4;
    const safeName=identity&&j===4?"Melkor":name;
    return {name:safeName,kind:identity?"":row[1],full:lines[j+2]};
   });
   return <section key={i}><h2 id={"middle-earth-"+i}>{i===1?t("Kozmik güçler ve ilahi varlıklar","Cosmic powers and divine beings","Kosmische Mächte und göttliche Wesen"):t("Yüzük Kardeşliği ve Hobbit","The Fellowship and The Hobbit","Die Gefährten und der Hobbit")}</h2>{names.map((row,j)=><section key={j}><h3>{row.name}{row.kind&&" · "+row.kind}</h3><Spoiler locale={locale}>{sectionHtml([lines[0],lines[1],row.full].join("\n"))}</Spoiler></section>)}</section>;
  }
  if(slug==="karakterler"&&i>=2&&i<=6){
   const pieces=body.split(/\n(?=- \*\*)/).filter(Boolean);
   return <section key={i}><h2 id={"middle-earth-"+i}>{heading}</h2>{pieces.map((p,j)=>{
    const name=p.match(/^- \*\*([^*]+)\*\*/)?.[1]?.split(" (")[0]?.split(" /")[0]??t("Karakter","Character","Figur");
    return <section key={j}><h3>{name}</h3><Spoiler locale={locale}>{sectionHtml(p)}</Spoiler></section>;
   })}</section>;
  }
  if(slug==="cografya-buyu"&&i===2){
   const [story,regions]=body.split(/(?=^### )/m);
   return <section key={i}><h2 id={"middle-earth-"+i}>{heading}</h2><Spoiler locale={locale}>{sectionHtml(story)}</Spoiler>{regions&&sectionHtml(regions)}</section>;
  }
  if(slug==="cografya-buyu"&&i===3){
   const pieces=body.split(/\n(?=- \*\*)/).filter(Boolean);
   return <section key={i}><h2 id={"middle-earth-"+i}>{heading}</h2>{pieces.map((p,j)=>{
    const name=p.match(/^- \*\*([^*]+)\*\*/)?.[1]??t("Eser","Artefact","Artefakt");
    return <section key={j}><h3>{name}</h3><Spoiler locale={locale}>{sectionHtml(p)}</Spoiler></section>;
   })}</section>;
  }
  if(i===0&&(slug==="numenor"||slug==="karakterler")){
   return <section key={i}><p>{a.summary}</p><Spoiler locale={locale} label={t("Önceki çağlarla bağlantılar","Connections with earlier ages","Verbindungen zu früheren Zeitaltern")}>{sectionHtml(body)}</Spoiler></section>;
  }
  if(slug==="numenor"&&i===3){
   const [founding,...later]=body.split(/(?=^### )/m);
   const [lineage,...culture]=founding.split(/\n\s*\n/);
   return <section key={i}><h2 id={"middle-earth-"+i}>{t("Númenor uygarlığı","Civilisation of Númenor","Die Kultur Númenors")}</h2>{sectionHtml(culture.join("\n\n"))}<Spoiler locale={locale} label={t("Kuruluş ve kraliyet soyu","Foundation and royal lineage","Gründung und Königsgeschlecht")}>{sectionHtml(lineage)}</Spoiler>{later.length>0&&<Spoiler locale={locale} label={t("Númenor'un kaderi","The fate of Númenor","Númenors Schicksal")}>{sectionHtml(later.join("\n\n"))}</Spoiler>}</section>;
  }
  if(slug==="ucuncu-cag"&&i>0){
   const heads=[t("Istari ve Yüzük'ün tarihi","The Istari and the history of the Ring","Die Istari und die Geschichte des Rings"),t("Kuzey krallıkları ve Rohan","Northern realms and Rohan","Die nördlichen Reiche und Rohan"),t("Erebor Seferi","The Quest of Erebor","Die Fahrt zum Erebor"),t("Yüzük Savaşı","The War of the Ring","Der Ringkrieg"),t("Dördüncü Çağ","The Fourth Age","Das Vierte Zeitalter")];
   return <section key={i}><h2 id={"middle-earth-"+i}>{heads[i-1]??t("Kronoloji","Chronology","Chronologie")}</h2>{i===1&&<p>{t("Beş Büyücü: Gandalf, Saruman, Radagast ve iki Mavi Büyücü.","The Five Wizards: Gandalf, Saruman, Radagast and the two Blue Wizards.","Die fünf Zauberer: Gandalf, Saruman, Radagast und die beiden Blauen Zauberer.")}</p>}<Spoiler locale={locale}>{sectionHtml(body)}</Spoiler></section>;
  }
  if(slug==="cografya-buyu"&&i===1){
   const pieces=body.split(/\n(?=- \*\*)/);
   return <section key={i}><h2 id={"middle-earth-"+i}>{heading}</h2>{sectionHtml(pieces.slice(0,2).join("\n"))}{pieces.slice(2).map((part,j)=><Spoiler key={j} locale={locale}>{sectionHtml(part)}</Spoiler>)}</section>;
  }
  const critical=(slug==="silmarils"&&i>0)||(slug==="ainulindale"&&(i===3||i===4))||(slug==="numenor"&&i>=2)||(slug==="karakterler"&&i===7);
  if(critical)return <Spoiler key={i} locale={locale} label={label(i)}>{heading&&<h2 id={"middle-earth-"+i}>{heading}</h2>}{sectionHtml(body)}</Spoiler>;
  if(slug==="numenor"&&i===1){const pieces=body.split(/\n(?=- \*\*Rivendell|- \*\*Bruchtal|- \*\*Ayrıkvadi)/);return <section key={i}><h2 id={"middle-earth-"+i}>{heading}</h2>{sectionHtml(pieces[0])}{pieces[1]&&<Spoiler locale={locale}>{sectionHtml(pieces[1])}</Spoiler>}</section>}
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
