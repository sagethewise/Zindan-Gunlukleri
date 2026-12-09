import {BuildPatchBadge} from "./BuildPatchStatus";
import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {localizedPath,type Locale} from "@/lib/i18n";
import {designText,hubForGuide} from "@/lib/game-hubs";
import type {PostSummary} from "@/lib/types";
import {contentLabel,contentText,isGossip,isLore,isNews} from "@/lib/content-kind";
import {tagLabel} from "@/lib/tag-translations";
import {guideTranslation} from "@/lib/guide-translations";
import {GUIDE_CARD_SIZES} from "@/lib/image-sizes";

export default function GuideCards({posts,locale,imageSizes=GUIDE_CARD_SIZES}:{posts:PostSummary[];locale:Locale;imageSizes?:string}){
 const d=designText[locale];
 return <div className="dd-guide-grid">{posts.map(p=>{const t=guideTranslation(p,locale),hub=hubForGuide(p.slug);return <Link key={p.slug} href={localizedPath(locale,"games",p.slug)} className="dd-guide-card group"><div className={"dd-guide-image"+(p.slug==="bg3-shadowheart-novel-2027"?" dd-shadowheart-cover":p.metadata.coverImage==="/images/wow-world-map.webp"?" dd-azeroth-cover":p.metadata.coverImage==="/images/wow-midnight-logo.webp"?" dd-midnight-cover":p.metadata.coverImage==="/images/poe2-death-recap.webp"?" dd-poe-news-cover":"")}>{p.metadata.coverImage?<Image src={p.metadata.coverImage} alt={t.title} fill sizes={imageSizes} className="object-cover group-hover:scale-105 transition-transform duration-500"/>:<div className="dd-image-fallback">DD</div>}<span className={"dd-overlay-tag"+(isGossip(p)?" dd-gossip-badge":"")}>{p.slug==="dnd-wow-organized-play-november-2026"?"D&D × WoW":hub?.name??d.guideLabel}{(isNews(p)||isLore(p))&&" · "+contentLabel(p,locale)}</span></div><div className="dd-guide-info"><span className="dd-kicker">{new Date(p.metadata.date).toLocaleDateString(locale,{year:"numeric",month:"short",day:"numeric"})}</span><h3>{t.title}</h3><BuildPatchBadge post={p} locale={locale}/>{p.slug==="wow-forever-class-tuning-december-4-7-2026"&&<div className="dd-tuning-card-tags"><span className="dd-tuning-badge dd-tuning-nerf">↓ NERF</span><span className="dd-tuning-badge dd-tuning-buff">↑ BUFF</span></div>}{(()=>{const tags=Array.from(new Set(p.metadata.tags??[])).filter(tag=>(p.metadata.tags?.includes("Season 16")&&["Season 16","Barbarian","Druid","Leveling","Endgame","S Tier"].includes(tag))||(p.metadata.tags?.includes("News")&&["Forever","Midnight","WoW","PoE 2","1.0","MTG Arena","Formats","Ranked","Making Magic","RPG","Divinity","Warlord","DDB Drops","Upcoming","V6","Video Game","Comics","Sourcebooks","White Wolf","ESO","Skyrim","Season Two","Diablo V","Announcement","Classes","Gameplay","Season 16"].includes(tag)));return tags.length>0?<div className="dd-guide-tags">{tags.map(tag=><span key={tag}>{tagLabel(tag,locale)}</span>)}</div>:null})()}<p>{t.summary.replace(/\*\*/g,"")}</p><span className="dd-text-link">{isGossip(p)?contentText[locale].readGossip:isLore(p)?contentText[locale].readLore:isNews(p)?({tr:"Haberi oku",en:"Read news",de:"Nachricht lesen"}[locale]):d.read} <ArrowUpRight size={15}/></span></div></Link>})}</div>
}
