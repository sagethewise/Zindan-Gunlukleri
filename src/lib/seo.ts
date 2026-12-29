import type { Metadata } from "next";
import type { Locale } from "./i18n";
import {tagLabel} from "./tag-translations";
import {articleSearchTitle} from "./search-titles";
import type { Post } from "./types";

export const SITE_URL = "https://zindangunlukleri.com";
export const SITE_NAME = "Dungeon Diaries";
export const HOME_TITLE = "Dungeon Diaries – Zindan Günlükleri";
export const BRAND_ICON = "/brand-icon.png";
export const SOCIAL_IMAGE = `${SITE_URL}/social-image`;
const ogLocales: Record<Locale, string> = { tr: "tr_TR", en: "en_GB", de: "de_DE" };

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/** Accept explicit ISO dates only; never manufacture a modification date. */
export function isoContentDate(value: unknown): string | undefined {
  const text = value instanceof Date ? (Number.isNaN(value.getTime()) ? "" : value.toISOString()) : value;
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(text)) return;
  const day = text.slice(0, 10);
  const parsedDay = new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(parsedDay.getTime()) || parsedDay.toISOString().slice(0, 10) !== day || Number.isNaN(Date.parse(text))) return;
  return text;
}

export function articleDates(metadata: { date?: unknown; publishedAt?: unknown; updatedAt?: unknown; eventDate?: unknown }) {
  const candidate = isoContentDate(metadata.publishedAt) ?? isoContentDate(metadata.date);
  const published = candidate && Date.parse(candidate) <= Date.now() ? candidate : undefined;
  const update = isoContentDate(metadata.updatedAt);
  const modified = published && update && Date.parse(update) >= Date.parse(published) && Date.parse(update) <= Date.now() ? update : undefined;
  return { published, modified, event: isoContentDate(metadata.eventDate) };
}

type PageSeo = { title: string; description: string; locale: Locale; path: string; languages?: Record<string, string>; image?: string };

function alternateLanguages(languages: Record<string, string>, path: string) {
  return { ...languages, "x-default": languages.tr ?? path };
}

/** Editorial SEO titles for pages flagged by the December 2 Bing scan.
 * Display titles, social metadata and structured-data headlines remain unchanged. */
