import Link from "next/link";
import type {Locale} from "@/lib/i18n";
import s from "./AllPages.module.css";

/** A–Z list of every page in a hub. Tabs and pagers only render part of the links, so search engines need this list. */
export default function AllPages({locale,items}:{locale:Locale;items:{href:string;title:string}[]}){
 const list=Array.from(new Map(items.map(i=>[i.href,i] as const)).values()).sort((a,b)=>a.title.localeCompare(b.title,locale));
 if(!list.length)return null;
 return <details className={s.box}>
 <summary>{{tr:"Tüm sayfalar (A–Z)",en:"All pages (A–Z)",de:"Alle Seiten (A–Z)"}[locale]}<span>{list.length}</span></summary>
 <ul>{list.map(i=><li key={i.href}><Link href={i.href} prefetch={false}>{i.title}</Link></li>)}</ul>
 </details>;
}
