import Link from "next/link";
import {localizedPath,type Locale} from "@/lib/i18n";
import {faqFor} from "@/lib/forever-faq";

/** Questions players search for, answered at the end of a dungeon, raid or class page. */
export default function PageFaq({page,locale}:{page:string;locale:Locale}){
 const items=faqFor(page,locale);
 if(!items.length)return null;
 return <section id="faq" className="fg-block pf"><h2>{{tr:"Sık sorulan sorular",en:"Frequently asked questions",de:"Häufige Fragen"}[locale]}</h2>
 <div className="pf-list">{items.map(x=><div key={x.question}><h3>{x.question}</h3><p>{x.answer}</p>{x.more&&<p><Link href={localizedPath(locale,"games",x.more.slug)}>{x.more.label}</Link></p>}</div>)}</div></section>;
}
