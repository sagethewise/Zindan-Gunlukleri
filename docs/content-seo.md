# Content dates and search metadata

The shared article templates produce canonical/hreflang links, Open Graph and Twitter cards, NewsArticle or BlogPosting data, and breadcrumbs for TR, EN and DE. The visible author is Dungeon Diaries, the actual editorial organization. Do not invent a personal author, review, rating or credential.

## Frontmatter dates

- `date`: legacy publication date, retained for existing content.
- `publishedAt`: optional explicit publication date; takes precedence over `date`. Keep `date` aligned when adding this field.
- `updatedAt`: optional date of a substantive editorial update. Leave absent for SEO changes, deployments, theme changes and source checks that did not change the article.
- `eventDate`: optional date of the patch or event being discussed. It never replaces the publication or modification date. Explain that date in the visible article.

Use ISO dates (`2026-12-02`) or timestamps with an explicit offset (`2026-12-02T09:50:00+03:00`). Invalid dates, future publication dates and updates earlier than publication are omitted from structured data. Existing publication dates are not rewritten during deployment.

Synchronize substantial updates across the available translations before setting the shared `updatedAt`. A missing translation retains its Turkish canonical, remains noindex and receives no Article structured data. Only existing translations appear in the article sitemap/hreflang set.

## Sitemap and social previews

Article `lastmod` uses a valid `updatedAt`, otherwise its publication date. Do not use build time or the current date for all URLs. Hub/static pages omit `lastmod` when no editorial date is known. Intentionally unpublished Build Forge routes remain excluded.

Use a representative `coverImage` for each article; the shared `/social-image` PNG is a brand fallback. The social title, description and image reflect the language of the shared page. No AI-specific text file or special crawler-only article is required.

Run `node --test tests/seo.test.cjs`, the TypeScript check and the production build. Validate published HTML for each language, the XML sitemap and a representative social image after deployment. Search Console and Bing ownership verification/submission are separate account operations; source changes do not establish or claim indexing.

## Language entry behavior

The root URL remains Turkish; `/en` and `/de` retain their own content, canonicals and language alternates. Never redirect a visitor away from an explicit language URL based on their browser language or preference.

On Turkish pages, the browser can show a compact English or German suggestion using the highest-priority supported `navigator.languages` entry. It floats below the header, so article content, layout and SEO metadata stay unchanged. Root layouts must not read request headers or cookies: each language has its own root layout (`src/app/(tr)`, `src/app/en`, `src/app/de`) so pages can be prerendered or cached. Pages without their own full metadata spread `pathMetadata(locale, path)`. A language selection stores a first-party functional preference for one year; dismissing the suggestion suppresses it for 90 days. Both cookies work without analytics, accounts or external requests. Explicit language links continue to work if storage is unavailable.

## Delivery and related reading

Game hubs and the full catalog separate Guides, News and Lore through three visible links. `view=guides|news|lore` selects the shelf. Explicit `Gossip` always belongs to News, including story theories. Otherwise `Lore` takes precedence over the legacy `News` tag; all remaining `News` posts stay in News and other posts are Guides. Existing source tags, article content, slugs and dates stay intact; news reports about fiction can retain NewsArticle structured data while being browsed in Lore. Cards, reader labels and back links use the same shared classification. Only an explicit `Gossip` tag marks a rumor: an upcoming official announcement is still ordinary news. Keep `News` alongside `Gossip` in article metadata for compatible NewsArticle structured data. Use a conditional title and summary, visible localized rumor badge, the shared explanatory note, source links and a dated research context for rumor analysis. Separate the claim, its original evidence and what the publisher has actually announced. Never infer `ClaimReview` markup or a confirmed release event from a rumor.

Catalog search (`q`), game (`game`), order (`sort=oldest`), view and optional `gossip=1` live in the URL. Browser back/forward restores them; explicit entry links open the intended shelf. Canonicals and sitemaps retain the clean page URL. The default opens the first populated shelf in Guides, News, Lore order; an explicit view wins over a leftover Gossip parameter. Visitors can select any shelf; an empty Lore shelf explains that its articles are in preparation. Leaving News clears the Gossip filter. The Gossip filter is shown only in news pools containing a Gossip article. Keep all content available through these links and preserve older article slugs and dates.

Static article cards render on the server. The interactive catalog receives only slugs and metadata, not full article bodies. Build comparison data stays on the server; only the selected guide is passed to the existing interactive comparison. Keep all comparison sources, sections and values intact when updating that data.

Image `sizes` values in `src/lib/image-sizes.ts` match the existing CSS grids. Reader covers load with priority; card images remain lazy. Layout or breakpoint changes should update the corresponding `sizes` values as well.

Related reading favors explicit editorial connections, then shared tags and recency within the same game. Current-season guides stay within their season. Candidates without a translation are omitted on that language's article pages. Maintain `guideConnections` when introducing a series, and link to real existing articles only. A small contextual Everpath link is provided on relevant Forever guides; it must point to an existing tool, not promise unverified data.
