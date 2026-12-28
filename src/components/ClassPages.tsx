import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import type {Locale} from "@/lib/i18n";
import {findHub} from "@/lib/game-hubs";
import {pageMetadata} from "@/lib/seo";
import {foreverHubId} from "@/lib/instance-pages";
import {wowName} from "@/lib/wow-names-de";
import {classGuidePath,classGuides,classLanguages,classPath,classRoutes,classSeo,isClassTopic} from "@/lib/class-pages";
import {classData,classSides,druidForms,races,racialsDe,type ClassChange,type ClassTalent} from "@/lib/class-data";
import {spellAlias,spellName,treeName} from "@/lib/forever/class-names-de";
import type {LocalText} from "@/lib/forever/guides/classes/types";
import ClassGuidePage from "./ClassGuidePage";
import ClassShell,{everpath} from "./ClassShell";

export type ClassPageProps={params:Promise<{id:string;cls?:string;spec?:string}>};
type Args={locale:Locale;cls:string};
const text=(locale:Locale)=>(tr:string,en:string,de:string)=>({tr,en,de})[locale];
const pick=(locale:Locale)=>(v:LocalText)=>v[locale==="tr"?0:locale==="en"?1:2];

export const classIndexParams=()=>[{id:foreverHubId}];
export const classParams=()=>Object.keys(classGuides).map(cls=>({id:foreverHubId,cls}));
export const classGuideParams=()=>classRoutes.filter(r=>r[1]).map(([cls,spec])=>({id:foreverHubId,cls,spec}));
export async function classMetadata(locale:Locale,{params}:ClassPageProps):Promise<Metadata>{
 const {id,cls,spec}=await params,seo=classSeo(locale,cls,spec),hub=findHub(foreverHubId);
 if(id!==foreverHubId||!seo||!hub)notFound();
 const languages=classLanguages([cls,spec].filter((x):x is string=>Boolean(x)));
 return {...pageMetadata({title:seo.title,description:seo.description,locale,path:languages[locale],languages,image:hub.image}),title:{absolute:seo.title}};
}
/** Picks the class page for an address: the index, a class, one of its record pages or a specialization guide. */
export async function ClassPage({locale,params}:ClassPageProps&{locale:Locale}){
 const {id,cls,spec}=await params;
 if(id!==foreverHubId||!classSeo(locale,cls,spec))notFound();
 if(!cls)return <ClassIndex locale={locale}/>;
 if(!spec)return <ClassOverview locale={locale} cls={cls}/>;
 if(!isClassTopic(spec))return <ClassGuidePage locale={locale} cls={cls} slug={spec}/>;
 const Topic={talents:ClassTalents,abilities:ClassAbilities,changes:ClassChanges}[spec];
 return <Topic locale={locale} cls={cls}/>;
}

/** A spell or talent name; German pages add the English name behind it. */
function Name({name,locale,id}:{name:string;locale:Locale;id?:number}){
 const shown=spellName(name,locale),alias=spellAlias(name,locale);
 return <>{id?<a href={everpath+"/spells/"+id}>{shown}</a>:<strong>{shown}</strong>}{alias&&<span lang="en">{alias}</span>}</>;
}
const newLabel=(locale:Locale)=>text(locale)("Forever’a yeni","New in Forever","Neu in Forever");

function ClassIndex({locale}:{locale:Locale}){
 const t=text(locale),local=pick(locale),seo=classSeo(locale)!;
 return <ClassShell locale={locale} title={seo.name} summary={t("Oynadığın sınıfı ve rolü seç. Her rolün rotation’ı, stat önceliği ve talent sırası kendi sayfasında.","Choose your class and role. Every role has its rotation, stat priority and talent order on its own page.","Wählt eure Klasse und Rolle. Rotation, Attributpriorität und Talentreihenfolge stehen für jede Rolle auf einer eigenen Seite.")}>
 <ul className="wing-list cg-index">{Object.entries(classGuides).map(([cls,c])=><li key={cls} style={{borderColor:c.color}}><h2><Link href={classPath(locale,cls)}>{wowName(c.name,locale)}</Link></h2><p>{local(classSides[cls].pros[0])}.</p><nav aria-label={wowName(c.name,locale)}>{c.specs.map(s=><Link key={s.slug} href={classGuidePath(locale,cls,s.slug)}>{treeName(s.name,locale)}</Link>)}</nav></li>)}</ul>
 </ClassShell>;
}