const articleSeoTitles: Record<string, Record<Locale, string>> = {
  "bg3-larian-divinity-development-november-2026": {"tr":"Larian’ın yeni Divinity oyunu","en":"Larian’s next Divinity game","de":"Larians neues Divinity"},
  "bg3-pc-gamer-top-100-2026": {"tr":"Baldur’s Gate 3: PC Gamer 2026 birincisi","en":"Baldur’s Gate 3 tops PC Gamer 2026","de":"Baldur’s Gate 3 führt PC-Gamer-Liste 2026 an"},
  "bg3-shadowheart-novel-2027": {"tr":"Shadowheart romanı: 2027’de Shar’ın gölgesi","en":"Shadowheart’s novel: Return to Shar in 2027","de":"Shadowheart-Roman: Rückkehr zu Shar 2027"},
  "diablo-iv-season-16-tyraels-gambit": {"tr":"Diablo IV Sezon 16: Tyrael’s Gambit","en":"Diablo IV Season 16: Tyrael’s Gambit","de":"Diablo IV Saison 16: Tyrael’s Gambit"},
  "diablo-v-forging-the-next-era-blizzcon-2026": {"tr":"Diablo V: Yeni sınıflar ve Westmarch","en":"Diablo V: New classes and Westmarch","de":"Diablo V: Neue Klassen und Westmarch"},
  "diablo4-2-5-0-PTR": {"tr":"Diablo IV 2.5.0 PTR: Sezon 11 değişiklikleri","en":"Diablo IV 2.5.0 PTR: Season 11 changes","de":"Diablo IV 2.5.0 PTR: Änderungen zu Saison 11"},
  "dnd-champions-of-ysgard-november-2026": {"tr":"D&D: Champions of Ysgard, Yukarı Düzlemler","en":"D&D: Champions of Ysgard and the Upper Planes","de":"D&D: Champions of Ysgard und Obere Ebenen"},
  "dnd-herbarium-december-2026": {"tr":"D&D Herbarium: Doğa temalı maceralar","en":"D&D Herbarium: Nature-themed adventures","de":"D&D Herbarium: Naturbezogene Abenteuer"},
  "dnd-warlord-player-pack-december-2026": {"tr":"D&D 5e: Warlord Player Pack","en":"D&D 5e: Warlord Player Pack","de":"D&D 5e: Warlord Player Pack"},
  "dnd-wow-organized-play-november-2026": {"tr":"World of Warcraft, D&D Organized Play’de","en":"World of Warcraft joins D&D Organized Play","de":"World of Warcraft im D&D Organized Play"},
  "druid-lightning-storm-claw-leveling-s16": {"tr":"Diablo IV S16: Lightning Storm Claw Druid Leveling","en":"Diablo IV S16: Lightning Storm Claw Druid Leveling","de":"Gewittersturm und Klaue: Druiden-Leveling, Diablo 4 S16"},
  "eso-december-2026-events-collectibles": {"tr":"ESO Crown Store Aralık 2026 ve New Life Festival","en":"ESO Crown Store December 2026 & New Life Festival","de":"ESO Neujahrsfest 2026 & Kronen-Shop Dezember"},
  "eso-winterhold-season-three-2027": {"tr":"ESO 2027: Winterhold ve Skyrim’in geçmişi","en":"ESO 2027: Winterhold and Skyrim’s past","de":"ESO 2027: Winterhold und Skyrims Vergangenheit"},
  "mtg-arena-november-30-2026-news": {"tr":"MTG Arena: Discord ve Aralık etkinlikleri","en":"MTG Arena: Discord and December events","de":"MTG Arena: Discord und Dezember-Events"},
  "mtg-making-magic-joy-of-others-2026": {"tr":"Making Magic: Çok oyunculu oyun tasarımı","en":"Making Magic: Multiplayer game design","de":"Making Magic: Mehrspieler-Design"},
  "poe2-full-release-death-recap-2026": {"tr":"Path of Exile 2: Tam sürümde Death Recap","en":"Path of Exile 2: Death Recap at full release","de":"Path of Exile 2: Death Recap zum Vollrelease"},
  "sorcerer-static-field-blizzard-leveling-s16": {"tr":"Diablo IV S16: Static Field Blizzard Sorcerer Leveling","en":"Diablo IV S16: Static Field Blizzard Sorcerer Leveling","de":"Statisches Feld: Zauberer-Leveling, Diablo 4 S16"},
  "spiritborn-quill-volley-endgame": {"tr":"Spiritborn Quill Volley: Endgame ve Paragon","en":"Spiritborn Quill Volley: Endgame and Paragon","de":"Stachelsalve (Quill Volley): Endgame und Paragon"},
  "warcraft-2028-2029-roadmap-gossip": {"tr":"Warcraft 2028–2029: RTS ve Arthas RPG söylentileri","en":"Warcraft 2028–2029: RTS and Arthas RPG rumors","de":"Warcraft 2028–2029: RTS- und Arthas-RPG-Gerüchte"},
  "wod-oaths-and-ashes-release-2026": {"tr":"Oaths & Ashes: Berlin’de iki vampir","en":"Oaths & Ashes: Two vampires in Berlin","de":"Oaths & Ashes: Zwei Vampire in Berlin"},
  "wod-tribes-of-gaia-courts-of-the-damned-2026": {"tr":"Tribes of Gaia ve Courts of the Damned: Basılı sürüm","en":"Tribes of Gaia and Courts of the Damned in print","de":"Tribes of Gaia und Courts of the Damned: Print"},
  "wod-vtm-v6-alpha-2-november-2026": {"tr":"Vampire: The Masquerade V6 Alpha 2.0 değişiklikleri","en":"Vampire: The Masquerade V6 Alpha 2.0 changes","de":"Vampire: The Masquerade V6 Alpha 2.0 Änderungen"},
  "wod-wake-in-hate-comic-2026": {"tr":"Wake in Hate #1: Yeni Vampire çizgi romanı","en":"Wake in Hate #1: New Vampire comic","de":"Wake in Hate #1: Neuer Vampire-Comic"},
  "wod-white-wolf-publishing-transition-2027": {"tr":"White Wolf: 2027 yayıncılık geçişi","en":"White Wolf: In-house publishing in 2027","de":"White Wolf: Eigenes Publishing ab 2027"},
  "wow-december-twitch-drop-seafoam-grrgle-2026": {"tr":"WoW Aralık Twitch Drop: Cuddly Seafoam Grrgle","en":"WoW December Twitch Drop: Cuddly Seafoam Grrgle","de":"WoW Dezember-Twitch-Drop: Cuddly Seafoam Grrgle"},
  "wow-forever-al-aketh-rising-2026": {"tr":"WoW Forever: Al’Aketh Rising ve Aonda","en":"WoW Forever: Al’Aketh Rising and Aonda","de":"WoW Forever: Al’Aketh erhebt sich und Aonda"},
  "wow-forever-camping-guide": {"tr":"WoW Forever Camping rehberi: Kamp ve meslekler","en":"WoW Forever Camping guide: Camps and professions","de":"WoW Forever: Lagersystem und Berufe"},
  "wow-forever-crafted-raid-gear-professions-2026": {"tr":"WoW Forever raid ekipmanı üretimi: Tarif ve malzeme","en":"WoW Forever Crafted Raid Gear: Recipes & Materials","de":"WoW Forever: Schlachtzugsausrüstung herstellen"},
  "wow-forever-december-calendar-2026": {"tr":"WoW Forever Aralık 2026 etkinlik takvimi","en":"WoW Forever December 2026 event calendar","de":"WoW Forever: Eventkalender Dezember 2026"},
  "wow-forever-hotfixes-december-1-2026": {"tr":"WoW Forever 1 Aralık: Sağlık ve meslekler","en":"WoW Forever December 1: Health and professions","de":"WoW Forever 1. Dezember: Gesundheit und Berufe"},
  "wow-forever-hotfixes-november-25-2026": {"tr":"WoW Forever 25 Kasım: Sınıf ve keşif düzeltmeleri","en":"WoW Forever November 25: Class and exploration fixes","de":"WoW Forever 25. November: Klassen und Erkundung"},
  "wow-forever-legacy-system-guide": {"tr":"WoW Forever Legacy rehberi: Puanlar ve ödüller","en":"WoW Forever Legacy guide: Points and rewards","de":"WoW Forever: Vermächtnispunkte und Belohnungen"},
  "wow-forever-pouch-violet-dust-december-2026": {"tr":"Pouch of Violet Dust: Kullanım süresi sona eriyor","en":"Pouch of Violet Dust: Usage period ending","de":"Beutel mit violettem Staub: Nutzungszeit endet bald"},
  "wow-forever-ptr-battle-net-2026": {"tr":"WoW Forever PTR, Battle.net’te göründü","en":"WoW Forever PTR appears in Battle.net","de":"WoW Forever ÖTR erscheint im Battle.net-Launcher"},
  "wow-eclipse-worldsoul-saga-forever-december-2026": {"tr":"WoW Eclipse ertelendi: The Last Titan ve Forever","en":"WoW Eclipse delay: The Last Titan and Forever","de":"WoW Eclipse verschoben: The Last Titan und Forever"},
  "wow-midnight-echoes-worldcore-december-2026": {"tr":"WoW Midnight: Echoes of the Worldcore","en":"WoW Midnight: Echoes of the Worldcore","de":"WoW Midnight: Echos des Weltenkerns"},
  "wow-new-executive-producer-ion-hazzikostas-2026": {"tr":"WoW: Ion Hazzikostas yeni executive producer","en":"WoW: Ion Hazzikostas becomes executive producer","de":"WoW: Ion Hazzikostas wird ausführender Produzent"},
};

