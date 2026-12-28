import type {Locale} from "./i18n";
import type {PostSummary} from "./types";

export const contentViews = ["guides", "news", "lore", "class-insights"] as const;
export type ContentView = typeof contentViews[number];
export type CatalogQuery = Record<string, string | string[] | undefined>;

export function isGossip(post: PostSummary) {
  return post.metadata.tags?.includes("Gossip") ?? false;
}

export function contentKind(post: PostSummary): ContentView {
  if (isGossip(post)) return "news";
  if (post.metadata.tags?.includes("Lore")) return "lore";
  if (post.metadata.tags?.includes("Class Insights")) return "class-insights";
  return post.metadata.tags?.includes("News") ? "news" : "guides";
}

export const isNews = (post: PostSummary) => contentKind(post) === "news";
const hasTag = (post: PostSummary, ...names: string[]) => (post.metadata.tags ?? []).some(tag => names.includes(tag.trim().toLowerCase()));
/** Slugs also cover older tag variants. */
const newsTier = (post: PostSummary) =>
  post.slug.startsWith("wow-forever-") || hasTag(post, "forever", "wow forever", "world of warcraft forever") ? 0 :
  hasTag(post, "diablo iv") ? 1 :
  post.slug.startsWith("wow-midnight-") || hasTag(post, "midnight") ? 2 : 3;
const DAY = 86_400_000;
/** News this close to the latest news on the site counts as new. */
export const NEW_NEWS_DAYS = 3;
const published = (post: PostSummary) => Date.parse(post.metadata.date) || 0;
/** Publication date, or the later update date. */
export const lastChanged = (post: PostSummary) => Math.max(published(post), Date.parse(post.metadata.updatedAt || "") || 0);

/**
 * News order shared by the homepage and the catalog: new Forever, new Diablo IV, new Midnight,
 * then everything else by date. "New" is measured from the latest entry in `posts`, not from
 * the clock, so cached pages and the browser always agree.
 */
export function newsOrder(posts: PostSummary[]) {
  const latest = posts.reduce((max, post) => isNews(post) ? Math.max(max, lastChanged(post)) : max, 0);
  const tier = (post: PostSummary) => latest - lastChanged(post) <= NEW_NEWS_DAYS * DAY ? newsTier(post) : 3;
  return (a: PostSummary, b: PostSummary) =>
    tier(a) - tier(b) || lastChanged(b) - lastChanged(a) || published(b) - published(a) || a.slug.localeCompare(b.slug);
}

export const isLore = (post: PostSummary) => contentKind(post) === "lore";
export const isGuide = (post: PostSummary) => contentKind(post) === "guides";

export const contentText = {
  tr: {"class-insights":"Forever İncelemeleri",guides:"Rehberler",news:"Haberler",lore:"Lore",readLore:"Lore’u oku",loreEmpty:"Bu oyun için lore içerikleri hazırlanıyor.",all:"Tüm içerikler",search:"Başlık veya konuda ara…",empty:"Bu filtrelere uygun içerik bulunamadı.",onlyGossip:"Yalnızca Gossip",gossip:"Gossip · Söylenti",notice:"Bu yazı doğrulanmamış iddiaları ve bunlara ilişkin değerlendirmeleri içerir. Resmî açıklamalar ve belirsiz kalan noktalar metinde belirtilmiştir.",readGossip:"İddiaları incele",newsLabel:"Haber",guideLabel:"Rehber",viewLabel:"İçerik türü",reset:"Filtreleri temizle",count:"içerik"},
  en: {"class-insights":"Forever Class Insights",guides:"Guides",news:"News",lore:"Lore",readLore:"Read lore",loreEmpty:"Lore articles for this game are in the works.",all:"All content",search:"Search titles or topics…",empty:"No content matches these filters.",onlyGossip:"Gossip only",gossip:"Gossip · Rumor",notice:"This article discusses unconfirmed claims and our assessment of them. Official statements and unresolved details are identified in the text.",readGossip:"Explore the claims",newsLabel:"News",guideLabel:"Guide",viewLabel:"Content type",reset:"Clear filters",count:"articles"},
  de: {"class-insights":"Forever-Klassenanalysen",guides:"Guides",news:"News",lore:"Hintergrundgeschichte",readLore:"Lore entdecken",loreEmpty:"Hintergrundbeiträge für dieses Spiel sind in Vorbereitung.",all:"Alle Inhalte",search:"Titel oder Themen suchen…",empty:"Keine Inhalte entsprechen diesen Filtern.",onlyGossip:"Nur Gerüchte",gossip:"Gerücht",notice:"Dieser Beitrag behandelt unbestätigte Behauptungen und unsere Einschätzung dazu. Offizielle Aussagen und offene Fragen sind im Text gekennzeichnet.",readGossip:"Gerüchte einordnen",newsLabel:"News",guideLabel:"Guide",viewLabel:"Inhaltstyp",reset:"Filter zurücksetzen",count:"Beiträge"},
} as const;

export function contentLabel(post: PostSummary, locale: Locale) {
  const text = contentText[locale];
  return isGossip(post) ? text.gossip : isLore(post) ? text.lore : isNews(post) ? text.newsLabel : contentKind(post) === "class-insights" ? text["class-insights"] : text.guideLabel;
}

export function catalogQueryString(query: CatalogQuery = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    for (const entry of Array.isArray(value) ? value : value === undefined ? [] : [value]) params.append(key, entry);
  }
  return params.toString();
}

/** Open a populated shelf by default while honoring an explicit view. */
export function catalogView(posts: PostSummary[], params: URLSearchParams): ContentView {
  const requested = params.get("view");
  if (contentViews.some(view => view === requested)) return requested as ContentView;
  if (params.get("gossip") === "1") return "news";
  return contentViews.find(view => posts.some(post => contentKind(post) === view)) ?? "guides";
}

export function contentInView(posts: PostSummary[], view: ContentView, gossipOnly = false) {
  return posts.filter(post => contentKind(post) === view && (view !== "news" || !gossipOnly || isGossip(post)));
}

/** Analytics is a hub-only tool, never an article category. */
export function hubCatalogView(posts: PostSummary[], params: URLSearchParams, hubId?: string): ContentView | "class-analytics" {
 if ((hubId === "world-of-warcraft" || hubId === "world-of-warcraft-forever") && params.get("view") === "class-analytics") return "class-analytics";
 if(hubId==="world-of-warcraft"&&!params.get("view")&&posts.some(isNews))return "news";
 return catalogView(posts, params);
}
