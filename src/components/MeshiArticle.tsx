import Link from "next/link";
import {remark} from "remark";
import gfm from "remark-gfm";
import html from "remark-html";
import {meshiBooks} from "@/lib/meshiBooks";
import {meshiSections} from "@/lib/meshiSections";
import {meshiCast} from "@/lib/meshiCast";
import {meshiHub} from "@/lib/meshiHub";
import Spoiler from "./Spoiler";

const parser=remark().use(gfm).use(html,{sanitize:true});
const anchors=[
 ["Altın Krallık Zindanı","Çılgın Büyücü","kapalı yeraltı ekosistemi"],
 ["Ruh Bağlama Laneti","Antik Büyü","mana yoğunluğu","Falin"],
 ["Yürüyen Mantarlar","Yaşayan Zırhlar","Golemler","besin zinciri","Kızıl Ejderha","beslenmek"],
 ["Batı Elfleri","Ork kabileleri","Kanaryalar","Cüce"],
 ["Laios","Marcille","Senshi","Chilchuck","Izutsumi","Mithrun","Thistle"]
];
export default function MeshiArticle({hub,index}:{hub:string;index:number}){
 const article=meshiSections[index];
 const seen=new Set<string>();
 function content(source:string){
 const md=source.split("\n").map(line=>{
 if(line.startsWith("#"))return line;
 anchors.forEach((words,n)=>{
 if(n===index)return;
 for(const word of words)if(!seen.has(word)&&line.includes(word)){
 line=line.replace(word,"["+word+"]("+hub+"/"+meshiBooks[n].slug+")");seen.add(word);
 }
 });
 return line;
 }).join("\n");
 return <div className="overflow-x-auto" dangerouslySetInnerHTML={{__html:String(parser.processSync(md))}}/>;
 }
 return <>
 <aside className="my-6 rounded-xl border border-amber-200/30 bg-amber-950/20 p-4">{article.notice} Gizli bölümleri ayrı ayrı açabilirsin.</aside>
 <h2 id="meshi-start">Genel bakış</h2>
 {content(article.intro)}
 {index!==4&&<h2 id="meshi-details">Rehber bölümleri</h2>}
 {article.sections.map((section,i)=>section.hidden?
 <Spoiler key={index+"-"+i} label={section.label}>{content(section.body)}</Spoiler>:
 <section key={i} id={"meshi-"+i}>{content(section.body)}</section>)}
 {index===4&&Array.from(new Set(meshiCast.map(p=>p.group))).map((group,i)=><section key={group}>
 <h2 id={"team-"+i}>{group}</h2>
 {meshiCast.filter(p=>p.group===group).map(p=><Spoiler key={p.slug} label={p.title}>
 <strong>{p.role}</strong><p>{p.body} {p.more}</p>
 <Link href={hub+"/"+p.slug}>Karakter profili ↗</Link> · <Link href={hub+"/"+p.read[0]}>{meshiBooks.find(b=>b.slug===p.read[0])?.title} ↗</Link>
 </Spoiler>)}</section>)}
 <h2 id="meshi-guides">Diğer rehberler</h2>
 <ul>{meshiBooks.map((b,i)=>i===index?null:<li key={b.slug}><Link href={hub+"/"+b.slug}>{meshiHub.topics[i]?.[0]??"Karakterler ansiklopedisi"}</Link></li>)}</ul>
 <Link href={hub}>← Delicious in Dungeon Evreni Ana Sayfasına Dön</Link>
 </>
}
