import type {Locale} from "./i18n";
import type {PostSummary} from "./types";

export type ContentView = "guides" | "news";
export type CatalogQuery = Record<string, string | string[] | undefined>;

export function isGossip(post: PostSummary) {
  return post.metadata.tags?.includes("Gossip") ?? false;
}

export function isNews(post: PostSummary) {
  return isGossip(post) || (post.metadata.tags?.includes("News") ?? false);
}

export const contentText = {
  tr: {guides:"Rehberler",news:"Haberler",all:"Tüm içerikler",search:"Başlık veya konuda ara…",empty:"Bu filtrelere uygun içerik bulunamadı.",onlyGossip:"Yalnızca Gossip",gossip:"Gossip · Söylenti",notice:"Bu yazı doğrulanmamış iddiaları ve bunlara ilişkin değerlendirmeleri içerir. Resmî açıklamalar ve belirsiz kalan noktalar metinde belirtilmiştir.",readGossip:"İddiaları incele",newsLabel:"Haber",guideLabel:"Rehber",viewLabel:"İçerik türü",reset:"Filtreleri temizle",count:"içerik"},
  en: {guides:"Guides",news:"News",all:"All content",search:"Search titles or topics…",empty:"No content matches these filters.",onlyGossip:"Gossip only",gossip:"Gossip · Rumor",notice:"This article discusses unconfirmed claims and our assessment of them. Official statements and unresolved details are identified in the text.",readGossip:"Explore the claims",newsLabel:"News",guideLabel:"Guide",viewLabel:"Content type",reset:"Clear filters",count:"articles"},
  de: {guides:"Guides",news:"News",all:"Alle Inhalte",search:"Titel oder Themen suchen…",empty:"Keine Inhalte entsprechen diesen Filtern.",onlyGossip:"Nur Gossip",gossip:"Gossip · Gerücht",notice:"Dieser Beitrag behandelt unbestätigte Behauptungen und unsere Einschätzung dazu. Offizielle Aussagen und offene Fragen sind im Text gekennzeichnet.",readGossip:"Behauptungen prüfen",newsLabel:"News",guideLabel:"Guide",viewLabel:"Inhaltstyp",reset:"Filter zurücksetzen",count:"Beiträge"},
} as const;

export function contentLabel(post: PostSummary, locale: Locale) {
  const text = contentText[locale];
  return isGossip(post) ? text.gossip : isNews(post) ? text.newsLabel : text.guideLabel;
}

export function catalogQueryString(query: CatalogQuery = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    for (const entry of Array.isArray(value) ? value : value === undefined ? [] : [value]) params.append(key, entry);
  }
  return params.toString();
}

/** An empty guide shelf opens the available news shelf by default. */
export function catalogView(posts: PostSummary[], params: URLSearchParams): ContentView {
  if (params.get("gossip") === "1") return "news";
  const requested = params.get("view");
  if (requested === "guides" || requested === "news") return requested;
  return posts.some(post => !isNews(post)) || !posts.length ? "guides" : "news";
}

export function contentInView(posts: PostSummary[], view: ContentView, gossipOnly = false) {
  return posts.filter(post => view === "guides" ? !isNews(post) : isNews(post) && (!gossipOnly || isGossip(post)));
}
