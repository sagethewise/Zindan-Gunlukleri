const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const cache = new Map();
function load(name) {
  const filename = path.resolve(__dirname, '../src/lib', name + '.ts');
  if (cache.has(filename)) return cache.get(filename).exports;
  const runtime = new Module(filename, module);
  cache.set(filename, runtime);
  runtime.require = id => id.startsWith('./') ? load(path.relative(path.resolve(__dirname, '../src/lib'), path.resolve(path.dirname(filename), id))) : require(id);
  runtime._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true}}).outputText, filename);
  return runtime.exports;
}
const {relatedGuides, guideConnections, guideTool} = load('related-guides');
const posts = load('posts').getAllPostsByType('oyun');
const find = slug => posts.find(post => post.slug === slug);

test('profession and collection reading stays ahead of unrelated recent news', () => {
  const current = find('wow-forever-camping-guide');
  const newest = {...find('wow-midnight-echoes-worldcore-december-2026'), metadata: {...find('wow-midnight-echoes-worldcore-december-2026').metadata, date: '2099-01-01'}};
  const result = relatedGuides(current, [newest, ...posts, current]);
  assert.equal(result.length, 3);
  assert.equal(result[0].slug, 'wow-forever-crafted-raid-gear-professions-2026');
  assert.ok(result.some(post => post.slug === 'wow-forever-legacy-system-guide'));
  assert.ok(result.every(post => post.slug !== newest.slug && post.slug !== current.slug));
});

test('a current-season build points to its next stage without older builds or duplicate cards', () => {
  const current = find('barbarian-whirlwind-leveling-s16');
  const next = find('barbarian-whirlwind-endgame-s16');
  const result = relatedGuides(current, [next, next, ...posts, current]);
  assert.equal(result[0].slug, next.slug);
  assert.equal(new Set(result.map(post => post.slug)).size, result.length);
  assert.ok(result.every(post => post.metadata.tags.includes('Season 16') && post.slug !== current.slug));
  assert.equal(relatedGuides(current, posts, 0).length, 0);
  assert.equal(relatedGuides(current, [current]).length, 0);
});

test('editorial destinations exist and have full EN/DE translations', () => {
  const translated = load('translated-content').getTranslatedContent;
  for (const [slug, targets] of Object.entries(guideConnections)) {
    assert.ok(find(slug), `Missing source ${slug}`);
    for (const target of targets) {
      assert.ok(find(target), `Missing destination ${target}`);
      for (const locale of ['en', 'de']) assert.ok(translated(locale, target), `Missing ${locale} destination ${target}`);
    }
  }
  for (const locale of ['tr', 'en', 'de']) {
    const tool = guideTool('wow-forever-camping-guide', locale);
    assert.equal(tool.href, 'https://everpath.zindangunlukleri.com/#/professions');
    assert.ok(tool.lead && tool.label);
  }
  assert.equal(guideTool('spiritborn-stinger-leveling-s16', 'tr'), null);
});

test('all published comparisons keep two sources and localized interactive sections', () => {
  const {getBuildComparison} = load('build-comparisons');
  const comparisons = posts.map(post => getBuildComparison(post.slug)).filter(Boolean);
  assert.ok(comparisons.length >= 9);
  for (const guide of comparisons) {
    assert.equal(guide.sources.length, 2);
    assert.ok(guide.sections.length > 0);
    assert.equal(guide.note.length, 3);
    for (const section of guide.sections) {
      assert.equal(section.title.length, 3);
      for (const row of section.rows) assert.equal(row.values.length, guide.sources.length);
    }
  }
  assert.equal(getBuildComparison('wow-forever-camping-guide'), undefined);
});