/** German build titles carry the official and the English skill name, so they
 * outgrow the search title limit. Keep build, class and purpose instead. */
export function germanBuildSearchTitle(title: string): string {
  const [, className, build, purpose] = title.match(/^Diablo IV Saison (?:\d+): (.+?)-Build (.+) – (Endgame|Leveling)/) ?? [];
  if (!build || title.length <= 60) return title;
  const season = title.match(/Saison (\d+)/)![1];
  const options = [build, build.replace(/ \([^)]*\)/g, "")].flatMap(name => [
    `${name}: ${className}-Build ${purpose}, Diablo 4 S${season}`,
    `${name}: ${className}-${purpose}, Diablo 4 S${season}`,
    `${name}: ${className}-${purpose}, Diablo 4`,
  ]);
  return options.find(option => option.length <= 60) ?? title;
}

export function searchTitle(title: string): string {
  const clean = title.replace(/\s+/g, " ").trim();
  if (clean === SITE_NAME || clean === HOME_TITLE) return clean;
  const branded = `${clean} | ${SITE_NAME}`;
  if (branded.length <= 60) return branded;
  if (clean.length <= 60) return clean;
  // A long page name matters more than the world name behind it.
  const world = clean.lastIndexOf(" | ");
  if (world > 0) return searchTitle(clean.slice(0, world));
  // Fallback for future content; editorial overrides are preferred.
  const prefix = clean.slice(0, 59);
  const lastSpace = prefix.lastIndexOf(" ");
  return (lastSpace > 0 ? prefix.slice(0, lastSpace) : prefix) + "…";
}

