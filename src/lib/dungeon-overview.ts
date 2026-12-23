import {dungeons} from "./forever-dungeons";
import {wowName} from "./wow-names-de";
import {localizedPath,type Locale} from "./i18n";
const copy={tr:{level:"Seviye",dungeon:"Dungeon / kanat",zone:"Bölge",group:"Oyuncu",type:"Tür",fresh:"Yeni",classic:"Classic"},en:{level:"Level",dungeon:"Dungeon / wing",zone:"Zone",group:"Players",type:"Type",fresh:"New",classic:"Classic"},de:{level:"Stufe",dungeon:"Dungeon / Flügel",zone:"Gebiet",group:"Spieler",type:"Typ",fresh:"Neu",classic:"Classic"}} as const;
export function dungeonOverviewTable(locale:Locale){
 const t=copy[locale],base=localizedPath(locale,"games","hub/world-of-warcraft-forever");
 return ["| "+[t.level,t.dungeon,t.zone,t.group,t.type].join(" | ")+" |","| --- | --- | --- | ---: | --- |",...[...dungeons].sort((a,b)=>a.min-b.min||a.max-b.max).map(d=>"| "+[d.min+"–"+d.max,"["+wowName(d.name,locale)+"]("+base+"?view=dungeon-guides&dungeon="+encodeURIComponent(d.id)+"#articles)",wowName(d.zone,locale),d.group,d.kind==="new"?t.fresh:t.classic].join(" | ")+" |")].join("\n");
}
