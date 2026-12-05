import Link from "next/link";
import {ChevronRight,Home} from "lucide-react";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {wowEditionForHub,type Hub} from "@/lib/game-hubs";
import {absoluteUrl,serializeJsonLd} from "@/lib/seo";

export type BreadcrumbItem={name:string;path:string;href?:string};
export function gameBreadcrumbs(locale:Locale,hub?:Hub):BreadcrumbItem[]{
 const m=messages[locale],items:BreadcrumbItem[]=[{name:m.home,path:localizedPath(locale)},{name:m.games,path:localizedPath(locale,"games")}];
 if(hub&&wowEditionForHub(hub.id))items.push({name:"World of Warcraft",path:localizedPath(locale,"games","hub/world-of-warcraft")});
 if(hub)items.push({name:hub.name,path:localizedPath(locale,"games","hub/"+hub.id)});
 return items;
}
export default function Breadcrumbs({locale,items,structured=true}:{locale:Locale;items:BreadcrumbItem[];structured?:boolean}){
 const label={tr:"Sayfa konumu",en:"Breadcrumb",de:"Brotkrümelnavigation"}[locale];
 const schema={"@context":"https://schema.org","@type":"BreadcrumbList","@id":absoluteUrl(items[items.length-1].path)+"#breadcrumbs",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,item:absoluteUrl(item.path)}))};
 return <>{structured&&items.length>1&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>}<nav className="dd-breadcrumbs" aria-label={label}><ol>{items.map((item,i)=><li key={item.path+"-"+i}>{i>0&&<ChevronRight className="dd-breadcrumb-separator" size={13} aria-hidden="true"/>}{i===items.length-1?<span aria-current="page">{item.name}</span>:<Link href={item.href??item.path}>{i===0&&<Home size={14} aria-hidden="true"/>}{item.name}</Link>}</li>)}</ol></nav></>;
}
