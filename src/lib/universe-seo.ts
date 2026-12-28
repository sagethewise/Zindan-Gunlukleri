import type {Locale} from "./i18n";

const pick=(locale:Locale,tr:string,en:string,de:string)=>({tr,en,de})[locale];
type Seo={title:string;description:string};

/** Characters readers look for most get their own wording. */
const featured:Record<string,Record<Locale,Seo>>={
 "dune/spice":{
  tr:{title:"Dune’daki baharat (melanj) nedir, ne işe yarar?",description:"Melanj ömrü uzatır, gözleri maviye boyar ve uzay yolculuğunu mümkün kılar. Nasıl oluşur, nasıl toplanır, neden bu kadar değerli? Kitap ve film farklarıyla."},
  en:{title:"What is the spice in Dune? Melange explained",description:"Melange prolongs life, turns eyes blue and makes space travel possible. How it forms, how it is harvested, why it is so valuable, and book versus film."},
  de:{title:"Was ist das Gewürz in Dune? Melange erklärt",description:"Melange verlängert das Leben, färbt die Augen blau und macht Raumfahrt möglich. Wie das Gewürz entsteht, geerntet wird und warum es so wertvoll ist."}},
 "dune/stilgar":{
  tr:{title:"Stilgar kimdir? Dune’daki rolü, oyuncusu ve sonu",description:"Stilgar, Dune’da Sietch Tabr’ın naibi ve Fremenlerin deneyimli lideri. Filmde Javier Bardem oynuyor. Paul’le bağı ve Part Three’deki sonu, gizlenmiş spoiler’larla."},
  en:{title:"Who is Stilgar in Dune? Role, actor and fate",description:"Stilgar is the Naib of Sietch Tabr and a veteran Fremen leader, played by Javier Bardem. His bond with Paul and his fate in Part Three, with spoilers hidden."},
  de:{title:"Stilgar in Dune: Rolle, Schauspieler und Schicksal",description:"Stilgar ist der Naib von Sietch Tabr und ein erfahrener Anführer der Fremen, gespielt von Javier Bardem. Sein Band zu Paul und sein Schicksal in Teil 3, Spoiler verdeckt."},
 },
 "dune/vladimir-harkonnen":{
  tr:{title:"Baron Harkonnen kimdir? Nasıl uçuyor ve kim oynuyor?",description:"Dune’un kötüsü Baron Harkonnen: neden havada durduğu, Atreides ile düşmanlığı, yeğenleri ve oyuncuları. Kitap farkları ve sonu gizli spoiler kutularında."},
  en:{title:"Who is Baron Harkonnen in Dune? Why he floats, actors",description:"Baron Harkonnen, the villain of Dune: how he floats, why he hates the Atreides, his nephews and actors. Book differences and his fate are behind spoilers."},
  de:{title:"Baron Harkonnen in Dune: Warum er schwebt, Schauspieler",description:"Baron Harkonnen, der Schurke in Dune: warum er schwebt, seine Fehde mit den Atreides, Neffen und Schauspieler. Buchunterschiede und Ende als Spoiler verdeckt."},
 },
 "dune/leto-atreides":{
  tr:{title:"Dük Leto Atreides kimdir? Paul’ün babası ve oyuncusu",description:"Dük Leto neden Jessica ile evlenmedi, tuzağı bildiği hâlde neden Arrakis’e gitti? Oyuncuları, kitap ve film farkları. Sonu gizli spoiler kutusunda."},
  en:{title:"Who is Duke Leto Atreides in Dune? Role and actors",description:"Why Duke Leto never married Jessica and went to Arrakis despite the trap, who plays him and how book and film differ. His fate is behind a spoiler."},
  de:{title:"Herzog Leto Atreides in Dune: Rolle und Schauspieler",description:"Warum Herzog Leto Jessica nie heiratete und trotz der Falle nach Arrakis ging, wer ihn spielt und was Buch und Film trennt. Sein Ende ist verdeckt."},
 },
 "dune/feyd-rautha":{
  tr:{title:"Feyd-Rautha kimdir? Dune’daki rolü ve oyuncuları",description:"Baron Harkonnen’in varisi Feyd-Rautha: Austin Butler ve Sting, Rabban’dan farkı, Bene Gesserit planı ve siyah beyaz Giedi Prime. Spoiler’lar gizli."},
  en:{title:"Who is Feyd-Rautha in Dune? Role, actors and family",description:"Feyd-Rautha, heir to Baron Harkonnen: played by Austin Butler and Sting, how he differs from Rabban, the Bene Gesserit plan and more. Spoilers hidden."},
  de:{title:"Feyd-Rautha in Dune: Rolle, Schauspieler und Familie",description:"Feyd-Rautha, Erbe von Baron Harkonnen: gespielt von Austin Butler und Sting, der Unterschied zu Rabban und der Plan der Bene Gesserit. Spoiler verdeckt."},
 },
 "black-clover/character-mereoleona":{
  tr:{title:"Mereoleona Vermillion kimdir? Gücü ve büyüsü",description:"Black Clover’ın Taçsız Dişi Aslanı Mereoleona: ateş büyüsü, Mana Zone, ailesi, ilk göründüğü arklar ve seslendirenler. Hikâyesi gizli spoiler kutusunda."},
  en:{title:"Mereoleona Vermillion in Black Clover: Magic and power",description:"Mereoleona, the Uncrowned Lioness of Black Clover: fire magic, Mana Zone, family, anime appearances and voice actors. Her story is behind spoilers."},
  de:{title:"Mereoleona Vermillion in Black Clover: Magie und Stärke",description:"Mereoleona, die ungekrönte Löwin aus Black Clover: Feuermagie, Mana Zone, Familie, Auftritte im Anime und Stimmen. Ihre Geschichte ist verdeckt."},
 },
 "black-clover/character-lucifero":{
  tr:{title:"Lucifero kimdir? Black Clover’ın Şeytan Kralı",description:"Black Clover’da Lucifero: yerçekimi büyüsü, Dante ile bağı, animede hangi bölümlerde göründüğü ve gücü. Savaşın sonu gizli spoiler kutusunda."},
  en:{title:"Who is Lucifero in Black Clover? King of Devils",description:"Lucifero in Black Clover: gravity magic, his link to Dante, the episodes he appears in and how strong he is. The outcome of the battle is behind spoilers."},
  de:{title:"Lucifero in Black Clover: Der König der Teufel",description:"Lucifero in Black Clover: Schwerkraftmagie, seine Verbindung zu Dante, seine Folgen im Anime und seine Stärke. Der Ausgang des Kampfes ist verdeckt."},
 },
 "black-clover/character-yuno":{
  tr:{title:"Yuno kimdir? Black Clover’daki büyüsü ve gücü",description:"Asta’nın rakibi Yuno: rüzgâr büyüsü, dört yapraklı grimoire, Sylph, Altın Şafak ve seslendirenler. Ailesi ve ikinci grimoire’ı gizli spoiler kutusunda."},
  en:{title:"Who is Yuno in Black Clover? Magic, spirit and rank",description:"Yuno, Asta’s rival: wind magic, the four-leaf grimoire, Sylph, the Golden Dawn and voice actors. His family and second grimoire are behind spoilers."},
  de:{title:"Yuno in Black Clover: Magie, Geist und Rang",description:"Yuno, Astas Rivale: Windmagie, vierblättriges Grimoire, Sylph, Goldene Morgendämmerung und Stimmen. Familie und zweites Grimoire sind verdeckt."},
 },
};

