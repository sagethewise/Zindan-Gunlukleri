import type {Locale} from "@/lib/i18n";
import {editorialUpdate,formatEditorialDate,type EditorialDates} from "@/lib/dune-review-news";

export default function EditorialNewsDates({locale,publishedAt,updatedAt,reader=false}:EditorialDates&{locale:Locale;reader?:boolean}){
 if(!publishedAt)return null;
 const updated=editorialUpdate({publishedAt,updatedAt});
 const t={tr:{published:"Yayınlanma",updated:"Güncelleme",badge:"Güncellendi"},en:{published:"Published",updated:"Updated",badge:"Updated"},de:{published:"Veröffentlicht",updated:"Aktualisierung",badge:"Aktualisiert"}}[locale];
 return <div className="dd-editorial-date-row" style={reader?{borderTop:0,marginTop:12,justifyContent:"flex-start"}:undefined}>
 {updated&&<span className="dd-news-status">{t.badge}</span>}
 <span className="dd-editorial-dates" style={reader?{marginInlineStart:0,justifyContent:"flex-start",fontSize:13}:undefined}>
 <span>{t.published}: <time dateTime={publishedAt}>{formatEditorialDate(publishedAt,locale)}</time></span>
 {updated&&<><span aria-hidden="true">·</span><span>{t.updated}: <time dateTime={updated}>{formatEditorialDate(updated,locale)}</time></span></>}
 </span></div>
}
