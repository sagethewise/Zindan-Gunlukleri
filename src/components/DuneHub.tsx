import s from "./DuneDiscover.module.css";
import {pageMetadata} from "@/lib/seo";
import {duneDepth} from "@/lib/dune-depth";
import {SpoilerAlert} from "./WorldTimeline";
import {isSpoiler} from "@/lib/spoilers";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {notFound} from "next/navigation";
import {messages,localizedPath,universePaths,universeLabels,type Locale} from "@/lib/i18n";
import {designText} from "@/lib/game-hubs";
import {GUIDE_CARD_SIZES,READER_COVER_SIZES} from "@/lib/image-sizes";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import {duneSections} from "./dune-content";
import DuneTabs from "./DuneTabs";


const extra=[
 [
  "Atreides ailesi Caladan’da deniz gücüyle tanınır. Arrakis’te ise bir kum tepesini geçmek bile yerel bilgi gerektirir. Leto’nun Fremenlerle ittifak arayışı, ailesinin değişen koşullara verdiği en önemli yanıttır.",
  "The Atreides know the seas of Caladan. On Arrakis even crossing a dune takes local knowledge. Leto’s search for Fremen allies is his answer to a landscape where the old advantages vanish.",
  "Auf Caladan kennen die Atreides das Meer. Auf Arrakis verlangt schon eine Dünenquerung Ortskenntnis. Deshalb sucht Leto Verbündete unter den Fremen."
 ],
 [
  "İkinci filmin sonunda aynı kararı üç kişinin gözünden düşünün. Stilgar inancının doğrulandığını görüyor, Jessica yıllardır hazırladığı zemini kullanıyor, Chani ise sevdiği insanın değişimine tanık oluyor. Üçüncü filme giderken bu ayrım, hanedanların soy ağacından daha iyi bir pusula.",
  "Revisit the second film’s ending through three pairs of eyes. Stilgar sees his faith confirmed, Jessica sees years of planning bear fruit and Chani watches someone she loves change. Those differences matter going into the third film.",
  "Am Ende des zweiten Films sieht Stilgar seinen Glauben bestätigt, Jessica erlebt die Früchte ihrer Planung und Chani sieht, wie ein geliebter Mensch sich verändert. Diese Unterschiede sind vor dem dritten Film entscheidend."
 ],
 [
  "Kuzeye ilk yolculuğunuzda hedefinizi küçük tutun. Haritada dönüş yolunu belirleyin, sıcak kalabildiğiniz noktaları işaretleyin ve ilk kontratı bu duraklara göre seçin. Böylece yeni bölgeyi öğrenirken bütün kaynaklarınızı tek sefere bağlamazsınız.",
  "Keep the first trip short. Trace a return route, mark places where you can stay warm and choose a contract along that route. Learn the new region before committing your supplies to a longer expedition.",
  "Plane den ersten Ausflug kurz. Markiere warme Orte und einen Rückweg. Wähle dann einen Auftrag entlang dieser Route, bevor du Vorräte für eine längere Expedition einsetzt."
 ],
 [
  "Fremenlerin kumda düzensiz adımlarla yürümesiyle titreşim üreten çağırıcılar kullanması aynı bilginin iki sonucudur. Birinde rüzgârın rastlantısal ritmini taklit ederler. Diğerinde solucanın dikkatini özellikle seçtikleri noktaya çekerler.",
  "An uneven sandwalk and a mechanical thumper put the same knowledge to opposite uses. One imitates the randomness of wind. The other draws a worm to a chosen spot.",
  "Der unregelmäßige Sandgang ahmt den Wind nach. Ein Klopfer dagegen lockt den Wurm gezielt an. Beide Techniken nutzen dasselbe Wissen über Schwingungen."
 ],
 [
  "Stilgar’ın Dük Leto’ya ilk selamını hatırlayın. Salondaki çoğu kişi hakaret görürken Duncan Idaho bir armağanı tanır. Aynı hareketi iki kültür arasında çevirebilmesi, Duncan’ın diplomatik değerini gösterir.",
  "Remember Stilgar greeting Duke Leto. Where the court sees an insult, Duncan Idaho recognises a gift. His ability to interpret that gesture makes him an unusually valuable diplomat.",
  "Bei Stilgars Begrüßung von Herzog Leto erkennt Duncan Idaho ein Geschenk, wo der Hof eine Beleidigung sieht. Die Geste richtig zu deuten macht ihn zum Diplomaten."
 ],
 [
  "Jessica ile Şadout Mapes’in karşılaşmasında bir cümlenin nasıl tamamlandığına dikkat edin. Mapes beklediği cevabın bir bölümünü duyunca geri kalanını kendi inancıyla doldurur. Kehanetin iki tarafı aynı sözlerden farklı anlamlar çıkarabilir.",
  "Watch how a sentence ends when Jessica meets the Shadout Mapes. Mapes hears part of the answer she expects and supplies the rest herself. The two women can share a prophecy without sharing its meaning.",
  "Als Jessica der Shadout Mapes begegnet, hört Mapes nur einen Teil der erwarteten Antwort und ergänzt den Rest selbst. Dieselbe Prophezeiung erlaubt beiden Frauen verschiedene Deutungen."
 ],
 [
  "Leto’nun Landsraad’daki itibarı hem koruma sağlar hem de onu hedefe dönüştürür. İmparatorun açıkça bir Büyük Hanedanı ezmesi diğerlerini birleştirebilir. Atreides ve Harkonnen arasındaki eski kan davası bu yüzden kullanışlı bir perde sunar.",
  "Leto’s standing in the Landsraad protects him and makes him a threat. An open imperial attack could unite the other houses. The old Atreides–Harkonnen feud offers convenient cover.",
  "Letos Ansehen im Landsraad schützt ihn und macht ihn zur Gefahr. Ein offener Angriff könnte die Häuser vereinen. Die alte Fehde bietet dem Imperator Deckung."
 ],
 [
  "Her bölümün başındaki Prenses Irulan alıntılarına dönün. Paul’ün yaşadığı an ile ileride o an hakkında yazılacak tarih arasındaki mesafe, romanın kahramanlık fikrini nasıl kurduğunu gösteriyor.",
  "Return to Princess Irulan’s epigraphs. The gap between Paul’s experience and the later historical record reveals how a hero is made on the page.",
  "Kehre zu Irulans Kapitelvorsprüchen zurück. Zwischen Pauls Erlebnis und der späteren Geschichtsschreibung entsteht das Bild eines Helden."
 ],
 [
  "Geleceği görebilen birinin özgür olup olmadığını düşünün. Paul her seçeneğin bedelini önceden gördükçe karar verme alanı daralıyor. Romanın gerilimi tam da bu çelişkiden doğuyor.",
  "Can someone who sees the future choose freely? As Paul sees the cost of each alternative, his room to act shrinks. That paradox drives the novel.",
  "Kann jemand frei wählen, der die Zukunft kennt? Je genauer Paul die Folgen erkennt, desto enger wird sein Spielraum."
 ],
 [
  "Leto ve Ghanima’nın konuşmalarında kimin hatırasıyla konuştuklarını takip edin. İkizlerin birbirine duyduğu güven, taşıdıkları geçmişle kendi kimlikleri arasına sınır çekmelerine yardımcı oluyor.",
  "Notice whose memories surface when Leto and Ghanima speak. Their trust in one another helps them distinguish inherited lives from their own identities.",
  "Achte darauf, wessen Erinnerungen in den Gesprächen von Leto und Ghanima auftauchen. Gegenseitiges Vertrauen hilft ihnen, die eigene Identität zu bewahren."
 ],
 [
  "İlk romandaki çölü burada anlatılan manzarayla karşılaştırın. Ekolojik bir hayalin gerçekleşmesi, o hayali kuran kültürün yaşama biçimini de değiştiriyor. Herbert bu bedeli gündelik alışkanlıklarda gösteriyor.",
  "Compare the landscape with the first novel’s desert. Fulfilling an ecological dream transforms the daily habits of the very culture that dreamed it.",
  "Vergleiche die Landschaft mit der Wüste des ersten Romans. Der ökologische Traum verändert den Alltag der Kultur, die ihn einst entwarf."
 ],
 [
  "Dağılış’tan dönen toplulukları tanırken kimin hangi bilgiye erişebildiğini izleyin. Kardeşliğin en kıymetli kaynaklarından biri, yüzyıllar boyunca biriktirdiği deneyimi yeni kuşaklara aktarabilmesidir.",
  "As groups return from the Scattering, track who has access to knowledge. Passing centuries of experience to new generations is one of the sisterhood’s greatest advantages.",
  "Wenn Gruppen aus der Zerstreuung zurückkehren, achte auf den Zugang zu Wissen. Die Schwesternschaft kann Erfahrungen aus Jahrhunderten weitergeben."
 ],
 [
  "Odrade’nin gündelik kararlarına odaklanın. Eğitim, sadakat ve kişisel bağlar arasında kurduğu denge, bir kurumun değişirken kimliğini koruyup koruyamayacağı sorusunu somutlaştırıyor.",
  "Follow Odrade’s everyday decisions. Training, loyalty and personal ties make the question of institutional survival a deeply personal one.",
  "Odrades Entscheidungen zwischen Ausbildung, Loyalität und Zuneigung zeigen, wie persönlich die Frage nach dem Fortbestand eines Ordens sein kann."
 ],
 [
  "İlk filmde hasat sahnesini ses üzerinden takip edin. Motorlar, telsiz konuşmaları ve kumun uğultusu yaklaşan tehlikeyi haber verir. İkinci filmde Paul’ün kumsolucanına ilk binişinde aynı seslerin nasıl değiştiğini dinleyin.",
  "Listen to the engines, radio calls and rumbling sand during the harvest. Compare those sounds with Paul’s first worm ride. The same danger takes on a different meaning.",
  "Höre bei der Ernte auf Motoren, Funk und Sand. Bei Pauls erstem Wurmritt bekommen ähnliche Geräusche eine andere Bedeutung."
 ],
 [
  "Valya’nın sarayla, Tula’nın öğrencilerle kurduğu ilişkiyi yan yana düşünün. Biri bugünün siyasi kararlarını etkilemeye çalışırken diğeri yarının karar vericilerini yetiştiriyor.",
  "Compare Valya at court with Tula among the students. One shapes today’s decisions while the other trains tomorrow’s decision makers.",
  "Vergleiche Valya am Hof mit Tula unter den Schülerinnen. Die eine prägt heutige Entscheidungen, die andere bildet die nächste Generation aus."
 ],
 [
  "Aynı sahneyi seçerek başlayın. Gom Jabbar sınavında Paul’ün iç sesini ne zaman duyuyoruz? Yönetmen hangi bilgiyi oyuncunun yüzüne bırakıyor? Bu küçük karşılaştırma her uyarlamanın anlatım tercihini hızla görünür kılar.",
  "Compare the Gom Jabbar test across versions. When do you hear Paul’s thoughts? What must you read in his face? One scene reveals each adaptation’s approach to narration.",
  "Vergleiche die Gom-Jabbar-Prüfung. Wann hörst du Pauls Gedanken, wann musst du sein Gesicht lesen? An einer Szene zeigen sich die Erzählweisen."
 ],
 [
  "İlk üssünüzü seçerken manzaradan önce günlük rotanızı düşünün. Kaynak topladığınız noktalardan eve dönerken ne kadar açık kum geçiyorsunuz? İyi bir yerleşim, tekrar tekrar yapacağınız yolculuğu kısaltır.",
  "Before settling, walk the route home from a resource site. How much open sand must you cross? A good base shortens the journey you will repeat most often.",
  "Gehe vor dem Bau den Rückweg von einer Rohstoffquelle ab. Wie viel offenen Sand musst du überqueren? Ein guter Standort verkürzt häufige Wege."
 ],
 [
  "Bir sonraki köyü seçerken önce ekonominizin darboğazını bulun. Fazladan baharat gelirinden önce su ve ikmal sorunlarını çözmek, sonraki genişlemenizi daha az kırılgan hâle getirebilir.",
  "Identify the bottleneck in your economy before choosing the next village. Fixing water and supply shortages can make expansion more sustainable than another spice field.",
  "Prüfe vor dem nächsten Dorf die Engpässe deiner Wirtschaft. Wasser und Nachschub zu sichern kann wertvoller sein als ein weiteres Gewürzfeld."
 ],
 [
  "Tur başında çatışma ödülünü okuyun. Bütün birliklerinizi erken bir ödüle harcarsanız sonraki turda daha değerli bir fırsatı kaçırabilirsiniz. Rakiplerin garnizonlarını saymak bu kararı kolaylaştırır.",
  "Read the conflict reward before committing troops. Spending everything now could cost you a more valuable prize next round. Count rival garrisons before deciding.",
  "Prüfe die Konfliktbelohnung und zähle die gegnerischen Garnisonen. Wer sofort alle Truppen einsetzt, verpasst womöglich nächste Runde eine bessere Gelegenheit."
 ]
];
import {profiles,articleSlugs,indexSlug,indexName,metadataFor,sources,storyTypes} from "./dune-registry";
import DuneIndex from "./DuneIndex";
export const slugs=[...articleSlugs,indexSlug,...profiles("tr").map(p=>p.slug)];
function reference(locale:Locale,slug:string){
 if(slug===indexSlug)return {title:indexName(locale),body:{tr:"Dune evreninin karakterleri, hikâyeleri, gezegenleri ve eserleri için aranabilir indeks.",en:"Search Dune characters, stories, planets and works.",de:"Durchsuche Figuren, Geschichten, Planeten und Werke aus Dune."}[locale],i:3};
 return profiles(locale).find(p=>p.slug===slug);
}
function Tags({locale,ids}:{locale:Locale;ids:number[]}){
 return <div className="dd-reader-tags">{ids.map(i=><span key={i} style={{border:"1px solid "+["#e5b966","#83b9fc","#cd9cf9","#8bd3b1","#c7cbd2","#f29965"][i]}}>{sources(locale)[i]}</span>)}</div>
}
const groups=["overview","news","lore","books","screen","games"];
export const base=(locale:Locale)=>universePaths[locale]+"/hub/bilimkurgu/dune";
const cover=(i:number)=>"/images/dune/"+i+".webp";
const date=(locale:Locale)=>new Date("2026-12-14T12:00:00Z").toLocaleDateString(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
function catalog(locale:Locale){
 const sections=duneSections(locale);
 const lang={tr:0,en:1,de:2}[locale];
 return sections.flatMap((section,group)=>(group===0?[section]:section.blocks??[]).map((block,pos)=>({section,group,block,pos}))).map(({section,group,block,pos},i)=>({
   ...block,group,label:section.label,slug:slugs[i],i,pos,more:extra[i][lang],
   details:group===0?section.blocks:undefined
 }));
}
type Story=ReturnType<typeof catalog>[number];
function Cards({items,locale}:{items:Story[];locale:Locale}){
 return <div className="dd-guide-grid">{items.map(a=><Link key={a.slug} className="dd-guide-card group" href={base(locale)+"/"+a.slug}>
 <div className="dd-guide-image"><Image src={cover(a.i)} fill sizes={GUIDE_CARD_SIZES} alt="" className="object-cover group-hover:scale-105 transition-transform duration-500"/><span className="dd-overlay-tag">Dune · {a.label}</span></div>
 <div className="dd-guide-info"><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><span className="dd-kicker">{date(locale)}</span>{isSpoiler(base(locale)+"/"+a.slug)&&<SpoilerAlert locale={locale}/>}</div><h3>{a.title}</h3>{!isSpoiler(base(locale)+"/"+a.slug)&&<p>{a.body.length>145?a.body.slice(0,142).replace(/\s+\S*$/,"")+"…":a.body}</p>}
 <span className="dd-text-link">{designText[locale].read}<ArrowUpRight size={15}/></span></div></Link>)}</div>
}
export function DuneHub({locale}:{locale:Locale}){
 const all=catalog(locale),sections=duneSections(locale);
 return <>
 <section className={s.cinematicHero} aria-labelledby="game-hub-title"><h1 id="game-hub-title">{{tr:"Dune Evreni",en:"The Dune Universe",de:"Das Dune-Universum"}[locale]}</h1><p>{{tr:"Baharat, güç ve insanlığın geleceği üzerine kurulu epik bir evren.",en:"An epic universe of spice, power and humanity’s future.",de:"Ein episches Universum voller Gewürz, Macht und der Zukunft der Menschheit."}[locale]}</p></section>
 <DuneTabs locale={locale} labels={sections.map(s=>s.label)} keysList={groups} rows={all.map(a=>({title:a.title,body:a.body,group:a.group,href:base(locale)+"/"+a.slug,image:cover(a.i),id:a.i}))}/>
 </>
}
export function storyInfo(locale:Locale,slug:string){
 const a=reference(locale,slug)??catalog(locale).find(s=>s.slug===slug);
 if(!a)notFound();
 return pageMetadata({title:a.title+" | Dune",description:a.body.slice(0,158),locale,path:base(locale)+"/"+slug,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,base(l)+"/"+slug])),image:cover(a.i)});
}
export function DuneReader({locale,slug}:{locale:Locale;slug:string}){
 const all=catalog(locale);
 const p=profiles(locale).find(x=>x.slug===slug);
 if(p||slug===indexSlug){
 const hub=base(locale),t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const directory=t("Karakterler","Characters","Figuren");
 const members=profiles(locale);
 return <main className="dd-shell dd-editorial-reader">
 <header className="dd-reader-head"><Link className="dd-text-link" href={hub+(p?"#characters":"#overview")}>← Dune · {p?directory:t("Evreni Keşfet","Explore Dune","Dune entdecken")}</Link>
 <h1>{p?.title??indexName(locale)}</h1>{p&&<><Tags locale={locale} ids={[0]}/><div className="dd-reader-cover"><Image fill priority src={cover(p.i)} alt="" sizes={READER_COVER_SIZES} className="object-cover"/></div></>}</header>
 {p?<div className="dd-reader-body" style={{maxWidth:880,marginInline:"auto"}}><article className="markdown-body">
 <div className="dd-reader-tags"><span>{p.house}</span><span>{p.place}</span></div>
 <p>{p.body}</p><h2>{t("Okurken düşün","Reading prompt","Beim Lesen")}</h2><p>{p.question}</p>
 <h2>{t("Bağlantılı karakterler","Related characters","Verbundene Figuren")}</h2>
 <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>{p.links.map(id=><Link className="dd-text-link" key={id} href={hub+"/"+id}>{members.find(m=>m.slug===id)?.title} ↗</Link>)}</div>
 {!p.books.includes(p.i)&&<><h2>{t("İlgili yazı","Related article","Passender Beitrag")}</h2><Link href={hub+"/"+all[p.i].slug}>{all[p.i].title} ↗</Link></>}
 <h2>{t("Seçili eserler","Selected works","Ausgewählte Werke")}</h2>
 {p.books.map(i=><p key={i}><Link href={hub+"/"+all[i].slug}>{all[i].title} ↗</Link></p>)}
 <Link className="dd-text-link" href={hub+"/"+indexSlug}>{indexName(locale)} ↗</Link></article></div>:<DuneIndex locale={locale} hub={hub} articles={all.map(({title,slug})=>({title,slug}))}/>}
 </main>
 }
 const a=all.find(s=>s.slug===slug);
 if(!a)notFound();
 const meta=metadataFor(slug),review=meta.sources.includes(5);
 const labels=universeLabels[locale],root=universePaths[locale],hub=base(locale),back=hub+"#"+(review?"reviews":meta.story?"lore":groups[a.group]);
 const depth=duneDepth(slug,locale);
 const related=all.filter(b=>b!==a).sort((x,y)=>Number(y.group===a.group)-Number(x.group===a.group)).slice(0,3);
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <div className="dd-shell dd-editorial-reader">
 <div className="dd-reader-head">
 <Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[1],path:root+"/hub/bilimkurgu"},{name:"Dune",path:hub,href:back},{name:a.title,path:hub+"/"+slug}]}/>
 <div className="dd-kicker mt-5"><time dateTime="2026-12-14">{date(locale)}</time> · Dungeon Diaries</div>
 <div className="dd-reader-tags"><span>Dune</span><span>{review?t("İnceleme","Review","Analyse"):meta.story?"Lore · "+storyTypes(locale)[meta.story]:a.label}</span>{isSpoiler(hub+"/"+slug)&&<SpoilerAlert locale={locale}/>}</div>
 <h1>{a.title}</h1>
 <Tags ids={meta.sources} locale={locale}/>
 <div className="dd-reader-cover"><Image priority fill src={cover(a.i)} sizes={READER_COVER_SIZES} alt="" className="object-cover"/></div>
 </div>
 <div className="dd-reader-layout"><GuideReaderNav key={slug} label={designText[locale].contents} articleId={"dune-"+slug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <h2 id="intro">{[t("Caladan’dan Arrakis’e","From Caladan to Arrakis","Von Caladan nach Arrakis"),t("Duyuru","Announcement","Ankündigung"),t("Arka plan","Background","Hintergrund"),t("Okuma sırasında "+(a.pos+1)+". kitap","Book "+(a.pos+1)+" in reading order","Band "+(a.pos+1)+" der Reihe"),t("İzleme sırası","Viewing order","Reihenfolge"),t("Oynanış","Gameplay","Spielprinzip")][a.group]}</h2>
 <p>{a.body}</p>
 <h2 id="focus">{[t("Leto’nun stratejisi","Leto’s strategy","Letos Strategie"),t("Hazırlık","Getting ready","Vorbereitung"),t("Bir ayrıntı","A closer look","Ein genauerer Blick"),t("Okurken aklında olsun","Reading notes","Lesenotizen"),t("İzlerken dikkat edin","What to watch for","Worauf es ankommt"),t("İlk adım","Getting started","Erste Schritte")][a.group]}</h2>
 <p>{a.more}</p>
 {a.details?.map((block,i)=><section key={block.title}><h2 id={"part-"+i}>{block.title}</h2><p>{block.body}</p></section>)}
 {depth&&<>{depth.sections.map((section,i)=><section key={i}><h2 id={"depth-"+i}>{section.title}</h2><p>{section.body}</p></section>)}<h2 id="sources">{t("Kaynaklar ve ileri okuma","Sources and further reading","Quellen und weiterführende Literatur")}</h2><ul>{depth.sources.map(s=><li key={s.title}>{s.url?<a href={s.url}>{s.title} ↗</a>:s.title}</li>)}</ul></>}
 {a.href&&<p><a href={a.href}>{a.link} ↗</a></p>}
 {a.group===3&&<p>{all.filter(b=>b.group===3&&Math.abs(b.pos-a.pos)===1).map(b=><Link key={b.slug} href={hub+"/"+b.slug} className="block">{b.pos<a.pos?"← ":"→ "}{b.title}</Link>)}</p>}
 </article><Link className="dd-text-link" href={back}>← Dune · {review?t("İncelemeler","Reviews","Analysen"):meta.story?"Lore":a.label}</Link> <Link href={hub+"/"+indexSlug} className="dd-text-link">{indexName(locale)} ↗</Link></div></div>
 <section className="dd-section"><div className="dd-section-head"><h2>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</h2></div><Cards locale={locale} items={related}/></section></div>
}