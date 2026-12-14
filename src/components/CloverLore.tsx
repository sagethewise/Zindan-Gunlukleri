import Link from "next/link";
import {cloverBooks} from "@/lib/cloverBooks";
import {cloverHub} from "@/lib/cloverHub";
import {cloverCast} from "@/lib/cloverCast";
import {Comparison} from "./FrierenLore";

export function CloverOverview({hub}:{hub:string}){
 return <section className="markdown-body mx-auto my-8 min-w-0 max-w-4xl">
 {cloverHub.intro.map(p=><p key={p}>{p}</p>)}
 <details><summary>Diyar künyesi</summary><Comparison title="Diyar künyesi" rows={cloverHub.facts}/></details>
 <h2>Bu diyarda neleri keşfedeceksiniz?</h2>
 <ul>{cloverHub.topics.map(([title,body],i)=><li key={title}><Link href={hub+"/"+cloverBooks[i].slug}>{title}</Link> — {body}</li>)}</ul>
 <Link href={hub+"#characters"}>Black Clover karakterler rehberi ↗</Link>
 </section>
}

const terms=[
 ["Yonca Krallığı","Maça Krallığı","Kupa Krallığı","Hino Ülkesi","Elmas Krallığı"],
 ["Mana Yöntemi","Beş yapraklı kara Grimoire","Grimoire","Anti-Büyü","Gizemli Aşama (Arcane Stage)","Mana Bölgesi"],
 ["9 Büyü Şövalyesi Birliği","Büyücü Kral","Kaptan Yami","Fuegoleon","Büyü Şövalyeleri","Yami Sukehiro","William Vangeance","Nacht Faust"],
 ["Qliphoth Ağacı","Elf lideri Licht","İlk Büyücü Kral Lumiere","şeytanlar","Şeytanlar","şeytanlara"]
];
export function CloverArticle({book,hub}:{book:typeof cloverBooks[number];hub:string}){
 const links=new Map<string,string>();
 for(const person of cloverCast){
 const name=person.title.split(" (")[0];
 links.set(name,"#characters");
 if(!["Üçüncü","Cadı","Kraliçe"].includes(name.split(" ")[0]))links.set(name.split(" ")[0],"#characters");
 }
 for(const [i,list] of terms.entries())if(book.slug!==cloverBooks[i].slug)
 for(const term of list)links.set(term,"/"+cloverBooks[i].slug);
 links.set("Kara Üçlü","/"+cloverBooks[book.slug===cloverBooks[3].slug?0:3].slug);
 const pattern=new RegExp("(?<![\\p{L}])("+[...links.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replaceAll("(","\\(").replaceAll(")","\\)")).join("|")+")(?![\\p{L}])","gu");
 const seen=new Set<string>();
 function inline(text:string){
 return text.split(pattern).map((word,j)=>{
 if(j%2===0||seen.has(word))return word;
 seen.add(word);
 return <Link key={j} href={hub+links.get(word)}>{word}</Link>;
 });
 }
 return <>
 <aside className="my-6 rounded-xl border border-amber-200/30 bg-amber-950/20 p-4">{book.notice}</aside>
 {book.lines.map((line,i)=>{
 if(line==="TABLE")return <Comparison key={i} title={book.lines[i-1].replace(/^H2: /,"")} rows={book.table}/>;
 if(line.startsWith("H2: "))return <h2 key={i} id={"lore-"+i}>{line.includes("Hino Ülkesi")&&line.includes("Ötesi")&&<small className="block text-sm text-amber-300">Manga bilgisi</small>}{line.slice(4)}</h2>;
 if(line.startsWith("H3: "))return <h3 key={i}>{line.slice(4)}</h3>;
 const colon=line.indexOf(": ");
 return <p key={i}>{colon>0&&colon<65?<><strong>{inline(line.slice(0,colon))}</strong>{inline(line.slice(colon))}</>:inline(line)}</p>
 })}
 <p><Link href={hub+"#characters"}>Black Clover Karakterler Rehberi</Link></p>
 <Link href={hub}>← Black Clover Evreni Ana Sayfasına Dön</Link>
 </>
}
