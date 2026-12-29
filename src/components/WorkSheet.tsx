import type {Locale} from "@/lib/i18n";
import type {WorkFacts} from "@/lib/work-facts";
import s from "./WorkSheet.module.css";

/** Facts and short notes that give nothing of the story away, so they always stay outside the spoiler box. */
export default function WorkSheet({data,locale}:{data:WorkFacts|null;locale:Locale}){
 if(!data)return null;
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 return <section className={s.sheet}>
 <h2 id="at-a-glance">{t("Künye","At a glance","Steckbrief")}</h2>
 <dl>{data.facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
 {data.points.length>0&&<><h3>{t("Spoilersız kısa notlar","Good to know, spoiler-free","Gut zu wissen, ohne Spoiler")}</h3>
 <ul>{data.points.map(p=><li key={p}>{p}</li>)}</ul></>}
 </section>;
}