function ClassOverview({locale,cls}:Args){
 const t=text(locale),local=pick(locale),data=classData[cls],sides=classSides[cls],level=t("Seviye","Level","Stufe");
 const factions=[["A",wowName("Alliance",locale)],["H","Horde"]] as const,both=t("İki taraf","Both factions","Beide Fraktionen");
 const levels=[...new Set(data.quests.map(q=>q[2]))];
 const forms=cls==="druid"?druidForms.map(n=>data.abilities.find(a=>a.name===n)!):[];
 return <ClassShell locale={locale} cls={cls} title={classSeo(locale,cls)!.name} jumps={[["strengths",t("Güçlü ve zayıf yönler","Strengths and weaknesses","Stärken und Schwächen")],["races",t("Irklar","Races","Völker")],["trainers",t("Eğitmenler","Trainers","Lehrer")],["quests",t("Sınıf görevleri","Class quests","Klassenquests")]]}>
 <section id="strengths" className="fg-block"><h2>{t("Güçlü ve zayıf yönler","Strengths and weaknesses","Stärken und Schwächen")}</h2><dl className="fg-roles"><div><dt>{t("Güçlü yönler","Strengths","Stärken")}</dt>{sides.pros.map(x=><dd key={x[1]}>{local(x)}</dd>)}</div><div data-role="melee"><dt>{t("Zayıf yönler","Weaknesses","Schwächen")}</dt>{sides.cons.map(x=><dd key={x[1]}>{local(x)}</dd>)}</div></dl></section>
 {forms.length>0&&<section id="forms" className="fg-block"><h2>{t("Form açılma seviyeleri","Form unlock levels","Ab wann es welche Gestalt gibt")}</h2><ul className="cg-rows">{forms.map(f=><li key={f.name}><p className="fg-name"><Name name={f.name} locale={locale} id={f.ranks[0][1]}/></p><span>{level} {f.ranks[0][0]} · {f.learned==="quest"?t("Görev","Quest","Quest"):t("Eğitmen","Trainer","Lehrer")}</span></li>)}</ul></section>}
 <section id="races" className="fg-block"><h2>{t("Hangi ırkla oynanır","Races that can play it","Welche Völker es spielen können")}</h2><div className="cg-split">{factions.map(([side,label])=><div key={side}><h3>{label}</h3><ul className="cg-rows">{races.filter(r=>r.side===side&&r.classes.includes(cls)).map(r=><li key={r.id}><div><p className="fg-name"><strong>{local(r.name)}</strong></p>{r.racials&&<p>{r.racials.map(([n,kind])=>(locale==="de"?racialsDe[n]??n:n)+(kind==="passive"?" ("+t("pasif","passive","passiv")+")":"")).join(", ")}</p>}</div><span>{wowName(r.zone,locale)}</span></li>)}</ul></div>)}</div><p className="fg-note">{t("Sağda başlangıç bölgesi yazar. Irk yetenekleri kaydı olan ırklarda gösterilir.","The starting zone is on the right. Racial abilities are shown for the races we have records of.","Rechts steht das Startgebiet. Volksfähigkeiten stehen bei den Völkern, zu denen Daten vorliegen.")}</p></section>
 <section id="trainers" className="fg-block"><h2>{t("Eğitmenler nerede","Where to find trainers","Wo die Lehrer stehen")}</h2><ul className="cg-rows cg-rows--two">{data.trainers.map((n,i)=><li key={i}><div><p className="fg-name"><a href={everpath+"/atlas?"+new URLSearchParams({mode:"npcs",zone:n.zone,q:n.name})}>{n.name}</a></p><p>{wowName(n.zone,locale)}{n.x!==undefined&&" · "+n.x.toFixed(1)+", "+n.y!.toFixed(1)}</p></div><span>{n.side==="A"?wowName("Alliance",locale):n.side==="H"?"Horde":""}</span></li>)}</ul><p className="fg-note">{t("Oyunda kaydedilmiş eğitmenler. Başkentlerde başka eğitmenler de olabilir.","Trainers recorded in game. The capital cities may have more.","Im Spiel erfasste Lehrer. In den Hauptstädten kann es weitere geben.")}</p></section>
 <section id="quests" className="fg-block"><h2>{t("Sınıf görevleri","Class quests","Klassenquests")}</h2><p>{t("Seviyeye göre bütün görevler. Aynı adı taşıyan ayrı görevler tek başlık altında. Bağlantıya dokununca görevin yeri, adımları ve zinciri Everpath’te açılır.","Every quest by level. Separate quests with one name share a heading. Each link opens the place, objectives and chain in Everpath.","Alle Quests nach Stufe. Eigene Quests mit gleichem Namen stehen unter einer Überschrift. Jeder Link öffnet Ort, Ziele und Questreihe in Everpath.")}</p>
  <div className="cg-quests">{levels.map(l=><div key={l}><h3>{l?level+" "+l:t("Seviye kaydı yok","No level recorded","Ohne Stufenangabe")}</h3><ul>{[...new Set(data.quests.filter(q=>q[2]===l).map(q=>q[1]))].map(name=>{const same=data.quests.filter(q=>q[2]===l&&q[1]===name),where=(q:typeof same[number])=>[q[3]==="A"?wowName("Alliance",locale):q[3]==="H"?"Horde":both,q[4]&&wowName(q[4],locale)].filter(Boolean).join(" · ");return <li key={name}>{same.length===1?<><a href={everpath+"/quests/"+same[0][0]}>{name}</a><span>{where(same[0])}</span></>:<><strong>{name}</strong><span>{same.map(q=><span key={q[0]}><a href={everpath+"/quests/"+q[0]}>{where(q)}</a></span>)}</span></>}</li>})}</ul></div>)}</div>
  <p className="fg-note">{t("Sınıf koşulu kayıtlardan gelir; bazı görevler oyunda değişmiş olabilir.","The class requirement comes from records; some quests may have changed in game.","Die Klassenbedingung stammt aus Datensätzen; einzelne Quests können im Spiel abweichen.")}</p></section>
 </ClassShell>;
}

