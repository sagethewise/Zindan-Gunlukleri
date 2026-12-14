import WorldTimeline from "./WorldTimeline";
import {useRef,useState,useId} from "react";
import {Info} from "lucide-react";
import Link from "next/link";
import {ArrowRight,BookOpen,Film,Gamepad2,ChevronLeft,ChevronRight,ChevronDown,Bird,Crown,Shield} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";

type Item={group:number;title:string;href:string;image:string};
export default function Discover({locale,rows,jump}:{locale:Locale;rows:Item[];jump:(i:number)=>void}){
 const rail=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState<number|null>(null);
 const [pinned,setPinned]=useState<number|null>(null);
 const atlasId=useId();
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const routes=[
 [t("Okumak istiyorum","Read the novels","Bücher lesen"),t("Altı romanın okuma sırası","Six books in reading order","Sechs Romane in Lesereihenfolge")],
 [t("İzlemek istiyorum","Watch the adaptations","Filme und Serien"),t("Filmler ve diziler nereden başlıyor?","Where to start on screen","Wo fange ich an?")],
 [t("Oynamak istiyorum","Play Dune","Dune spielen"),t("Hayatta kalma, strateji ve masa oyunları","Survival, strategy and tabletop","Survival, Strategie und Brettspiel")]
 ];
 const houses=[
 ["Atreides","Caladan",t("Dük Leto’nun diğer hanedanlar arasındaki itibarı, İmparator’u tedirgin eder. Arrakis’te aradığı en değerli müttefikler çölü tanıyan Fremenlerdir.","Duke Leto’s standing among the houses worries the Emperor. On Arrakis he seeks allies in the Fremen, who know the desert best.","Herzog Letos Ansehen beunruhigt den Imperator. Auf Arrakis sucht er Verbündete unter den Fremen, die die Wüste am besten kennen.")],
 ["Harkonnen","Giedi Prime",t("Baron Vladimir’in ailesi yıllarca baharat ticaretinden servet kazandı. Arrakis’i eski düşmanlarına teslim eden Baron’un hangi hesapları açık kaldı?","Baron Vladimir’s family grew rich on spice. What debts remain unsettled when he hands Arrakis to his oldest enemies?","Baron Wladimirs Familie wurde durch Gewürz reich. Welche Rechnung bleibt offen, als er Arrakis seinen Erzfeinden überlässt?")],
 ["Corrino","Kaitain",t("IV. Şaddam’ın tahtını Sardaukar birlikleri korur. Ancak Büyük Hanedanların birlikte hareket etmesi, imparatorluk ordusu için bile bir tehdit oluşturur.","Shaddam IV has the Sardaukar to guard his throne. A united front of Great Houses could still threaten even his imperial army.","Die Sardaukar schützen den Thron von Shaddam IV. Gemeinsam könnten die Großen Häuser sogar seine Armee bedrohen.")]
 ];
 const factions=[
 ["Bene Gesserit",t("Jessica’nın bağlı olduğu kardeşlik, saraylara danışmanlar yetiştirir. Ses eğitimi sayesinde bir emrin hangi tonla karşısındaki kişiyi etkileyebileceğini bilirler.","Jessica’s sisterhood trains court advisers. The Voice lets them tune a command to the person hearing it.","Jessicas Schwesternschaft bildet Beraterinnen aus. Mit der Stimme stimmen sie Befehle auf ihr Gegenüber ab."),5],
 [t("Uzay Loncası","Spacing Guild","Raumfahrergilde"),t("Lonca kılavuzları yıldızlar arasında güvenli yolları görebilmek için baharata ihtiyaç duyar. Arrakis’teki bir hasat krizi bütün imparatorluğu etkileyebilir.","Guild navigators use spice to foresee safe routes between stars. One failed harvest can affect the entire empire.","Navigatoren brauchen Gewürz, um sichere Routen vorauszusehen. Ein Ernteausfall kann das ganze Imperium treffen."),3],
 [t("Fremenler","Fremen","Fremen"),t("Arrakis’in sietch adı verilen yerleşimlerinde yaşarlar. Suyu geri kazanan giysileri ve kumda ritimsiz yürüyüşleri çöl bilgisinin iki örneğidir.","They live in settlements called sietches. Stillsuits and the irregular rhythm of the sandwalk reveal their intimate knowledge of the desert.","Sie leben in Sietches. Destillanzüge und der unregelmäßige Sandgang zeigen ihre Kenntnis der Wüste."),4],
 ["Sardaukar",t("İmparatorun seçkin askerlerinin ünü Salusa Secundus’un zorlu koşullarıyla bağlantılıdır. Varlıkları bile sarayın bir çatışmadaki rolünü ele verebilir.","The imperial elite owe their reputation to the harsh conditions of Salusa Secundus. Their presence can betray the court’s involvement.","Die Elitetruppe des Imperators verdankt ihren Ruf Salusa Secundus. Ihre Anwesenheit kann die Beteiligung des Hofes verraten."),6],
 [t("Mentatlar","Mentats","Mentaten"),t("Düşünen makinelerin yasaklandığı bir dünyada verileri değerlendirmek için eğitilen insanlardır. Thufir Hawat, Atreides ailesinin hizmetindeki Mentat’tır.","Trained human analysts in an age that forbids thinking machines. Thufir Hawat serves House Atreides in this role.","In einer Welt ohne denkende Maschinen werden Menschen zu Analysten ausgebildet. Thufir Hawat dient den Atreides als Mentat."),0]
 ] as const;
 const planetDetails=[["Fremenlerin sietch yerleşimleri, su tasarrufu kültürünün merkezidir. Melanj, Uzay Loncası’nın yıldızlararası seyrüseferi için hayati önem taşır.","Fremen sietches reflect a culture shaped by water scarcity. Melange is vital to the Spacing Guild’s interstellar navigation.","Die Sietches der Fremen zeugen von einer Kultur des Wassermangels. Melange ist für die Navigation der Raumfahrergilde unverzichtbar."],["Delta Pavonis sistemindeki bu okyanus dünyası, Atreides Hanedanı’nın geleneksel yurdudur.","This ocean world in the Delta Pavonis system is the ancestral home of House Atreides.","Die Ozeanwelt im Delta-Pavonis-System ist die angestammte Heimat des Hauses Atreides."],["Ağır sanayi ve Harkonnen yönetimi gezegenin toplumsal düzenini şekillendirir.","Heavy industry and Harkonnen rule shape the planet’s society.","Schwerindustrie und die Herrschaft der Harkonnen prägen die Gesellschaft des Planeten."],["Büyük Hanedanların siyasetinde önemli bir merkezdir. Corrino sarayı burada bulunur.","A centre of Great House politics and the seat of the Corrino court.","Ein Zentrum der Politik der Großen Häuser und Sitz des Corrino-Hofes."],["İmparatorluk hapishanesi olarak bilinir. Zorlu yaşam koşulları Sardaukar geleneğinin temelidir.","Known as the imperial prison world, its harsh conditions underpin the Sardaukar tradition.","Als Gefängnisplanet des Imperiums bekannt. Seine harten Lebensbedingungen prägen die Tradition der Sardaukar."]].map(([tr,en,de])=>t(tr,en,de));
 const planets=[
 ["Arrakis",t("Baharatın kaynağı. Kum denizlerinde dev solucanlar dolaşır.","The source of spice. Sandworms cross its dune seas.","Heimat des Gewürzes und der Sandwürmer.")],
 ["Caladan",t("Paul’ün yağmurlarla ve denizlerle çevrili çocukluk evi.","Paul’s childhood home of rain and oceans.","Pauls Heimat voller Regen und Meere.")],
 ["Giedi Prime",t("Harkonnen Hanedanı’nın sanayi merkezi.","Industrial heart of House Harkonnen.","Industriezentrum der Harkonnen.")],
 ["Kaitain",t("İmparatorluk sarayının ve Corrino iktidarının merkezi.","Seat of the imperial court and Corrino rule.","Sitz des Kaiserhofs und der Corrino.")],
 ["Salusa Secundus",t("Corrino’nun eski başkenti ve Sardaukar’ın eğitim dünyası.","The former Corrino capital and Sardaukar training world.","Frühere Hauptstadt der Corrino und Ausbildungswelt der Sardaukar.")]
 ];
 const scroll=(direction:number)=>{const el=rail.current;if(el)el.scrollBy({left:direction*(el.children[0].getBoundingClientRect().width+14),behavior:"smooth"})};
 const news=rows.filter(r=>r.group===1).slice(0,3);

 return <div className={s.atlas}>
 <div className={s.intro}><small>ARRAKIS · 01</small>
 <h2>{t("Dune evrenine hoş geldin","Welcome to Dune","Willkommen auf Dune")}</h2>
 <p>{t("Bir imparatorluk yıldızlar arasında yol alabilmek için tek bir çöl gezegenine muhtaç. Burada baharatın peşine düşen hanedanlarla, her damla suyu koruyan Fremenlerin yolları kesişiyor.","An empire needs one desert planet to travel between the stars. Here the houses chasing spice meet the Fremen who protect every drop of water.","Ein Imperium braucht einen einzigen Wüstenplaneten für seine Reisen zwischen den Sternen. Hier treffen die Häuser auf der Suche nach Gewürz auf die Fremen, die jeden Tropfen Wasser hüten.")}</p>
 <Link href={rows[0].href}>{t("Başlangıç rehberini oku","Read the starter guide","Einstieg lesen")} →</Link></div>
 <h2>{t("Nereden başlamalıyım?","Where should I start?","Wo fange ich an?")}</h2>
 <div className={s.grid}>{routes.map(([name,body],i)=>{const Icon=[BookOpen,Film,Gamepad2][i];return <button key={name} className={s.route} style={{backgroundImage:"linear-gradient(0deg,#080f1afa,#09121d77 76%),url("+rows[[7,13,16][i]].image+")"}} onClick={()=>jump(i+3)}><Icon/><strong>{name} <ArrowRight size={17}/></strong>{body}</button>})}</div>
 <h2>{t("Büyük Hanedanlar","Great Houses","Die Großen Häuser")}</h2>
 <div className={s.grid}>{houses.map(([name,home,bio],i)=>{const Icon=[Bird,Shield,Crown][i];return <details key={name} className={s.house}><summary><Icon size={32}/><span><strong>{name}</strong>{home}</span><ChevronDown size={17}/></summary><p>{bio}</p></details>})}</div>
 <h2>{t("Evrenin güçleri","Powers of the Imperium","Mächte des Imperiums")}</h2>
 {factions.map(([name,bio,i])=><details className={s.power} key={name}><summary>{name}<ChevronDown size={16}/></summary><p>{bio}</p><Link href={rows[i].href}>{rows[i].title} →</Link></details>)}
 <div className={s.head}><h2>{t("Gezegenler ve uydular","Planets and moons","Planeten und Monde")}</h2>
 <button aria-label={t("Önceki gezegen","Previous planet","Vorheriger Planet")} onClick={()=>scroll(-1)}><ChevronLeft/></button><button aria-label={t("Sonraki gezegen","Next planet","Nächster Planet")} onClick={()=>scroll(1)}><ChevronRight/></button></div>
 <p className={s.planetHint}><Info size={15} aria-hidden/>{t("Gezegenler hakkında daha fazla bilgi için kartların üzerine gel veya dokun.","Hover over a card or tap it to learn more.","Fahre mit der Maus über eine Karte oder tippe darauf, um mehr zu erfahren.")}</p>
 <div className={s.rail} ref={rail} tabIndex={0}>{planets.map(([name,bio],i)=>{const open=(active??pinned)===i;return <article key={name} className={open?s.planetOpen:undefined} onPointerEnter={e=>{if(e.pointerType==="mouse")setActive(i)}} onPointerLeave={()=>setActive(null)} onKeyDown={e=>{if(e.key==="Escape"){setActive(null);setPinned(null)}}}><button type="button" className={s.planetButton} aria-expanded={open} aria-controls={atlasId+"-"+i} onClick={()=>{setActive(null);setPinned(pinned===i?null:i)}}><span className={s.planetArt}><span className={s.planetImage} style={{backgroundImage:"url(/images/dune/atlas-"+i+".webp)"}}/></span><strong>{name}<Info size={14} aria-hidden/></strong><span className={s.planetBio}>{bio}</span></button><div id={atlasId+"-"+i} className={s.planetDetails} hidden={!open}><span>{planetDetails[i]}</span></div></article>})}</div>
 <WorldTimeline world="dune" locale={locale} rows={rows}/>
 <h2>{t("Son gelişmeler","Latest news","Aktuelles")}</h2>
 <div className={s.news}>{news.map(r=><Link href={r.href} key={r.href}><span style={{backgroundImage:"url("+r.image+")"}}/>{r.title}<ArrowRight size={17}/></Link>)}</div>
 </div>
}