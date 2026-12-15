import {trackEditorial} from "@/lib/editorial-analytics";
import RealmIntro from "./RealmIntro";
import RealmGuidePreview from "./RealmGuidePreview";
import WorldTimeline from "./WorldTimeline";
import {useRef,useState,useId,useEffect,useLayoutEffect,useCallback} from "react";
import {createPortal} from "react-dom";
import {Info,Orbit} from "lucide-react";
import Link from "next/link";
import {ArrowRight,BookOpen,Film,Gamepad2,Crown} from "lucide-react";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";

const duneStorage="https://sabqnocmojsvqchufplj.supabase.co/storage/v1/object/public/universes/dune/";
const duneUploaded=new Set(["ecaz","buzzell","caladan","chapterhouse","giedi-prime","ginaz","ix","junction","kaitain","lampadas","lankiveil","poritrin","richese","rossak","synchrony","tleilax","wallach-ix"]);
function planetBackground(name:string,i:number){const slug=name.toLowerCase().replace(/\s+/g,"-");const fallback=i<5?`url(/images/dune/atlas-${i}.webp)`:`radial-gradient(circle at 43% 42%,hsl(${(i*47)%360} 32% 64%) 0%,hsl(${(i*47)%360} 35% 32%) 24%,#0d1928 26%,#080f1a 70%)`;return "linear-gradient(0deg,#080b0ded,transparent 75%),"+(duneUploaded.has(slug)?`url(${duneStorage}${slug}.webp),`:"")+fallback}
type Item={group:number;title:string;href:string;image:string};
import {Droplets,Orbit as Planet,Sun,Mountain,Wind,Eye,BookOpen as Tome,Brain,Crown as Throne,Landmark,Scale,Coins,Compass,Feather,Dna,Users} from "lucide-react";
import {entries,geography} from "./dune-registry";
const glyphs=[Sun,Planet,Droplets,Wind,Mountain,Droplets,Users,Mountain,Feather,Eye,Sun,Tome,Brain,Wind,Eye,Tome,Droplets,Landmark,Coins,Compass,Scale,Throne,Brain,Dna,Wind,Users];
export default function Discover({locale,rows,jump,view=''}:{view?:string;locale:Locale;rows:Item[];jump:(i:number)=>void}){
 const atlasId=useId();
 const [tip,setTip]=useState<{id:string;name:string;summary:string;body:string;fields?:[string,string][];href?:string;anchor:HTMLElement}|null>(null);
 const [position,setPosition]=useState({left:0,top:0});
 const panel=useRef<HTMLDivElement>(null);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const pinned=useRef(false);
 const cancelClose=useCallback(()=>{if(closeTimer.current){clearTimeout(closeTimer.current);closeTimer.current=null}},[]);
 const dismiss=useCallback(()=>{cancelClose();pinned.current=false;setTip(null)},[cancelClose]);
 const scheduleClose=()=>{cancelClose();if(!pinned.current)closeTimer.current=setTimeout(()=>setTip(null),180)};
 const show=(data:Omit<NonNullable<typeof tip>,"anchor">,anchor:HTMLElement,lock=false)=>{cancelClose();pinned.current=lock;if(tip?.id!==data.id)trackEditorial("lore_tooltip_open",{universe_id:"dune",content_id:data.href?.split("/").pop()??data.id.slice(0,100)},1500);setTip({...data,anchor})};
 useLayoutEffect(()=>{if(!tip||!panel.current)return;const place=()=>{const a=tip.anchor.getBoundingClientRect(),p=panel.current?.getBoundingClientRect();if(!p)return;const gap=12,pad=12,w=window.innerWidth,h=window.innerHeight;let left=a.right+gap,top=a.top;if(left+p.width>w-pad)left=a.left-p.width-gap;if(left<pad){left=Math.max(pad,Math.min(a.left,w-p.width-pad));top=a.bottom+gap;if(top+p.height>h-pad&&a.top-p.height-gap>=pad)top=a.top-p.height-gap}setPosition({left:Math.max(pad,Math.min(left,w-p.width-pad)),top:Math.max(pad,Math.min(top,h-p.height-pad))})};place();window.addEventListener("resize",place);window.addEventListener("scroll",place,true);return()=>{window.removeEventListener("resize",place);window.removeEventListener("scroll",place,true)}},[tip]);
 useEffect(()=>{if(!tip)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")dismiss()};const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!tip.anchor.contains(e.target)&&!panel.current?.contains(e.target))dismiss()};document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);return()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside)}},[tip,dismiss]);
 useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current)},[]);
 const bind=(data:Omit<NonNullable<typeof tip>,"anchor">)=>({id:"dune-"+data.id,onPointerEnter:(e:React.PointerEvent<HTMLButtonElement>)=>{if(e.pointerType==="mouse"&&!pinned.current)show(data,e.currentTarget)},onPointerLeave:scheduleClose,onFocus:(e:React.FocusEvent<HTMLButtonElement>)=>{if(!pinned.current)show(data,e.currentTarget)},onBlur:scheduleClose,onClick:(e:React.MouseEvent<HTMLButtonElement>)=>{if(pinned.current&&tip?.id===data.id)dismiss();else show(data,e.currentTarget,true)},"aria-expanded":tip?.id===data.id,"aria-controls":tip?.id===data.id?atlasId:undefined});
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const routes=[
 [t("Okumak istiyorum","Read the novels","Bücher lesen"),t("Altı romanın okuma sırası","Six books in reading order","Sechs Romane in Lesereihenfolge")],
 [t("İzlemek istiyorum","Watch the adaptations","Filme und Serien"),t("Film ve dizilerin izleme sırası","Viewing order","Reihenfolge der Filme und Serien")],
 [t("Oynamak istiyorum","Play Dune","Dune spielen"),t("Önerilen oynama sırası","Suggested play order","Empfohlene Spielreihenfolge")]
 ];
 const {houses,factions,planetDetails,planets}=geography(locale);
 const news=rows.filter(r=>r.group===1).slice(0,3);

 const [query,setQuery]=useState("");
 const people=view==="characters",directory=people||view==="encyclopedia";
 const categories=[t("Çöl ve yaşam","Desert life","Wüstenleben"),t("İnanç ve zihin","Belief and mind","Glaube und Geist"),t("İktidar","Power","Macht"),t("Bilim ve toplum","Science and society","Wissen und Gesellschaft"),"Atreides", "Fremen","Harkonnen","Corrino"];
 const fold=(v:string)=>v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
 const list=entries.map(([g,n,id,tr,en,de],i)=>({g:Number(g),name:n.split("/")[{tr:0,en:1,de:2}[locale]]??n,id:Number(id),body:t(tr,en,de),i})).filter(x=>(x.g>=4)===people&&fold(x.name+" "+categories[x.g]+" "+x.body).includes(fold(query.trim())));
 const hint=people?t("Karakter veya topluluk ara","Search characters or groups","Figur oder Gruppe suchen"):t("Kavram veya konu ara","Search terms or topics","Begriff oder Thema suchen");
 useEffect(()=>{
   if(!view)return;
   const target=new URLSearchParams(location.search).get("entry");
   if(!target||!/^(entry|planet|power|house)\d+$/.test(target))return;
   const frame=requestAnimationFrame(()=>{const el=document.getElementById("dune-"+target);if(el){el.scrollIntoView({block:"center"});el.click()}});
   return ()=>cancelAnimationFrame(frame);
 },[view]);
 return <div className={s.atlas}>
 {!view&&<><RealmIntro world="dune" locale={locale} hub={rows[0].href.split("/").slice(0,-1).join("/")}/><WorldTimeline world="dune" locale={locale} rows={rows}/></>}
 {directory?<section className={s.realmPanel}>
 <div className={s.codexSearch}><input type="search" aria-label={hint} placeholder={hint} value={query} onChange={e=>{dismiss();setQuery(e.target.value)}}/><span aria-live="polite">{list.length} {t("sonuç","results","Treffer")}</span></div>
 <div className={s.codexGrid}>{list.map(({g,name,id,body,i})=>{const Icon=glyphs[i];return <button type="button" key={i} className={s.factionTile} data-tone={g%5} data-selected={tip?.id==="entry"+i} style={{"--scene":"url("+rows[[3,5,6,16,7,4,6,8][g]].image+")"} as React.CSSProperties} {...bind({id:"entry"+i,name,summary:categories[g],body,href:people?rows[0].href.replace(/arrakis$/,entries[i][6]):rows[id].href})}>
 <span className={s.factionIcon}>{people?<ReferenceMark name={["atreides","fremen","harkonnen","emperor"][g-4]}/>:<Icon strokeWidth={1.35}/>}</span><h3>{name}</h3><small>{categories[g]}</small></button>})}</div></section>:<>
{view!=="atlas"&&<div className={view?undefined:s.commandDeck}>{view!=="powers"&&<section className={s.realmPanel}>
 <div className={s.panelHeading}><h2><Crown size={23}/>{t("Büyük Hanedanlar","Great Houses","Die Großen Häuser")}</h2>{!view&&<a href="#houses">{t("Tüm hanedanlar","All houses","Alle Häuser")} <ArrowRight size={14}/></a>}</div>
 <div className={s.houseDeck}>{houses.map(([name,home,bio],i)=>{const summary=[t("Onur, sadakat ve liderlik.","Honour, loyalty and leadership.","Ehre, Loyalität und Führung."),t("Güç, kontrol ve sanayi.","Power, control and industry.","Macht, Kontrolle und Industrie."),t("İmparatorluk otoritesi.","Imperial authority.","Imperiale Autorität.")][i];return <button key={name} type="button" className={s.houseCard} data-selected={tip?.id==="house"+i} style={{backgroundImage:"linear-gradient(0deg,#0b0c0ef2,#0b0c0e22 80%),url(/images/dune/atlas-"+[1,2,3][i]+".webp)"}} {...bind({id:"house"+i,name,summary,body:bio,fields:[[t("Ana dünya","Homeworld","Heimatwelt"),home]],href:rows[6].href})}><HouseCrest index={i}/><strong>{name} {t("Hanedanı","House","")}</strong><span>{summary}</span></button>})}</div>
 </section>}{view!=="houses"&&<section className={s.realmPanel}><div className={s.panelHeading}><h2><Orbit size={23}/>{t("Evrenin güçleri","Powers of the Imperium","Mächte des Imperiums")}</h2>{!view&&<a href="#powers">{t("Tüm organizasyonlar","All organizations","Alle Organisationen")} <ArrowRight size={14}/></a>}</div>
 <div className={s.powerDeck}>{factions.map(([name,bio,id],i)=>{return <button key={name} type="button" className={s.factionTile} data-tone={i} data-selected={tip?.id==="power"+i} {...bind({id:"power"+i,name,summary:"",body:bio,href:rows[id].href})}><span className={s.factionIcon}><ReferenceMark name={["bene","guild","fremen","sardaukar","mentat"][i]}/></span><h3>{name}</h3></button>})}</div>
</section>}</div>}
{(!view||view==="atlas")&& <section className={s.planetPanel}><div className={s.panelHeading}><h2><Orbit size={24}/>{t("Gezegenler ve uydular","Planets and moons","Planeten und Monde")}</h2>{!view?<a href="#atlas">{t("Tümünü gör","View all","Alle anzeigen")} <ArrowRight size={14}/></a>:<span className={s.planetCount}>{planets.length} {t("gezegen","worlds","Welten")}</span>}</div>
 <p className={s.planetHint}><Info size={15} aria-hidden/>{t("Gezegenler ve uydular hakkında daha fazla bilgi için kartların üzerine gel veya dokun.","Hover over a card or tap it to learn more.","Fahre mit der Maus über eine Karte oder tippe darauf, um mehr zu erfahren.")}</p>
 <div className={s.planetGridNew+" "+(view?"":s.previewPlanets)}>{(view?planets:planets.slice(0,8)).map(([name,bio],i)=>{const f=[["Çöl","Desert","Wüste","Fremenler","Fremen","Fremen","Melanj","Melange","Melange"],["Okyanus","Ocean","Ozean","Atreides","Atreides","Atreides","Hanedan yurdu","Ancestral home","Stammsitz"],["Sanayi","Industrial","Industrie","Harkonnen","Harkonnen","Harkonnen","Ağır sanayi","Heavy industry","Schwerindustrie"],["Saray dünyası","Court world","Hofwelt","Corrino","Corrino","Corrino","İmparatorluk sarayı","Imperial court","Kaiserhof"],["Hapishane dünyası","Prison world","Gefängniswelt","Corrino / Sardaukar","Corrino / Sardaukar","Corrino / Sardaukar","Askerî eğitim","Military training","Militärausbildung"],["Teknoloji","Technology","Technologie","Ixianlar","Ixians","Ixianer","Gelişmiş cihazlar","Advanced devices","Fortschrittliche Geräte"],["Teknoloji","Technology","Technologie","Richese","Richese","Richese","Makine üretimi","Machine production","Maschinenbau"],["Biyoteknoloji","Biotechnology","Biotechnologie","Bene Tleilax","Bene Tleilax","Bene Tleilax","Gholalar","Gholas","Gholas"],["Eğitim","Training","Ausbildung","Bene Gesserit","Bene Gesserit","Bene Gesserit","Kardeşlik merkezi","Sisterhood centre","Zentrum der Schwesternschaft"],["Eğitim","Training","Ausbildung","Bene Gesserit","Bene Gesserit","Bene Gesserit","Ana okul","Mother School","Mutterschule"],["Ticaret","Trade","Handel","Harkonnen","Harkonnen","Harkonnen","Kürk ticareti","Fur trade","Pelzhandel"],["Tarih","History","Geschichte","Rossak büyücüleri","Sorceresses of Rossak","Hexen von Rossak","Genişletilmiş romanlar","Expanded novels","Erweiterte Romane"],["Eğitim","Training","Ausbildung","Ginaz","Ginaz","Ginaz","Kılıç ustaları","Swordmasters","Schwertmeister"],["Doğal ürünler","Natural products","Naturprodukte","Ecaz","Ecaz","Ecaz","Bitki örtüsü","Flora","Pflanzenwelt"],["Tarih","History","Geschichte","Zensunni","Zensunni","Zensunni","Göçler","Migrations","Wanderungen"],["Eğitim","Training","Ausbildung","Bene Gesserit","Bene Gesserit","Bene Gesserit","Eğitim merkezi","Training centre","Ausbildungszentrum"],["Ulaşım","Transport","Verkehr","Uzay Loncası","Spacing Guild","Raumfahrergilde","Stratejik bağlantı","Strategic link","Strategische Verbindung"],["Deniz ürünleri","Marine products","Meeresprodukte","Buzzell","Buzzell","Buzzell","Soostone","Soostones","Soostones"],["Tarih","History","Geschichte","Düşünen makineler","Thinking machines","Denkende Maschinen","Genişletilmiş romanlar","Expanded novels","Erweiterte Romane"]][i];return <button type="button" key={name} data-selected={tip?.id==="planet"+i} className={s.planetCardNew} style={{backgroundImage:planetBackground(name,i)}} {...bind({id:"planet"+i,name,summary:bio,body:planetDetails[i],fields:[[t("Öne çıkan","Focus","Schwerpunkt"),t(f[0],f[1],f[2])],[t("Bağlantı","Affiliation","Verbindung"),t(f[3],f[4],f[5])],[t("Lore","Lore","Lore"),t(f[6],f[7],f[8])]]})}><strong>{name}</strong>{i>=5&&!duneUploaded.has(name.toLowerCase().replace(/\s+/g,"-"))&&<small>{t("Temsili şema","Illustrative diagram","Symbolische Darstellung")}</small>}</button>})}</div></section>}</>}
 {tip&&typeof document!=="undefined"&&createPortal(<div ref={panel} id={atlasId} role="region" aria-label={tip.name} className={s.floatingLore} style={position} onPointerEnter={cancelClose} onPointerLeave={scheduleClose} onFocus={cancelClose} onBlur={scheduleClose}><button type="button" className={s.closeLore} aria-label={t("Kapat","Close","Schließen")} onClick={dismiss}>×</button><h3>{tip.name}</h3>{tip.summary&&<p>{tip.summary}</p>}{tip.fields&&<dl>{tip.fields.map(([label,value],i)=><div key={label+i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}<p>{tip.body}</p>{tip.href&&<Link href={tip.href}>{people?t("Karakteri keşfet","Explore character","Figur entdecken"):t("İlgili lore içeriğini oku","Read related lore","Passenden Lore-Beitrag lesen")} <ArrowRight size={14}/></Link>}</div>,document.body)}
{!view&&<>
 <RealmGuidePreview locale={locale} rows={rows.filter(r=>r.group===2)} characterLink/>
<div className={s.panelHeading}> <h2>{t("Son gelişmeler","Latest news","Aktuelles")}</h2><a href="#news">{t("Tüm haberler","All news","Alle Nachrichten")} <ArrowRight size={14}/></a></div>
 <div className={s.news}>{news.map(r=><Link href={r.href} key={r.href}><span style={{backgroundImage:"url("+r.image+")"}}/>{r.title}<ArrowRight size={17}/></Link>)}</div>
 <h2>{t("Nereden başlamalıyım?","Where should I start?","Wo fange ich an?")}</h2>
 <div className={s.grid}>{routes.map(([name,body],i)=>{const Icon=[BookOpen,Film,Gamepad2][i];return <button key={name} className={s.route} style={{backgroundImage:"linear-gradient(0deg,#080f1afa,#09121d77 76%),url("+rows[[7,13,16][i]].image+")"}} onClick={()=>jump(i+3)}><Icon/><strong>{name} <ArrowRight size={17}/></strong>{body}</button>})}</div>
</>}
 </div>
}

const referenceMarks:Record<string,[number,number,string]>={
sardaukar:[80,86,"M9 8L14 5L23 7L25 13L21 39L16 67L12 45Z M30 6L35 2L45 5L49 11L43 54L39 84L34 58Z M56 8L63 4L71 8L74 15L68 43L60 69L58 40Z"],
fremen:[67,71,"M61,47L42,47L37,50L34,50L34,66L44,64L51,60L57,54Z M4,47L6,52L12,59L23,65L31,66L31,51L30,50L27,50L23,47Z M34,23L34,47L36,47L42,43L44,39L44,31L40,25Z M28,23L21,29L20,32L20,38L21,41L26,46L31,47L31,23Z M34,4L34,20L37,20L42,23L61,23L57,16L51,10L44,6Z M31,4L23,5L13,10L11,12L6,18L4,23L23,23L27,20L30,20L31,19Z"],
bene:[104,87,"M52,39L54,42L54,45L51,49L49,47L48,43L49,41Z M60,46L60,42L61,40L69,35L80,35L86,38L91,43L90,46L85,50L77,53L71,53L68,52Z M11,43L16,38L23,35L34,35L38,37L42,41L43,44L38,50L31,53L25,53L16,49Z M11,15L6,25L6,36L9,42L9,45L6,51L6,62L9,69L14,75L19,78L26,79L29,81L32,80L31,78L25,79L19,77L16,75L8,66L7,60L6,59L6,54L10,45L19,52L26,53L27,54L35,53L40,51L42,49L47,49L50,53L51,60L52,60L53,52L58,48L65,52L71,53L72,54L76,54L87,50L92,45L94,47L96,52L96,61L94,67L87,75L78,79L71,78L71,80L73,81L74,80L84,78L93,70L97,60L97,54L96,53L95,47L93,44L96,38L97,28L94,19L87,11L80,8L76,8L73,6L71,7L71,9L75,9L77,8L85,11L89,14L93,19L96,26L96,35L94,40L92,42L88,38L80,34L68,34L61,37L59,39L57,39L53,35L52,33L52,28L51,27L50,34L49,36L45,39L34,34L23,34L16,37L10,42L7,37L7,33L6,32L7,24L9,20L16,12L26,8L27,9L31,9L32,7L30,6L26,8L19,9Z"],
mentat:[52,85,"M25,28L29,30L39,41L39,43L26,56L21,52L12,41Z M38,5L37,5L37,6L34,8L10,33L9,33L6,38L6,45L7,48L20,61L20,62L9,73L14,79L16,77L18,75L31,62L43,50L46,44L46,40L43,34L31,22L43,10Z"],
guild:[108,56,"M23,18L26,18L33,21L39,27L39,29L37,32L35,33L33,36L27,39L21,39L17,37L13,31L13,26L14,24L18,20Z M49,28L61,15L69,12L77,12L81,14L87,20L90,27L90,30L87,36L83,39L76,42L69,42L68,41L65,41L56,36Z M100,22L99,19L94,12L83,6L68,6L65,8L62,8L55,12L46,21L45,21L37,13L30,10L18,10L11,14L8,18L6,23L6,32L7,35L12,40L14,40L17,42L29,42L37,38L42,34L49,41L60,47L63,47L68,49L81,49L91,45L96,41L100,33Z"],
emperor:[76,88,"M32,5L23,8L13,16L10,20L9,24L7,27L7,32L5,34L5,37L7,39L8,46L14,56L14,54L12,52L9,45L9,39L10,38L15,38L16,39L23,40L27,44L28,46L28,50L29,51L29,58L30,59L32,81L35,82L35,35L16,35L15,34L12,35L10,33L11,27L13,25L14,22L22,15L32,11L44,11L50,13L52,15L55,16L61,22L66,32L64,35L63,34L60,35L59,34L57,35L41,35L41,82L43,82L44,69L45,68L45,61L46,60L46,54L47,53L47,47L48,44L53,40L60,39L61,38L66,38L67,39L66,46L61,56L64,53L68,45L68,41L71,35L69,33L68,26L64,18L56,10L44,5Z"],
atreides:[98,85,"M55,31L50,31L43,38L43,39L49,45L55,39L52,35Z M87,29L86,29L78,37L76,39L58,57L57,60L57,71L63,65L63,57L66,55L82,38L87,33Z M11,28L11,34L34,57L34,65L40,71L40,58Z M6,6L6,19L24,37L44,57L44,75L48,79L50,79L54,74L54,57L73,38L92,19L92,7L81,17L61,37L48,49Z"],
harkonnen:[74,99,"M38,12L38,49L44,50L49,54L52,60L52,67L51,70L42,78L32,78L23,70L23,67L25,64L8,64L17,67L21,75L25,79L34,84L37,94L39,91L39,88L41,84L43,82L48,80L53,75L55,70L59,66L67,64L67,63L59,61L55,57L53,52L41,42L41,35L40,34L40,28L39,27Z"]
};
function ReferenceMark({name,index}:{name:string;index?:number}){const [w,h,d]=referenceMarks[name];return <svg width="44" height="44" className={index===undefined?undefined:s.houseCrest} data-house={index} viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d={d}/></svg>}
function HouseCrest({index}:{index:number}){return <ReferenceMark name={["atreides","harkonnen","emperor"][index]} index={index}/>}
