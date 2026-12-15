import Spoiler from "./Spoiler";
import RealmOverview from "./RealmOverview";
import Link from "next/link";
import {books,overview,landscape} from "@/lib/frieren-tr";

export function FrierenOverview({hub,compact=false,introOnly=false}:{hub:string;compact?:boolean;introOnly?:boolean}){
 return <RealmOverview compact={compact} introOnly={introOnly} hub={hub} intro={[overview,landscape]} articles={books} facts={[
 ["Alt tür","Melankolik yüksek fantezi, yolculuk ve gündelik yaşam"],
 ["Ana çatışma","Elflerin uzun ömrü, insan hayatının geçiciliği ve süren iblis tehdidi"],
 ["Büyü sistemi","Görselleştirme, mana kapasitesi ve öğrenilen teknikler"],
 ["Bölgeler","Merkez Topraklar, Kuzey Toprakları, Äußerst, Kuzey Platosu ve Ende"],
 ["Halklar","İnsanlar, elfler, cüceler ve iblisler"],
 ["Kurumlar ve topluluklar","Kıta Büyü Birliği, İmparatorluk ve Yıkımın Yedi Bilgesi"]
 ]} topics={[
 ["Büyünün dili","Übel’in makası, Fern’in Zoltraak’ı ve Flamme’nin çiçekleri büyünün sınırlarını nasıl çiziyor?"],
 ["Aureole’ye giden yol","Himmel’le yürüdüğü yollara dönen Frieren’i Granat Kontluğu’ndan Äußerst’e kadar takip edin."],
 ["İblislerin doğası","Bir iblis neden “Anne!” diye seslenir? Aura’nın terazisinden Lügner’in sözlerine uzanan aldatmacaları keşfedin."],
 ["Kıta Büyü Birliği","Stille avından Serie’nin mülakatına, birinci sınıf büyücü adaylarını bekleyen üç sınavı inceleyin."]
 ]}/>
}

const targets:Record<string,number>={"Katil Frieren":2,"Kıta Büyü Birliği'nin kurucusu Serie":3,"Granat Kontluğu":1,"Zoltraak":0,"mana bastırma tekniği":0,"Kıta Büyü Birliği":3};
const routeLinks:Record<string,number>={"Büyük Büyücü Flamme":0,"Giyotin Aura":2,"iblisler":2,"Birinci Sınıf Büyücü Sınavı":3,"Serie":3};
const examLinks:Record<string,number>={"Görselleştirme":0,"mana bastırma":0,"çiçek tarlası büyüsü":0,"Äußerst":1,"Kuzey Platosu":1,"Ende":1,"İblis Kral":2,"iblis ordusu":2};

export function Comparison({rows,title}:{rows:string[][];title:string}){
 return <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label={title}>
 <table className="w-full min-w-[640px] text-left">
 <thead><tr>{rows[0].map(cell=><th scope="col" key={cell} className="p-3">{cell}</th>)}</tr></thead>
 <tbody>{rows.slice(1).map(([label,...cells])=><tr key={label} className="border-t border-white/15">
 <th scope="row" className="p-3">{label}</th>{cells.map(cell=><td key={cell} className="p-3">{cell}</td>)}
 </tr>)}</tbody></table></div>
}
export function FrierenArticle({book,hub}:{book:typeof books[number];hub:string}){
 const route=book.slug==="aureole-ve-kita-haritasi";
 const exam=book.slug==="kita-buyu-birligi-ve-sinavlar";
 const names=route?["Himmel","Fern","Stark","Eisen"]:exam?["Serie","Sense","Genau","Denken","Übel","Land","Wirbel"]:[];
 const links={...targets,...(route?routeLinks:exam?examLinks:{})};
 const phrases=[...Object.keys(links),...names].sort((a,b)=>b.length-a.length);
 const pattern=new RegExp("("+phrases.join("|")+")","g");
 const seen=new Set<string>();
 function renderLine(line:string,i:number){
 if(line==="TABLE"&&book.table)return <Comparison key={i} rows={book.table} title={book.lines[i-2].slice(4)}/>;
 const Tag=line.startsWith("H2: ")?"h2":line.startsWith("H3: ")?"h3":"p";
 const content=Tag==="p"?line:line.slice(4);
 return <Tag key={i} id={Tag==="h2"?"lore-"+i:undefined}>{content.split(pattern).map((word,j)=>{
 if(j%2===0||seen.has(word))return word;
 const dest=books[links[word]];
 const character=names.includes(word);
 if(!character&&(!dest||dest===book))return word;
 seen.add(word);
 return <Link key={j} href={character?hub+"#characters":hub+"/"+dest.slug}>{word}</Link>
 })}</Tag>
 }
 const output:React.ReactNode[]=[];
 let hidden:React.ReactNode[]|undefined;
 let label="";
 book.lines.forEach((line,i)=>{
 if(line.startsWith("S: ")){label=line.slice(3);hidden=[]}
 else if(line==="/S"){output.push(<Spoiler key={book.slug+i} label={label}>{hidden}</Spoiler>);hidden=undefined}
 else (hidden??output).push(renderLine(line,i));
 });
 return <>
 <aside className="my-6 rounded-xl border border-teal-200/30 bg-teal-950/30 p-4"><strong>Bilgilendirme: </strong>{book.notice??(book===books[0]?"Bu rehber Frieren animesinin 1. sezonu kapsamındaki bilgileri içerir; ileri manga arklarına dair spoiler barındırmaz.":"Bu rehber Frieren animesinin 1. sezonu kapsamındaki olayları temel alır; ileri manga arklarına dair spoiler içermez.")}</aside>
 {output}
 <Link href={hub}>← Frieren Evreni Ana Sayfasına Dön</Link>
 </>
}
