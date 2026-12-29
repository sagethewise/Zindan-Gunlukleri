import {readerQuestions} from "@/lib/reader-questions";
import {characterCardsFor,characterDisplayTitle,sheetProfilesForLocale,sheetProfile,shortCharacterSummary,hasSheetDetails,sheetLanguages} from "@/lib/character-sheet";
import CharacterSheetReader from "./CharacterSheetReader";
import {portraitFor,protectedPortraitFor} from "@/lib/universe-media";
import Spoiler from "./Spoiler";
import WorkSheet from "./WorkSheet";
import {workFacts,workSummary} from "@/lib/work-facts";
import LorePager from "./LorePager";
import DuneScreen,{duneScreenRoles} from "./DuneScreen";
import DuneCharacterFacts from "./DuneCharacterFacts";
import {characterSeo,spoilerSafeDescription,featuredSeo} from "@/lib/universe-seo";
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
import {GUIDE_CARD_SIZES} from "@/lib/image-sizes";
import GuideReaderNav from "./GuideReaderNav";
import Breadcrumbs from "./Breadcrumbs";
import {duneSections} from "./dune-content";
import DuneTabs from "./DuneTabs";
import DuneReviewArticle,{reviewNewsInfo} from "./DuneReviewArticle";
import {reviewSlug,reviewCopy,reviewDates,reviewArt,legacyDuneNewsDate} from "@/lib/dune-review-news";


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
import {profiles,articleSlugs,metadataFor,sources,storyTypes} from "./dune-registry";
import {biography} from "./dune-bios";
export const duneSlugs=(locale:Locale)=>[...new Set([...articleSlugs,reviewSlug,...profiles(locale).map(p=>p.slug),...sheetProfilesForLocale("dune",locale).map(p=>p.slug)])];
export const slugs=duneSlugs("tr");
function reference(locale:Locale,slug:string){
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
 const all=catalog(locale),sections=duneSections(locale),review=reviewCopy[locale];
 return <>
 <section className={s.cinematicHero} aria-labelledby="game-hub-title"><h1 id="game-hub-title">{{tr:"Dune Evreni",en:"The Dune Universe",de:"Das Dune-Universum"}[locale]}</h1><p>{{tr:"Baharat, güç ve insanlığın geleceği üzerine kurulu epik bir evren.",en:"An epic universe of spice, power and humanity’s future.",de:"Ein episches Universum voller Gewürz, Macht und der Zukunft der Menschheit."}[locale]}</p></section>
 <DuneTabs locale={locale} labels={sections.map(s=>s.label)} keysList={groups} rows={[...all.map(a=>({title:a.title,body:a.body,group:a.group,href:base(locale)+"/"+a.slug,image:cover(a.i),id:a.i,...(a.group===1?{publishedAt:legacyDuneNewsDate}:{})})),{title:review.title,body:review.summary,group:1,href:base(locale)+"/"+reviewSlug,image:reviewArt.cover,id:all.length,...reviewDates}]} characterCards={characterCardsFor("dune",locale,base(locale),profiles(locale))}/>
 </>
}
export function storyInfo(locale:Locale,slug:string){
 if(slug===reviewSlug)return reviewNewsInfo(locale);
 const sheet=sheetProfile("dune",slug);
 if(sheet&&sheetLanguages("dune",slug).includes(locale))return pageMetadata({...characterSeo({world:"dune",slug,name:characterDisplayTitle("dune",slug,locale)??sheet.title,worldName:"Dune",summary:shortCharacterSummary("dune",slug,locale),locale,actor:duneScreenRoles(slug)[0]?.actor}),locale,path:base(locale)+"/"+slug,languages:Object.fromEntries(sheetLanguages("dune",slug).map(l=>[l,base(l)+"/"+slug])),image:portraitFor("dune",slug)});
 const a=reference(locale,slug)??catalog(locale).find(s=>s.slug===slug);
 if(!a)notFound();
 const own=featuredSeo("dune",slug,locale);
 return pageMetadata({title:own?.title??a.title+" | Dune",description:own?.description??(isSpoiler(base(locale)+"/"+slug)?workSummary("dune",slug,locale)??spoilerSafeDescription(a.title,"Dune",locale):a.body.slice(0,158)),locale,path:base(locale)+"/"+slug,languages:Object.fromEntries((["tr","en","de"] as const).map(l=>[l,base(l)+"/"+slug])),image:portraitFor("dune",slug)??cover(a.i)});
}
export function DuneReader({locale,slug}:{locale:Locale;slug:string}){
 if(slug===reviewSlug)return <DuneReviewArticle locale={locale}/>;
 const all=catalog(locale);
 const p=profiles(locale).find(x=>x.slug===slug);
 if(hasSheetDetails("dune",slug,locale)){const members=profiles(locale),bio=p?biography(slug,locale):undefined;return <CharacterSheetReader world="dune" slug={slug} hub={base(locale)} locale={locale} related={[...(p?.links??[]).flatMap(id=>members.filter(m=>m.slug===id).map(m=>({href:base(locale)+"/"+m.slug,title:m.title}))),...(p?.books??[]).flatMap(i=>all[i]?[{href:base(locale)+"/"+all[i].slug,title:all[i].title}]:[])]} legacy={p?[p.body,bio?.story??"",bio?.spoiler??""]:[]}><DuneCharacterFacts slug={slug} name={characterDisplayTitle("dune",slug,locale)??slug} locale={locale} hub={base(locale)}/></CharacterSheetReader>;}
 if(p){
 const hub=base(locale),t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const members=profiles(locale),bio=biography(slug,locale);
 const scene:Record<string,number>={"paul-atreides":4,jessica:5,"leto-atreides":0,"duncan-idaho":7,"gurney-halleck":0,"thufir-hawat":6,chani:4,stilgar:4,"liet-kynes":3,mapes:0,"vladimir-harkonnen":6,"feyd-rautha":13,"shaddam-iv":6,irulan:8,"leto-ii":9};
 return <div className={"dd-shell dd-editorial-reader "+s.reader}>
 <Link className="dd-text-link" href={hub+"#characters"}>← Dune · {t("Karakterler","Characters","Figuren")}</Link>
 <div className={s.profile}><aside className={s.identity}>
 <div className={s.idTop}><div className={s.idPhoto}><Image fill priority src={portraitFor("dune",slug)??(["stilgar","chani","mapes","liet-kynes"].includes(slug)?"/images/dune/atlas-0.webp":cover(scene[slug]??p.i))} alt="" sizes="(max-width:960px) 140px, 170px" className="object-cover"/></div>
 <div className={s.idFacts}><h1>{p.title}</h1>
 <Spoiler locale={locale}><small>{t("Hanedan veya topluluk","House or community","Haus oder Gemeinschaft")}</small><p>{p.house}</p>
 <small>{t("Bağlantılı yer veya kurum","Place or affiliation","Ort oder Zugehörigkeit")}</small><p>{p.place}</p></Spoiler>
 </div></div>
 <div className={s.idBadges}><SpoilerAlert locale={locale}/><Tags locale={locale} ids={metadataFor(slug).sources.length?metadataFor(slug).sources:[0]}/>{metadataFor(slug).story&&<div className="dd-reader-tags"><span>{storyTypes(locale)[metadataFor(slug).story!]}</span></div>}</div>
 <div className={s.idLinks}><Spoiler locale={locale} label={t("Bağlantılı karakterler · Spoiler içerir","Related characters · Spoilers","Verbundene Figuren · Spoiler")}>
 {p.links.map(id=><Link key={id} href={hub+"/"+id}>{members.find(m=>m.slug===id)?.title} ↗</Link>)}</Spoiler></div></aside>
 <div className={"dd-reader-body "+s.bio}><article className="markdown-body">
 {protectedPortraitFor("dune",slug)&&<Spoiler locale={locale} label={t("Spoiler içeren portreyi göster","Reveal spoiler portrait","Spoilerporträt anzeigen")}><div className={s.protectedPortrait}><Image src={protectedPortraitFor("dune",slug)!} fill sizes="280px" alt="" className="object-contain"/></div></Spoiler>}
 <Spoiler locale={locale}><p>{p.body}</p><h2>{bio.heading}</h2><p>{bio.story}</p></Spoiler>
 <Spoiler locale={locale} label={t("Hikâyenin devamı · Spoiler içerir","Later events · Spoilers","Spätere Ereignisse · Spoiler")}><p>{bio.spoiler}</p></Spoiler>
 <h2>{t("Seçili eserler","Selected works","Ausgewählte Werke")}</h2>
 <div className={s.bookLinks}>{p.books.map(i=><Link key={i} href={hub+"/"+all[i].slug}>{all[i].title} ↗</Link>)}</div>
 {!p.books.includes(p.i)&&<p><Link href={hub+"/"+all[p.i].slug}>{all[p.i].title} ↗</Link></p>}
 </article></div></div></div>
 }
 const a=all.find(s=>s.slug===slug);
 if(!a)notFound();
 const meta=metadataFor(slug),review=meta.sources.includes(5);
 const labels=universeLabels[locale],root=universePaths[locale],hub=base(locale),back=hub+"#"+(review?"reviews":meta.story?"lore":groups[a.group]);
 const depth=duneDepth(slug,locale);
 const related=all.filter(b=>b!==a).sort((x,y)=>Number(y.group===a.group)-Number(x.group===a.group)).slice(0,3);
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <div className={"dd-shell dd-editorial-reader "+s.reader}>
 <div className="dd-reader-head">
 <Breadcrumbs locale={locale} items={[{name:messages[locale].home,path:localizedPath(locale)},{name:labels[0],path:root},{name:labels[1],path:root+"/hub/bilimkurgu"},{name:"Dune",path:hub,href:back},{name:a.title,path:hub+"/"+slug}]}/>
 <div className="dd-kicker mt-5"><time dateTime="2026-12-14">{date(locale)}</time> · Dungeon Diaries</div>
 <div className="dd-reader-tags"><span>Dune</span><span>{review?t("İnceleme","Review","Analyse"):meta.story?"Lore · "+storyTypes(locale)[meta.story]:a.label}</span>{isSpoiler(hub+"/"+slug)&&<SpoilerAlert locale={locale}/>}</div>
 <h1>{a.title}</h1>
 <Tags ids={meta.sources} locale={locale}/>
 <div className="dd-reader-cover"><Image priority fill src={cover(a.i)} sizes="(min-width:1760px) 1682px, 96vw" alt="" className="object-cover"/></div>
 </div>
 <div className="dd-reader-layout"><GuideReaderNav key={slug} label={designText[locale].contents} articleId={"dune-"+slug} locale={locale}/>
 <div className="dd-reader-body"><article className="markdown-body" id="dd-article">
 <WorkSheet data={workFacts("dune",slug,locale)} locale={locale}/>
 <DuneScreen slug={slug} locale={locale}/>
 {readerQuestions("dune",slug,locale).map((item,i)=><section key={item.question}><h2 id={"question-"+(i+1)}>{item.question}</h2><p>{item.answer}</p></section>)}
 <Spoiler locale={locale} enabled={isSpoiler(hub+"/"+slug)}>
 <h2 id="intro">{[t("Caladan’dan Arrakis’e","From Caladan to Arrakis","Von Caladan nach Arrakis"),t("Duyuru","Announcement","Ankündigung"),t("Arka plan","Background","Hintergrund"),t("Okuma sırasında "+(a.pos+1)+". kitap","Book "+(a.pos+1)+" in reading order","Band "+(a.pos+1)+" der Reihe"),t("İzleme sırası","Viewing order","Reihenfolge"),t("Oynanış","Gameplay","Spielprinzip")][a.group]}</h2>
 <p>{a.body}</p>
 <h2 id="focus">{[t("Leto’nun stratejisi","Leto’s strategy","Letos Strategie"),t("Hazırlık","Getting ready","Vorbereitung"),t("Bir ayrıntı","A closer look","Ein genauerer Blick"),t("Okurken aklında olsun","Reading notes","Lesenotizen"),t("İzlerken dikkat edin","What to watch for","Worauf es ankommt"),t("İlk adım","Getting started","Erste Schritte")][a.group]}</h2>
 <p>{a.more}</p>
 {a.details?.map((block,i)=><section key={block.title}><h2 id={"part-"+i}>{block.title}</h2><p>{block.body}</p></section>)}
 {depth&&<>{depth.sections.map((section,i)=><section key={i}><h2 id={"depth-"+i}>{section.title}</h2><p>{section.body}</p></section>)}</>}
 </Spoiler>
 {depth&&<><h2 id="sources">{t("Kaynaklar ve ileri okuma","Sources and further reading","Quellen und weiterführende Literatur")}</h2><ul>{depth.sources.map(s=><li key={s.title}>{s.url?<a href={s.url}>{s.title} ↗</a>:s.title}</li>)}</ul></>}
 {a.href&&<p><a href={a.href}>{a.link} ↗</a></p>}
 {a.group===3&&<p>{all.filter(b=>b.group===3&&Math.abs(b.pos-a.pos)===1).map(b=><Link key={b.slug} href={hub+"/"+b.slug} className="block">{b.pos<a.pos?"← ":"→ "}{b.title}</Link>)}</p>}
 </article>{a.group===2&&!review?<LorePager locale={locale} items={all.filter(b=>b.group===2&&!metadataFor(b.slug).sources.includes(5)).map(b=>({slug:b.slug,title:b.title,href:hub+"/"+b.slug,body:b.body}))} slug={slug} back={hub+"#lore"}/>:<Link className="dd-text-link" href={back}>← Dune · {review?t("İncelemeler","Reviews","Analysen"):meta.story?"Lore":a.label}</Link>}</div></div>
 {!(a.group===2&&!review)&&<section className="dd-section"><div className="dd-section-head"><h2>{t("İlgili içerikler","Related reading","Weiterführende Beiträge")}</h2></div><Cards locale={locale} items={related}/></section>}</div>
}