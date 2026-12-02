const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const matter = require('gray-matter');

const filename = path.join(__dirname, '../src/lib/seo.ts');
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const runtime = new Module(filename, module);
runtime._compile(compiled, filename);
const seo = runtime.exports;
const post = { slug: 'test-guide', content: 'Example', metadata: { title: 'Example', summary: 'Summary', date: '2026-11-25', category: 'World of Warcraft', coverImage: '/images/wow-forever-cover.webp', tags: [] } };
const args = { post, title: 'Beispiel', description: 'Zusammenfassung', locale: 'de', path: '/de/spiele/test-guide', authorPath: '/de/ueber-uns', languages: { tr: '/oyun/test-guide', de: '/de/spiele/test-guide' }, breadcrumbs: [{ name: 'Startseite', path: '/de' }, { name: 'Beispiel', path: '/de/spiele/test-guide' }] };

test('publication, substantive update and event dates remain independent', () => {
  assert.deepEqual(seo.articleDates({ date: '2026-11-25', publishedAt: '2026-11-26', updatedAt: '2026-11-27', eventDate: '2026-11-20' }), { published: '2026-11-26', modified: '2026-11-27', event: '2026-11-20' });
  assert.equal(seo.articleDates({ date: '2026-11-25' }).modified, undefined);
  assert.equal(seo.articleDates({ date: '2026-11-25', updatedAt: '2026-11-20' }).modified, undefined);
  assert.equal(seo.articleDates({ date: '2026-11-25', updatedAt: '2099-01-01' }).modified, undefined);
  assert.equal(seo.articleDates({ date: '2099-01-01' }).published, undefined);
});

test('malformed and impossible dates cannot become search metadata', () => {
  for (const value of ['2026-02-30', '2026-13-01', 'yesterday', '<script>', '', null]) assert.equal(seo.isoContentDate(value), undefined);
  assert.equal(seo.isoContentDate('2024-02-29'), '2024-02-29');
  assert.equal(seo.isoContentDate('2026-12-01T10:30:00+03:00'), '2026-12-01T10:30:00+03:00');
});

test('localized social cards use the article cover, canonical URL and real author route', () => {
  const metadata = seo.articleMetadata(args);
  assert.equal(metadata.openGraph.type, 'article');
  assert.equal(metadata.openGraph.url, 'https://zindangunlukleri.com/de/spiele/test-guide');
  assert.equal(metadata.openGraph.locale, 'de_DE');
  assert.equal(metadata.openGraph.images[0].url, 'https://zindangunlukleri.com/images/wow-forever-cover.webp');
  assert.equal(metadata.twitter.card, 'summary_large_image');
  assert.equal(metadata.authors[0].url, 'https://zindangunlukleri.com/de/ueber-uns');
  assert.equal(metadata.alternates.languages['x-default'], '/oyun/test-guide');
  assert.equal(metadata.openGraph.modifiedTime, undefined);
  assert.equal(seo.articleMetadata({ ...args, description: '**Visible** summary' }).openGraph.description, 'Visible summary');
});

test('structured data matches news/guide classification and localized breadcrumbs', () => {
  const graph = seo.articleSchema(args)['@graph'];
  assert.equal(graph[0]['@type'], 'BlogPosting');
  assert.equal(graph[0].headline, 'Beispiel');
  assert.equal(graph[0].inLanguage, 'de');
  assert.equal(graph[0].datePublished, '2026-11-25');
  assert.equal(graph[0].dateModified, undefined);
  assert.equal(graph[1].itemListElement[1].item, 'https://zindangunlukleri.com/de/spiele/test-guide');
  assert.deepEqual(graph[1].itemListElement.map(c => c.position), [1, 2]);
  const news = { ...post, metadata: { ...post.metadata, tags: ['News'], updatedAt: '2026-11-26' } };
  const article = seo.articleSchema({ ...args, post: news })['@graph'][0];
  assert.equal(article['@type'], 'NewsArticle');
  assert.equal(article.dateModified, '2026-11-26');
});

test('untrusted article text cannot close the JSON-LD script element', () => {
  const original = { headline: '</script><script>alert(1)</script> & > \u2028 \u2029' };
  const serialized = seo.serializeJsonLd(original);
  assert.doesNotMatch(serialized, /<|>|&|\u2028|\u2029/);
  assert.deepEqual(JSON.parse(serialized), original);
});

test('existing content dates survive normalization; hotfix event dates do not alter publication dates', () => {
  const files = fs.readdirSync(path.join(__dirname, '../content/oyun')).filter(f => f.endsWith('.md'));
  for (const file of files) {
    const data = matter(fs.readFileSync(path.join(__dirname, '../content/oyun', file), 'utf8')).data;
    assert.ok(seo.isoContentDate(data.publishedAt ?? data.date), `Invalid existing publication date: ${file}`);
  }
  const old = matter(fs.readFileSync(path.join(__dirname, '../content/oyun/wow-forever-hotfixes-november-25-2026.md'), 'utf8')).data;
  const current = matter(fs.readFileSync(path.join(__dirname, '../content/oyun/wow-forever-hotfixes-december-1-2026.md'), 'utf8')).data;
  assert.equal(seo.articleDates(old).published, '2026-11-25');
  assert.match(seo.articleDates(current).published, /^2026-12-02/);
  assert.equal(seo.articleDates(current).event, '2026-12-01');
});
