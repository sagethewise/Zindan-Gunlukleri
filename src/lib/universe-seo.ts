import type {Locale} from "./i18n";

const pick=(locale:Locale,tr:string,en:string,de:string)=>({tr,en,de})[locale];
type Seo={title:string;description:string};

/** Characters readers look for most get their own wording. */
const featured:Record<string,Record<Locale,Seo>>={
 "dune/stilgar":{
  tr:{title:"Stilgar kimdir? Dune’daki rolü, oyuncusu ve sonu",description:"Stilgar, Dune’da Sietch Tabr’ın naibi ve Fremenlerin deneyimli lideri. Filmde Javier Bardem oynuyor. Paul’le bağı ve Part Three’deki sonu, gizlenmiş spoiler’larla."},
  en:{title:"Who is Stilgar in Dune? Role, actor and fate",description:"Stilgar is the Naib of Sietch Tabr and a veteran Fremen leader, played by Javier Bardem. His bond with Paul and his fate in Part Three, with spoilers hidden."},
  de:{title:"Stilgar in Dune: Rolle, Schauspieler und Schicksal",description:"Stilgar ist der Naib von Sietch Tabr und ein erfahrener Anführer der Fremen, gespielt von Javier Bardem. Sein Band zu Paul und sein Schicksal in Teil 3, Spoiler verdeckt."},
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