function ClassTalents({locale,cls}:Args){
 const t=text(locale),data=classData[cls],trees=Object.entries(data.trees);
 const effect=(n:ClassTalent)=>n.text.length===1?<p lang="en">{n.text[0]}</p>:n.text.map((x,i)=><p key={i} lang="en">{i+1}/{n.ranks}: {x}</p>);
 return <ClassShell locale={locale} cls={cls} slug="talents" title={classSeo(locale,cls,"talents")!.name} summary={t("Üç ağacın tamamı. 2/4/6 gibi yazılan değerler sırayla 1., 2. ve 3. rank’tir. Etki metinleri oyundaki İngilizce halidir.","All three trees. Values written like 2/4/6 are ranks 1, 2 and 3 in order.","Alle drei Bäume. Werte wie 2/4/6 stehen der Reihe nach für Rang 1, 2 und 3. Die Beschreibungen sind der englische Originaltext aus dem Spiel.")} jumps={trees.map(([name])=>[name.toLowerCase().replaceAll(" ","-"),treeName(name,locale)])}>
 {trees.map(([name,nodes])=><section key={name} id={name.toLowerCase().replaceAll(" ","-")} className="fg-block"><h2>{treeName(name,locale)}</h2>{[...new Set(nodes.map(n=>n.tier))].map(tier=><div key={tier} className="cg-tier"><h3>{t(`${tier}. sıra`,`Row ${tier}`,`Reihe ${tier}`)} <span>{t(`${5+tier*5}. seviyeden itibaren`,`from level ${5+tier*5}`,`ab Stufe ${5+tier*5}`)}</span></h3><ul className="cg-entries">{nodes.filter(n=>n.tier===tier).map(n=><li key={n.name}><p className="fg-name"><Name name={n.name} locale={locale} id={n.id}/><span>{n.ranks} {n.ranks===1?t("puan","point","Punkt"):t("puan","points","Punkte")}</span>{n.new&&<em>{newLabel(locale)}</em>}</p>{effect(n)}{n.requires&&<p className="fg-note">{t("Önce: ","Requires: ","Voraussetzung: ")}{n.requires.map(([r,rank])=>spellName(r,locale)+" "+rank+"/"+(nodes.find(x=>x.name===r)?.ranks??rank)).join(", ")}</p>}</li>)}</ul></div>)}</section>)}
 </ClassShell>;
}