/** Search title and description of a character page. Only the spoiler-free summary is used. */
export function characterSeo({world,slug,name,worldName,summary,locale,actor}:{world:string;slug:string;name:string;worldName:string;summary:string;locale:Locale;actor?:string}):Seo{
 const own=featured[world+"/"+slug]?.[locale];
 if(own)return own;
 const long=name+" ("+worldName+"): "+(actor?pick(locale,"Rolü, oyuncusu ve hikâyesi","Role, actor and story","Rolle, Schauspieler und Geschichte"):pick(locale,"Hikâyesi ve bağlantıları","Story and connections","Geschichte und Beziehungen"));
 const played=actor?pick(locale," Ekranda "+actor+" canlandırıyor."," Played on screen by "+actor+"."," Dargestellt von "+actor+"."):"";
 return {
  title:long.length<=60?long:name+" | "+worldName,
  description:name+": "+summary+played+" "+pick(locale,"Hikâyesi, ilişkileri ve öne çıkan ayrıntılar; spoiler’lar sen açana kadar gizli.","Story, relationships and key details, with spoilers hidden until you open them.","Geschichte, Beziehungen und wichtige Einzelheiten; Spoiler bleiben verdeckt, bis du sie öffnest."),
 };
}

/** Description of a page whose text would give the story away. */
export function spoilerSafeDescription(title:string,worldName:string,locale:Locale):string{
 return title+" · "+worldName+pick(locale,": olaylar, arka plan ve karakterler. Spoiler içeren bölümler sen açana kadar gizli kalır.",": events, background and characters. Spoiler sections stay hidden until you open them.",": Ereignisse, Hintergründe und Figuren. Abschnitte mit Spoilern bleiben verdeckt, bis du sie öffnest.");
}

/** Opening sentences of a text, whole sentences only, for a search description. */
export function leadSentences(text:string,limit=165):string{
 const parts=text.split(/(?<=\p{L}{2}[.!?])\s+(?=\p{Lu})/u);
 let out=parts[0];
 for(const part of parts.slice(1)){if(out.length>=90&&(out+" "+part).length>limit)break;out+=" "+part;}
 return out;
}

/** Hand-written search title and description of a page, where there is one. */
export function featuredSeo(world:string,slug:string,locale:Locale){return featured[world+"/"+slug]?.[locale]}
