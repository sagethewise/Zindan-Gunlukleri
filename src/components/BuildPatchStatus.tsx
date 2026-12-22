import type {Locale} from "@/lib/i18n";
import type {PostSummary} from "@/lib/types";

const labels = {
 tr:{history:"Güncelleme geçmişi",source:"Resmi yama notları",buff:"↑ BUFF",nerf:"↓ NERF",rebalanced:"↕ DENGE",updatedBadge:"GÜNCELLENDİ"},
 en:{history:"Update history",source:"Official patch notes",buff:"↑ BUFF",nerf:"↓ NERF",rebalanced:"↕ REBALANCED",updatedBadge:"UPDATED"},
 de:{history:"Änderungsverlauf",source:"Offizielle Patchnotes",buff:"↑ BUFF",nerf:"↓ NERF",rebalanced:"↕ BALANCE",updatedBadge:"AKTUALISIERT"}
} as const;
export function isD4Build(post:PostSummary){return post.metadata.category==="Diablo IV" && /-(leveling|endgame)-s\d+$/.test(post.slug)}
export function BuildPatchBadge({post,locale}:{post:PostSummary;locale:Locale}){
 if(!isD4Build(post))return null;
 const latest=post.metadata.patchHistory?.[0];
 if(!latest)return null;
 const cls=latest.kind==="buff"?" dd-tuning-buff":latest.kind==="nerf"?" dd-tuning-nerf":"";
 return <div className="dd-tuning-card-tags"><span className={"dd-tuning-badge"+cls}>{labels[locale][latest.kind]} · {latest.patch}</span></div>;
}
/** Patch-by-patch changes, always open on the guide page. */
export function BuildPatchHistory({post,locale}:{post:PostSummary;locale:Locale}){
 const history=post.metadata.patchHistory;
 if(!history?.length)return null;
 const l=labels[locale], format=(date:string)=>new Date(date).toLocaleDateString(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
 return <section className="hp-history" aria-labelledby="hp-history-title"><h2 id="hp-history-title">{l.history}</h2><ol>{history.map(entry=><li key={entry.patch+entry.date}><div className="hp-history-meta"><span className={"dd-tuning-badge"+(entry.kind==="buff"?" dd-tuning-buff":entry.kind==="nerf"?" dd-tuning-nerf":"")}>{l[entry.kind]} · {entry.patch}</span><time dateTime={entry.date}>{format(entry.date)}</time></div><p>{entry.summary[locale]} <a className="dd-text-link" href={entry.source} target="_blank" rel="noopener noreferrer">{l.source} ↗</a></p></li>)}</ol></section>;
}
