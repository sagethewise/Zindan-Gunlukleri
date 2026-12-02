import type { Metadata } from "next";
import type { Locale } from "./i18n";
import type { Post } from "./types";

export const SITE_URL = "https://zindangunlukleri.com";
export const SITE_NAME = "Dungeon Diaries";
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

export function pageMetadata({ title, description, locale, path, languages = {}, image = SOCIAL_IMAGE }: PageSeo): Metadata {
  description = description.replace(/\*\*/g, "");
  const images = [{ url: absoluteUrl(image), alt: title }];
  return {
    title: title === SITE_NAME ? title : `${title} | ${SITE_NAME}`,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path, languages: alternateLanguages(languages, path) },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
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
  return { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL, sameAs: ["https://www.youtube.com/@gg_asli", "https://www.instagram.com/zindan_gunlukleri/"] };
}

export function siteSchema() {
  return { "@context": "https://schema.org", "@graph": [organizationSchema(), { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: ["tr", "en", "de"], publisher: { "@id": `${SITE_URL}/#organization` } }] };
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
        author: organizationSchema(), publisher: { "@id": `${SITE_URL}/#organization` },
        image: [absoluteUrl(post.metadata.coverImage || SOCIAL_IMAGE)],
        articleSection: post.metadata.category,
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
