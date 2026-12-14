import {SpoilerAlert} from "./WorldTimeline";
import {useState,useRef} from "react";
import Link from "next/link";
import {ArrowRight,BookOpen,Film,Gamepad2,Tv,Clapperboard,Compass,ChevronDown,ChevronLeft,ChevronRight} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";
type Item={title:string;href:string;body:string;group:number;image:string};
export default function StarDiscover({locale,rows,jump}:{locale:Locale;rows:Item[];jump:(i:number)=>void}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const [spoilers,set]=useState(false);
 const rail=useRef<HTMLDivElement>(null);
 const routes=[
 [t("Filmleri izle","Watch the films","Filme"),"IV → V → VI · I → II → III · VII → VIII → IX"],
 [t("Dizileri keşfet","Live action series","Realserien"),"Andor · The Mandalorian · Ahsoka"],
 [t("Animasyonlara başla","Start with animation","Animationsserien"),"The Clone Wars · Rebels · Visions"],
 [t("Kitapları oku","Read the novels","Romane"),"Lost Stars · Thrawn"],
 [t("Galaksiyi oyna","Play the games","Spiele"),"Jedi · Outlaws · LEGO"],
 [t("Lore’a dal","Explore the lore","Hintergründe"),t("Güç ve galaktik siyaset","The Force and galactic politics","Die Macht und galaktische Politik")]
 ];
 const factions=[[t("Jedi ve Sith","Jedi and Sith","Jedi und Sith"),4],[t("Cumhuriyet ve İmparatorluk","Republic and Empire","Republik und Imperium"),5],[t("Asiler","Rebels","Rebellen"),6]] as const;
 const places=[
 ["Tatooine",t("Luke’un iki güneşli çocukluk evi.","Luke’s childhood home under twin suns.","Lukes Heimat unter zwei Sonnen.")],
 ["Coruscant",t("Galaktik Senato ve Jedi Tapınağı’nın dünyası.","Home to the Galactic Senate and Jedi Temple.","Sitz von Senat und Jedi-Tempel.")],
 ["Endor",t("Ewokların yaşadığı orman uydusu.","The forest moon of the Ewoks.","Der Waldmond der Ewoks.")],
 ["Hoth",t("Asilerin buzlar arasındaki Echo Üssü.","Echo Base lies beneath the ice.","Die Echo-Basis liegt im Eis.")],
 ["Naboo",t("Padmé’nin göller ve saraylarla dolu dünyası.","Padmé’s world of lakes and palaces.","Padmés Welt der Seen und Paläste.")]
 ];
 const periods=[
 [t("Yüksek Cumhuriyet","High Republic","Hohe Republik"),"Young Jedi Adventures → The Acolyte"],
 [t("Cumhuriyet’in düşüşü","Fall of the Republic","Fall der Republik"),"I → II → The Clone Wars → III"],
 [t("İmparatorluk dönemi","Imperial era","Imperiale Ära"),"The Bad Batch · Maul · Solo · Obi-Wan Kenobi · Andor · Rebels"],
 [t("Galaktik İç Savaş","Galactic Civil War","Galaktischer Bürgerkrieg"),"Rogue One → IV → V → VI"],
 [t("Yeni Cumhuriyet","New Republic","Neue Republik"),"The Mandalorian · The Book of Boba Fett · Ahsoka"],
 [t("İlk Düzen","First Order","Erste Ordnung"),"Resistance · VII → VIII → IX"]
 ];
 const scroll=(n:number)=>{const el=rail.current;if(el)el.scrollBy({left:n*(el.children[0].getBoundingClientRect().width+14),behavior:"smooth"})};
 return <div className={s.atlas}>
 <div className={s.intro} style={{backgroundImage:"linear-gradient(90deg,#060e20f5,#081225aa 54%,#16233b33),url(/images/sw/0.webp)"}}>
 <small>TATOOINE · OUTER RIM</small><h2>{t("İki güneşin altında","Beneath twin suns","Unter zwei Sonnen")}</h2>
 <p>{t("Luke ufka baktığında tek istediği Tatooine’den ayrılmaktı. Onunla yola çıkabilir, klonların peşinden Cumhuriyet’in son günlerine dönebilir ya da bir isyanın nasıl örgütlendiğini Cassian’dan öğrenebilirsin.","Luke wanted to leave Tatooine. Join him, follow the clones through the Republic’s last days or discover how Cassian found a rebellion.","Luke wollte Tatooine verlassen. Begleite ihn, folge den Klonen durch die letzten Tage der Republik oder entdecke mit Cassian die Rebellion.")}</p>
 <Link href={rows[0].href}>{rows[0].title} →</Link></div>
 <h2>{t("Nereden başlamalıyım?","Where to start","Wo anfangen?")}</h2>
 <div className={s.grid}>{routes.map(([name,body],i)=>{const Icon=[Film,Tv,Clapperboard,BookOpen,Gamepad2,Compass][i];return <button key={name} className={s.route} style={{backgroundImage:"linear-gradient(0deg,#080f1aff,#09121d55),url(/images/sw/"+[3,1,7,10,11,5][i]+".webp)"}} onClick={()=>jump([4,5,6,3,7,2][i])}><Icon/><strong>{name} <ArrowRight size={17}/></strong>{body}</button>})}</div>
 <h2>{t("Animasyon izleme rotaları","Animation watch paths","Wege durch die Animation")}</h2>
 {[[t("Ahsoka’nın yolculuğu","Ahsoka’s journey","Ahsokas Weg"),["clone-wars","rebels","ahsoka"]],[t("Klonların gözünden","Through clone eyes","Aus Sicht der Klone"),["clone-wars","bad-batch"]],[t("Bağımsız anime hikâyeleri","Standalone anime","Eigenständige Anime"),["visions","ninth-jedi"]],[t("Ailece izlemek için","Family viewing","Für die Familie"),["young-jedi","resistance"]],[t("Klasik çizgi filmler","Vintage cartoons","Klassische Zeichentrickserien"),["droids-ewoks","clone-wars-2003"]]].map(([label,slugs])=><details key={String(label)} className={s.power}><summary>{label}<ChevronDown size={16}/></summary>{(slugs as string[]).map((slug,i)=>{const r=rows.find(x=>x.href.endsWith("/"+slug));return r?<p key={slug}><Link href={r.href}>{i+1}. {r.title} →</Link></p>:null})}</details>)}
 <h2>{t("Galaksinin güçleri","Galactic factions","Mächte der Galaxis")}</h2>
 <div className={s.grid}>{factions.map(([label,id])=><details className={s.house} key={label}><summary>{label}<ChevronDown size={16}/></summary><p>{rows[id].body}</p><p><Link href={rows[id].href}>{rows[id].title} →</Link></p></details>)}</div>
 <div className={s.head}><h2>{t("Gezegenler ve uydular","Planets and moons","Planeten und Monde")}</h2><button aria-label={t("Önceki","Previous","Zurück")} onClick={()=>scroll(-1)}><ChevronLeft/></button><button aria-label={t("Sonraki","Next","Weiter")} onClick={()=>scroll(1)}><ChevronRight/></button></div>
 <div className={s.rail} ref={rail} tabIndex={0}>{places.map(([name,bio],i)=><article key={name}><div style={{backgroundImage:"url(/images/sw/"+i+".webp)"}}/><strong>{name}</strong><p>{bio}</p></article>)}</div>
 <div className={s.head}><h2>{t("Galaktik kronoloji","Galactic timeline","Galaktische Zeitlinie")}</h2><label><input type="checkbox" checked={spoilers} onChange={e=>set(e.target.checked)}/> {t("Spoiler içeren notları göster","Show spoilers","Spoiler anzeigen")}</label></div>
 <div className={s.eras}>{periods.map(([name,list],i)=><details key={name} open={i===0}><summary>{name}<ChevronDown size={16}/></summary><p>{list}</p>{spoilers&&<p><SpoilerAlert locale={locale}/> {[
 t("Jedi henüz Cumhuriyet’in koruyucularıdır.","The Jedi still protect the Republic.","Die Jedi beschützen die Republik."),
 t("Emir 66 Jedi Düzeni’ni parçalar.","Order 66 shatters the Jedi Order.","Order 66 zerschlägt den Jedi-Orden."),
 t("Ezra, Thrawn’ı Lothal’dan uzaklaştırır.","Ezra takes Thrawn away from Lothal.","Ezra entfernt Thrawn von Lothal."),
 t("Luke, Vader’ın babası olduğunu öğrenir.","Luke learns Vader is his father.","Luke erfährt, dass Vader sein Vater ist."),
 t("Grogu, Din Djarin’e dönmeyi seçer.","Grogu chooses to return to Din Djarin.","Grogu kehrt zu Din Djarin zurück."),
 t("Rey, Skywalker adını alır.","Rey takes the Skywalker name.","Rey nimmt den Namen Skywalker an.")][i]}</p>}</details>)}</div>
 <h2>{t("Son gelişmeler","Latest news","Aktuelles")}</h2><div className={s.news}>{rows.filter(r=>r.group===1).slice(0,3).map(r=><Link href={r.href} key={r.href}><span style={{backgroundImage:"url("+r.image+")"}}/>{r.title}<ArrowRight size={17}/></Link>)}</div></div>
}