function ClassAbilities({locale,cls}:Args){
 const t=text(locale),data=classData[cls],lines=[...new Set(data.abilities.map(a=>a.tree))],level=t("Seviye","Level","Stufe"),anchor=(x:string)=>x.toLowerCase().replaceAll(" ","-");
 const seconds=(ms:number)=>{const s=ms/1000;return s>=60&&s%60===0?s/60+" "+t("dk","min","Min."):s+" "+t("sn","sec","Sek.")};
 const facts=(a:typeof data.abilities[number])=>[a.cost&&(locale==="de"?a.cost.replace("Rage","Wut").replace("Energy","Energie"):a.cost),a.cast&&t("kullanım ","cast ","Zauberzeit ")+seconds(a.cast),a.cooldown&&t("bekleme ","cooldown ","Abklingzeit ")+seconds(a.cooldown)].filter(Boolean).join(" · ");
 const extra=(title:string,note:string,rows:[string,string,number][])=>rows.length>0&&<section className="fg-block"><h2>{title}</h2><p>{note}</p><p>{rows.map(([name,,id],i)=><span key={id}>{i>0&&", "}<a href={everpath+"/spells/"+id}>{name}</a></span>)}</p></section>;
 return <ClassShell locale={locale} cls={cls} slug="abilities" title={classSeo(locale,cls,"abilities")!.name} summary={t("Her yeteneğin bütün rank’leri ve öğrenildikleri seviye. Etki, bedel ve süreler en yüksek rank’e ait; metinler oyundaki İngilizce halidir.","Every rank and the level you learn it at. Effect, cost and times are those of the highest rank.","Alle Ränge und die Stufe, ab der ihr sie lernt. Wirkung, Kosten und Zeiten gelten für den höchsten Rang; die Beschreibungen sind der englische Originaltext aus dem Spiel.")} jumps={lines.map(l=>[anchor(l),treeName(l,locale)])}>
 {lines.map(line=><section key={line} id={anchor(line)} className="fg-block"><h2>{treeName(line,locale)}</h2><ul className="cg-entries">{data.abilities.filter(a=>a.tree===line).map(a=>{const info=facts(a);return <li key={a.name}><p className="fg-name"><Name name={a.name} locale={locale} id={a.ranks.at(-1)![1]}/>{a.learned==="quest"&&<span>{t("Görevle öğrenilir","Learned from a quest","Durch eine Quest")}</span>}{a.new&&<em>{newLabel(locale)}</em>}</p><p className="cg-ranks">{level} {a.ranks.map(([at,id],i)=><span key={id}>{i>0&&", "}{a.ranks.length>1?<a href={everpath+"/spells/"+id} aria-label={`${a.name} ${i+1}, ${level} ${at}`}>{at}</a>:at}</span>)}</p>{a.text&&<p lang="en">{a.text}</p>}{info&&<p className="fg-note">{info}</p>}</li>})}</ul></section>)}
 {extra(t("Kaynağı bilinmeyen kayıtlar","Records without a known source","Einträge ohne bekannte Quelle"),t("Oyun verisinde var, ama nasıl öğrenildiği kayıtlı değil. Çoğu başka bir yeteneğin yan etkisidir.","In the game data, but without a recorded way to learn them. Most are side effects of another ability.","In den Spieldaten vorhanden, aber ohne bekannten Weg, sie zu lernen. Meist sind es Nebeneffekte anderer Fähigkeiten."),data.other)}
 {extra("Season of Discovery",t("Bunlar Season of Discovery’den kalma kayıtlardır; Forever’da öğretildikleri görülmedi.","Leftovers from Season of Discovery; they have not been seen taught in Forever.","Reste aus der Saison der Entdeckungen; in Forever wurden sie bisher bei keinem Lehrer gesehen."),data.discovery)}
 </ClassShell>;
}

