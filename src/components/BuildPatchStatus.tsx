import type {Locale} from "@/lib/i18n";
import type {PostSummary} from "@/lib/types";

const labels = {
 tr:{published:"İlk yayınlanma",updated:"Son güncelleme",history:"Güncelleme geçmişi",source:"Resmi yama notları",buff:"↑ BUFF",nerf:"↓ NERF",rebalanced:"↕ DENGE",updatedBadge:"GÜNCELLENDİ"},
 en:{published:"First published",updated:"Last updated",history:"Update history",source:"Official patch notes",buff:"↑ BUFF",nerf:"↓ NERF",rebalanced:"↕ REBALANCED",updatedBadge:"UPDATED"},
 de:{published:"Erstveröffentlichung",updated:"Zuletzt aktualisiert",history:"Änderungsverlauf",source:"Offizielle Patchnotes",buff:"↑ BUFF",nerf:"↓ NERF",rebalanced:"↕ BALANCE",updatedBadge:"AKTUALISIERT"}
} as const;
export function isD4Build(post:PostSummary){return post.metadata.category==="Diablo IV" && /-(leveling|endgame)-s\d+$/.test(post.slug)}
export function BuildPatchBadge({post,locale}:{post:PostSummary;locale:Locale}){
 if(!isD4Build(post))return null;
 const latest=post.metadata.patchHistory?.[0];
 if(!latest)return null;
 const cls=latest.kind==="buff"?" dd-tuning-buff":latest.kind==="nerf"?" dd-tuning-nerf":"";
 return <div className="dd-tuning-card-tags"><span className={"dd-tuning-badge"+cls}>{labels[locale][latest.kind]} · {latest.patch}</span></div>;
}
export function BuildPatchHistory({post,locale}:{post:PostSummary;locale:Locale}){
 if(!isD4Build(post))return null;
 const l=labels[locale], format=(date:string)=>new Date(date).toLocaleDateString(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
 const published=post.metadata.publishedAt??post.metadata.date, updated=post.metadata.updatedAt;
 return <section className="my-4 space-y-3" aria-label={l.history}><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm"><span>{l.published}: <time dateTime={published}>{format(published)}</time></span>{updated&&<span>{l.updated}: <time dateTime={updated}>{format(updated)}</time></span>}</div>{!!post.metadata.patchHistory?.length&&<details className="rounded-lg border border-current/20 p-3"><summary className="cursor-pointer font-semibold">{l.history}</summary>{post.metadata.patchHistory.map(entry=><div key={entry.patch+entry.date} className="mt-3 space-y-1"><span className={"dd-tuning-badge"+(entry.kind==="buff"?" dd-tuning-buff":entry.kind==="nerf"?" dd-tuning-nerf":"")}>{l[entry.kind]} · {entry.patch}</span><div className="text-sm"><time dateTime={entry.date}>{format(entry.date)}</time></div><p>{entry.summary[locale]}</p><a className="dd-text-link" href={entry.source} target="_blank" rel="noopener noreferrer">{l.source}</a></div>)}</details>}</section>;
}