export function pageMetadata({ title, description, locale, path, languages = {}, image = SOCIAL_IMAGE }: PageSeo): Metadata {
  description = description.replace(/\*\*/g, "");
  const images = [{ url: absoluteUrl(image), alt: title }];
  return {
    title: searchTitle(title),
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path, languages: alternateLanguages(languages, path) },
    robots: { index: process.env.VERCEL_ENV !== "preview", follow: process.env.VERCEL_ENV !== "preview", googleBot: { "max-image-preview": "large" } },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: absoluteUrl(path), locale: ogLocales[locale], alternateLocale: Object.keys(languages).filter(l => l !== locale && l in ogLocales).map(l => ogLocales[l as Locale]), images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function articleMetadata(args: PageSeo & { post: Post; authorPath: string }): Metadata {
  args = { ...args, description: args.description.replace(/\*\*/g, "") };
  const base = pageMetadata({ ...args, image: args.post.metadata.coverImage || SOCIAL_IMAGE });
  const dates = articleDates(args.post.metadata);
  return {
    ...base,
    title: searchTitle(articleSeoTitles[args.post.slug]?.[args.locale] ?? articleSearchTitle(args.post.slug, args.locale, args.title) ?? (args.locale === "de" ? germanBuildSearchTitle(args.title) : args.title)),
    authors: [{ name: SITE_NAME, url: absoluteUrl(args.authorPath) }],
    openGraph: {
      type: "article", siteName: SITE_NAME, title: args.title, description: args.description,
      url: absoluteUrl(args.path), locale: ogLocales[args.locale],
      alternateLocale: Object.keys(args.languages ?? {}).filter(l => l !== args.locale && l in ogLocales).map(l => ogLocales[l as Locale]),
      images: [{ url: absoluteUrl(args.post.metadata.coverImage || SOCIAL_IMAGE), alt: args.title }],
      ...(dates.published ? { publishedTime: dates.published } : {}),
      ...(dates.modified ? { modifiedTime: dates.modified } : {}),
      authors: [absoluteUrl(args.authorPath)],
      section: args.post.metadata.category,
    },
  };
}

export function organizationSchema() {
  return { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, alternateName: "Zindan Günlükleri", logo: absoluteUrl(BRAND_ICON), url: SITE_URL, sameAs: ["https://www.youtube.com/@gg_asli", "https://www.instagram.com/asligungorgiray/"] };
}

export function siteSchema() {
  return { "@context": "https://schema.org", "@graph": [organizationSchema(), { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, alternateName: "Zindan Günlükleri", url: SITE_URL, inLanguage: ["tr", "en", "de"], publisher: { "@id": `${SITE_URL}/#organization` } }] };
}

export function articleSchema({ post, title, description, locale, path, breadcrumbs }: PageSeo & { post: Post; breadcrumbs: { name: string; path: string }[] }) {
  description = description.replace(/\*\*/g, "");
  const url = absoluteUrl(path), dates = articleDates(post.metadata);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": post.metadata.tags?.includes("News") ? "NewsArticle" : "BlogPosting",
        "@id": `${url}#article`, url, headline: title, description, inLanguage: locale,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL }, publisher: { "@id": `${SITE_URL}/#organization` },
        image: [absoluteUrl(post.metadata.coverImage || SOCIAL_IMAGE)],
        articleSection: post.metadata.category,
        ...(post.metadata.tags?.length ? { keywords: [...new Set(post.metadata.tags.map(tag=>tagLabel(tag,locale,post.metadata.tags)))] } : {}),
        ...(dates.published ? { datePublished: dates.published } : {}),
        ...(dates.modified ? { dateModified: dates.modified } : {}),
      },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: breadcrumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: absoluteUrl(crumb.path) })) },
    ],
  };
}

/** JSON-LD is embedded in a script element, so HTML delimiters must be escaped. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function gamesIndexMetadata(locale:Locale): Metadata {
  const paths={tr:"/oyun",en:"/en/games",de:"/de/spiele"};
  const [title,description]={
    tr:["Oyunlar ve RPG rehberleri","WoW Forever, Diablo IV ve Baldur’s Gate 3 için oyun haberlerini, sınıf analizlerini, dungeon ve raid rehberlerini keşfet."],
    en:["Games and RPG guides","Explore WoW Forever, Diablo IV and Baldur’s Gate 3 news, class analysis, dungeon guides and raid strategies."],
    de:["Spiele und RPG-Guides","Entdecke News, Klassenanalysen, Dungeon-Guides und Raidstrategien zu WoW Forever, Diablo IV und Baldur’s Gate 3."]
  }[locale];
  return pageMetadata({locale,title,description,path:paths[locale],languages:paths});
}
