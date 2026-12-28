import type {Locale} from "@/lib/i18n";
type Depth={intro:string;screen?:string;questions?:[string,string][];books?:string;story:string[]};
/** Spoiler-free part: who this is and where to watch. */
export function CharacterIntro({depth,locale}:{depth:Depth;locale:Locale}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <><h2>{depth.screen?t("Kısaca kim?","Who is this?","Kurz vorgestellt"):t("Nerede karşımıza çıkıyor?","Where we meet them","Wo die Figur vorkommt")}</h2><p>{depth.intro}</p>
 {depth.screen&&<><h2>{t("Hangi yapımlarda var?","Where to watch","Wo zu sehen?")}</h2><p>{depth.screen}</p></>}
 {depth.questions?.map(([q,a])=><section key={q}><h2>{q}</h2><p>{a}</p></section>)}</>;
}
/** Tells the plot; render only inside a Spoiler. */
export function CharacterStory({depth,locale}:{depth:Depth;locale:Locale}){
 return <>{depth.story.map((p,i)=><p key={i}>{p}</p>)}{depth.books&&<><h2>{{tr:"Kitaplarda ne farklı?",en:"What the books add",de:"Was die Bücher ergänzen"}[locale]}</h2><p>{depth.books}</p></>}</>;
}
