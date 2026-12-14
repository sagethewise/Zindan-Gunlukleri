import Link from "next/link";
import {marked} from "marked";
import {hogwartsArticle,hogwartsArticles} from "@/lib/hogwarts-content";
import Spoiler from "./Spoiler";

export default function HogwartsArticle({slug,hub}:{slug:string;hub:string}){
 const article=hogwartsArticle(slug);
 if(!article)return null;
 const related:Record<string,string[]>={"buyu-sistemi":["Asa İlmi","Hortkuluk","Hortkuluklar","Patronus Büyüsü"],hogwarts:["Hogwarts kurucuları","Uagadou Okulu","Yasak Orman","Sırlar Odası","Azkaban","Durmstrang"],"sihirli-yaratiklar":["Basilisk","Ruh Emiciler","Testraller","Anka Kuşu","Atadamlar"],kronoloji:["Mürver Asa","Diriltme Taşı","Büyücülük Savaşı","Ölüm Yadigârları"],karakterler:["Albus Dumbledore","Severus Snape","Lord Voldemort","Dobby","Hagrid","Remus Lupin","Sirius Black","Cedric Diggory"]};
 function renderMarkdown(value:string){
  let safe=value.replace(/</g,"&lt;").replace(/>/g,"&gt;");
  for(const [target,terms] of Object.entries(related)){
   if(target===slug)continue;
   for(const term of terms){
    const pattern=new RegExp("(?<![\\p{L}\\]])"+term+"(?![\\p{L}\\]])","u");
    safe=safe.replace(pattern,m=>"["+m+"]("+hub+"/"+target+")");
   }
  }
  return marked.parse(safe,{async:false,gfm:true});
 }
 return <>
 <aside><strong>Spoiler uyarısı</strong> · Bu rehber kitap ve filmlerdeki olaylara değinir. Önemli hikâye ayrıntıları kapalıdır; yalnızca okumak istediğin bölümü aç.</aside>
 {article.sections?.map((part,i)=><Spoiler key={i} enabled={part.spoiler} label={part.spoiler?("label" in part&&part.label?part.label+" · Spoiler içerir":"Spoiler içerir"):undefined}>
 {part.heading&&<h2 id={"hogwarts-"+i}>{part.heading}</h2>}
 {part.markdown&&<div className="overflow-x-auto" dangerouslySetInnerHTML={{__html:renderMarkdown(part.markdown)}}/>}
 </Spoiler>)}
 <h2>İlgili rehberler</h2>
 <ul>{hogwartsArticles.filter(a=>a.slug!==slug).map(a=><li key={a.slug}><Link href={hub+"/"+a.slug}>{a.title}</Link></li>)}</ul>
 <p><Link href={hub+"#characters"}>Karakter profillerini keşfet ↗</Link></p><Link href={hub}>← Hogwarts Dünyası ana sayfasına dön</Link>
 </>;
}
