# SEO release checklist

1. Merge reviewed changes and wait until Vercel production is READY for the exact checkout commit.
2. Run `node scripts/check-seo.mjs --sample` (or omit --sample for all sitemap URLs).
3. From a clean checkout of the exact live commit, run `node scripts/indexnow.mjs <previous-production-commit>` to review changed article URLs without sending network requests.
4. After confirming the previous production SHA and new release, run the same command with `--submit`. The script checks the public IndexNow key, production sitemap and each URL's publication state. The caller must verify the exact deployed commit first: HTTP 200 alone does not prove new content is live.
5. Review IndexNow submission status in Bing Webmaster Tools. HTTP 200/202 acknowledges receipt, not indexing.

Only changes under content/oyun and content/translations/en or de are discovered by the script. Shared template, metadata-only and image-only updates are not included; do not submit unchanged pages merely because of a deploy. Removing an article or translation is included when the public URL is 404/410 or noindex and absent from the sitemap.

The static verification key is intentionally public; it is not an authentication secret. No public submission endpoint is exposed. The script is manual for now, not a background job or CI hook.
