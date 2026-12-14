import WorldTimeline from "./WorldTimeline";
import {useRef,useState,useId} from "react";
import {Info} from "lucide-react";
import Link from "next/link";
import {ArrowRight,BookOpen,Film,Gamepad2,Tv,Clapperboard,Compass,ChevronDown,ChevronLeft,ChevronRight} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";
type Item={title:string;href:string;body:string;group:number;image:string};
export default function StarDiscover({locale,rows,jump}:{locale:Locale;rows:Item[];jump:(i:number)=>void}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const rail=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState<number|null>(null);
 const [pinned,setPinned]=useState<number|null>(null);
 const atlasId=useId();
 const routes=[
 [t("Filmleri izle","Watch the films","Filme"),"IV → V → VI · I → II → III · VII → VIII → IX"],
 [t("Dizileri keşfet","Live action series","Realserien"),"Andor · The Mandalorian · Ahsoka"],
 [t("Animasyonlara başla","Start with animation","Animationsserien"),"The Clone Wars · Rebels · Visions"],
 [t("Kitapları oku","Read the novels","Romane"),"Lost Stars · Thrawn"],
 [t("Galaksiyi oyna","Play the games","Spiele"),"Jedi · Outlaws · LEGO"],
 [t("Lore’a dal","Explore the lore","Hintergründe"),t("Güç ve galaktik siyaset","The Force and galactic politics","Die Macht und galaktische Politik")]
 ];
 const factions=[[t("Jedi ve Sith","Jedi and Sith","Jedi und Sith"),4],[t("Cumhuriyet ve İmparatorluk","Republic and Empire","Republik und Imperium"),5],[t("Asiler","Rebels","Rebellen"),6]] as const;
 const planetDetails=[["Outer Rim’deki çöl gezegeninde Jawa ve Tusken toplulukları yaşar. Mos Eisley önemli bir uzay limanıdır.","This Outer Rim desert world is home to Jawas and Tusken Raiders. Mos Eisley is a major spaceport.","Auf dieser Wüstenwelt im Äußeren Rand leben Jawas und Tusken-Räuber. Mos Eisley ist ein bedeutender Raumhafen."],["Core Worlds bölgesindeki şehir gezegeni, Cumhuriyet’in ve daha sonra İmparatorluğun yönetim merkezidir.","A city-covered world in the Core Worlds, it serves as the seat of government for the Republic and later the Empire.","Die vollständig urbanisierte Welt in den Kernwelten ist Regierungssitz der Republik und später des Imperiums."],["Endor sistemindeki orman uydusu, Ewokların yanı sıra zengin bir orman ekosistemine ev sahipliği yapar.","The forest moon in the Endor system is home to Ewoks and a rich woodland ecosystem.","Der Waldmond im Endor-System beherbergt die Ewoks und ein vielfältiges Waldökosystem."],["Uzak Hoth sisteminin altıncı gezegenidir. Tauntaunlar ve wampalar buzlu çevreye uyum sağlamıştır.","The sixth planet of the remote Hoth system. Tauntauns and wampas are adapted to its icy environment.","Der sechste Planet des abgelegenen Hoth-Systems. Tauntauns und Wampas sind an die eisige Umgebung angepasst."],["Theed şehri ve su altında yaşayan Gungan toplulukları, gezegenin iki farklı kültürünü temsil eder.","The city of Theed and the aquatic Gungan communities represent two distinct cultures on Naboo.","Die Stadt Theed und die unter Wasser lebenden Gungans stehen für zwei unterschiedliche Kulturen Naboos."]].map(([tr,en,de])=>t(tr,en,de));
 const places=[
 ["Tatooine",t("Luke’un iki güneşli çocukluk evi.","Luke’s childhood home under twin suns.","Lukes Heimat unter zwei Sonnen.")],
 ["Coruscant",t("Galaktik Senato ve Jedi Tapınağı’nın dünyası.","Home to the Galactic Senate and Jedi Temple.","Sitz von Senat und Jedi-Tempel.")],
 ["Endor",t("Ewokların yaşadığı orman uydusu.","The forest moon of the Ewoks.","Der Waldmond der Ewoks.")],
 ["Hoth",t("Asilerin buzlar arasındaki Echo Üssü.","Echo Base lies beneath the ice.","Die Echo-Basis liegt im Eis.")],
 ["Naboo",t("Padmé’nin göller ve saraylarla dolu dünyası.","Padmé’s world of lakes and palaces.","Padmés Welt der Seen und Paläste.")]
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
 <p className={s.planetHint}><Info size={15} aria-hidden/>{t("Gezegenler hakkında daha fazla bilgi için kartların üzerine gel veya dokun.","Hover over a card or tap it to learn more.","Fahre mit der Maus über eine Karte oder tippe darauf, um mehr zu erfahren.")}</p>
 <div className={s.rail} ref={rail} tabIndex={0}>{places.map(([name,bio],i)=>{const open=(active??pinned)===i;return <article key={name} className={open?s.planetOpen:undefined} onPointerEnter={e=>{if(e.pointerType==="mouse")setActive(i)}} onPointerLeave={()=>setActive(null)} onKeyDown={e=>{if(e.key==="Escape"){setActive(null);setPinned(null)}}}><button type="button" className={s.planetButton} aria-expanded={open} aria-controls={atlasId+"-"+i} onClick={()=>{setActive(null);setPinned(pinned===i?null:i)}}><span className={s.planetArt}><span className={s.planetImage} style={{backgroundImage:"url(/images/sw/"+i+".webp)"}}/></span><strong>{name}<Info size={14} aria-hidden/></strong><span className={s.planetBio}>{bio}</span></button><div id={atlasId+"-"+i} className={s.planetDetails} hidden={!open}><span>{planetDetails[i]}</span></div></article>})}</div>
 <WorldTimeline world="star-wars" locale={locale} rows={rows}/>
 <h2>{t("Son gelişmeler","Latest news","Aktuelles")}</h2><div className={s.news}>{rows.filter(r=>r.group===1).slice(0,3).map(r=><Link href={r.href} key={r.href}><span style={{backgroundImage:"url("+r.image+")"}}/>{r.title}<ArrowRight size={17}/></Link>)}</div></div>
}