const changeKinds:[string,LocalText][]=[["buff",["Güçlendirilenler","Buffed","Verstärkt"]],["nerf",["Zayıflatılanlar","Nerfed","Abgeschwächt"]],["new",["Yeni eklenenler","New","Neu"]],["removed",["Kaldırılanlar","Removed","Entfernt"]],["changed",["Değişenler","Changed","Geändert"]],["quiet",["Yalnızca veri değişiklikleri","Data-only changes","Reine Datenänderungen"]]];
const fieldNames:Record<string,LocalText>={"Tooltip":["Etki","Effect text","Beschreibung"],"Place in the tree":["Ağaçtaki yeri","Place in the tree","Platz im Baum"],"Requires level":["Gerekli seviye","Requires level","Benötigte Stufe"],"Required level":["Gerekli seviye","Required level","Benötigte Stufe"],"Name":["Adı","Name","Name"],"Icon":["Simge","Icon","Symbol"],"Ranks":["Rank sayısı","Ranks","Ränge"],"Requires":["Ön koşul","Requires","Voraussetzung"],"Spell power coefficient":["Spell Power katsayısı","Spell power coefficient","Zaubermacht-Koeffizient"],"Cost":["Bedel","Cost","Kosten"],"Cooldown":["Bekleme süresi","Cooldown","Abklingzeit"],"Proc chance":["Tetiklenme şansı","Proc chance","Auslösechance"],"Class":["Sınıf","Class","Klasse"],"Cast time":["Kullanım süresi","Cast time","Zauberzeit"],"Range":["Menzil","Range","Reichweite"],"Duration":["Süre","Duration","Dauer"],"Buff or debuff text":["Buff veya debuff metni","Buff or debuff text","Text des Effekts"],"Tree":["Ağaç","Tree","Baum"],"Rank":["Rank","Rank","Rang"],"Taught by":["Nereden öğrenilir","Taught by","Wo man es lernt"],"Effect":["Değer","Effect","Wert"],"Mechanic":["Mekanik","Mechanic","Mechanik"],"Dispel type":["Dispel türü","Dispel type","Art der Bannung"]};
function ClassChanges({locale,cls}:Args){
 const t=text(locale),local=pick(locale),data=classData[cls],level=t("seviye","level","Stufe");
 const kinds=changeKinds.map(([kind,label])=>({kind,label:local(label),rows:data.changes.filter(c=>c.kind===kind)})).filter(k=>k.rows.length);
 const date=(d:string)=>new Date(d+"T12:00:00Z").toLocaleDateString(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
 const field=(f:string)=>{const m=/^Rank (\d+)( learned at)?$/.exec(f);return m?t("Rank ","Rank ","Rang ")+m[1]+(m[2]?t(" öğrenilme seviyesi"," learned at"," lernbar ab"):""):fieldNames[f]?local(fieldNames[f]):f};
 /** Short data values are phrased by the source in English; tooltips stay as they are. */
 const fixed:Record<string,LocalText>={none:["yok","none","keine"],nothing:["yok","nothing","keine"],"class quest":["Sınıf görevi","class quest","Klassenquest"],"class trainer":["Sınıf eğitmeni","class trainer","Klassenlehrer"],"not a trainer (runes, books, quests, items or talents)":["Eğitmen değil (rune, kitap, görev, eşya veya talent)","not a trainer (runes, books, quests, items or talents)","kein Lehrer (Runen, Bücher, Quests, Gegenstände oder Talente)"],"no trainer (Season of Discovery leftover)":["Eğitmen yok (Season of Discovery kalıntısı)","no trainer (Season of Discovery leftover)","kein Lehrer (Rest aus der Saison der Entdeckungen)"]};
 const value=(f:string,v:string|null)=>{
  if(v===null)return "—";
  if(fixed[v])return local(fixed[v]);
  if(f==="Name")return spellName(v,locale);if(f==="Tree")return treeName(v,locale);if(f==="Class")return wowName(v,locale);
  return v.replace(/^tier (\d+), column (\d+)$/,(_,a,b)=>t(`${a}. sıra, ${b}. sütun`,`row ${a}, column ${b}`,`Reihe ${a}, Spalte ${b}`)).replace(/^level (\d+)$/,(_,a)=>t(`${a}. seviye`,`level ${a}`,`Stufe ${a}`)).replace(/^new, learned at level (\d+)$/,(_,a)=>t(`yeni, ${a}. seviyede öğrenilir`,`new, learned at level ${a}`,`neu, lernbar ab Stufe ${a}`)).replace(/^(.+) at (\d+\/\d+)$/,(_,a,b)=>spellName(a,locale)+" "+b);
 };
 const about=(c:ClassChange)=>c.about?.split(" · ").map(part=>part.replace(/^(.+) talent$/,(_,x)=>treeName(x,locale)+" "+t("talentı","talent","(Talent)")).replace(/^tier (\d+)$/,(_,a)=>t(`${a}. sıra`,`row ${a}`,`Reihe ${a}`)).replace(/^level (\d+)$/,(_,a)=>t(`${a}. seviye`,`level ${a}`,`Stufe ${a}`)).replace(/^(\d+) ranks?$/,(m,a)=>t(`${a} rank`,m,a==="1"?"1 Rang":`${a} Ränge`)).replace(/^(trainer|class quest)(, level (\d+))?$/,(_,who,__,at)=>(who==="trainer"?t("eğitmen","trainer","Lehrer"):t("sınıf görevi","class quest","Klassenquest"))+(at?", "+(locale==="tr"?`${at}. ${level}`:`${level} ${at}`):""))).map(p=>treeName(p,locale)).join(" · ");
 return <ClassShell locale={locale} cls={cls} slug="changes" title={classSeo(locale,cls,"changes")!.name} summary={t(`Ekim 2026’dan bu yana kayda geçen ${data.changes.length} değişiklik, türüne göre ve en yenisi üstte.`,`${data.changes.length} changes recorded since October 2026, by type and newest first.`,`${data.changes.length} seit Oktober 2026 erfasste Änderungen, nach Art sortiert und die neuesten zuerst.`)} jumps={kinds.map(k=>[k.kind,`${k.label} (${k.rows.length})`])}>
 {kinds.map(k=><section key={k.kind} id={k.kind} className="fg-block"><h2>{k.label}</h2><ul className="cg-entries">{k.rows.map((c,i)=><li key={i}><p className="fg-name"><Name name={c.name} locale={locale} id={c.id}/>{c.rank&&<span>{c.rank.replace("Rank",t("Rank","Rank","Rang"))}</span>}<span><time dateTime={c.date}>{date(c.date)}</time></span></p>{c.about&&<p className="fg-note">{about(c)}</p>}{c.text&&<p lang="en">{c.text}</p>}
  {c.fields&&<dl className="cg-diff">{c.fields.map(([f,rank,before,after,dataOnly],j)=><div key={j}><dt>{field(f)}{rank&&" · "+rank.replace("Rank",t("Rank","Rank","Rang"))}</dt>{f==="Icon"?<dd>{t("Simgesi değişti.","The icon changed.","Das Symbol wurde geändert.")}</dd>:<><dd className="is-before"><small>{t("Önce","Before","Vorher")}</small>{value(f,before)}</dd><dd><small>{t("Sonra","After","Nachher")}</small>{value(f,after)}</dd></>}{dataOnly&&<dd className="fg-note">{t("Yalnızca veri değişikliği","Data-only change","Reine Datenänderung")}</dd>}</div>)}</dl>}
  {c.more&&<p className="fg-note">{t(`${c.more} benzer değişiklik daha kaydedildi (diğer rank’ler).`,`${c.more} more changes recorded (other ranks).`,`${c.more} weitere Änderungen erfasst (andere Ränge).`)}</p>}</li>)}</ul></section>)}
 </ClassShell>;
}
