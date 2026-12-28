const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = require('./load-lib.cjs');
const kind = load('content-kind');
const posts = load('posts').getAllPostsByType('oyun');
const {hubs} = load('game-hubs');
const gossip = posts.find(p => p.slug === 'warcraft-2028-2029-roadmap-gossip');

test('every published article belongs to exactly one shelf without losing older content', () => {
  const guides = kind.contentInView(posts, 'guides');
  const news = kind.contentInView(posts, 'news');
  const lore = kind.contentInView(posts, 'lore');
  const insights = kind.contentInView(posts, 'class-insights');
  assert.equal(insights.length, 7);
  assert.equal(guides.length + news.length + lore.length + insights.length, posts.length);
  assert.equal(new Set([...guides, ...news, ...lore, ...insights].map(p => p.slug)).size, posts.length);
  assert.ok(lore.some(p => p.slug === 'wow-forever-al-aketh-rising-2026'));
  assert.ok(!news.some(p => p.slug === 'wow-forever-al-aketh-rising-2026'));
  assert.ok(!guides.some(p => p.slug === 'wow-forever-al-aketh-rising-2026'));
  assert.ok(guides.some(p => p.slug === 'barbarian-whirlwind-leveling-s16'));
  assert.ok(news.some(p => p.slug === 'wow-forever-hotfixes-december-1-2026'));
  assert.ok(news.some(p => p.slug === gossip.slug));
  for (const hub of hubs) {
    const pool = posts.filter(p => hub.slugs.includes(p.slug));
    assert.equal(pool.length, hub.slugs.length, `Missing hub content: ${hub.id}`);
    assert.equal(kind.contentViews.reduce((total, view) => total + kind.contentInView(pool, view).length, 0), pool.length);
  }
});

test('only explicit Gossip is a rumor; official future announcements stay ordinary news', () => {
  assert.ok(kind.isGossip(gossip));
  assert.ok(kind.isNews({...gossip, metadata: {...gossip.metadata, tags: ['Gossip']}}));
  assert.deepEqual(kind.contentInView(posts, 'news', true).map(p => p.slug), [gossip.slug]);
  assert.ok(!kind.isGossip(posts.find(p => p.slug === 'diablo-v-spring-2029-announcement')));
  assert.ok(!kind.isGossip(posts.find(p => p.slug === 'wow-forever-ptr-battle-net-2026')));
  assert.ok(!kind.isGossip({slug: 'example', metadata: {}}));
});

test('default shelves handle news-only and lore-only hubs, explicit views and Gossip links', () => {
  assert.equal(kind.catalogView(posts, new URLSearchParams()), 'guides');
  const diabloV = posts.filter(p => hubs.find(h => h.id === 'diablo-v').slugs.includes(p.slug));
  assert.equal(kind.catalogView(diabloV, new URLSearchParams()), 'news');
  assert.equal(kind.catalogView([], new URLSearchParams()), 'guides');
  assert.equal(kind.catalogView(posts, new URLSearchParams('view=news')), 'news');
  assert.equal(kind.catalogView(posts, new URLSearchParams('view=invalid')), 'guides');
  assert.equal(kind.catalogView(posts, new URLSearchParams('view=guides&gossip=1')), 'guides');
  assert.equal(kind.catalogView(posts, new URLSearchParams('gossip=1')), 'news');
  assert.equal(kind.catalogView(posts, new URLSearchParams('view=lore&gossip=1')), 'lore');
  assert.equal(kind.catalogView(kind.contentInView(posts, 'lore'), new URLSearchParams()), 'lore');
  const query = {view: 'news', q: 'Arthas & Azeroth', sort: 'oldest', gossip: '1', utm_source: ['one', 'two'], absent: undefined};
  const roundTrip = new URLSearchParams(kind.catalogQueryString(query));
  assert.equal(roundTrip.get('q'), query.q);
  assert.deepEqual(roundTrip.getAll('utm_source'), query.utm_source);
  assert.equal(roundTrip.has('absent'), false);
});

test('Gossip article has full localized text, sources and ordinary clean canonicals', () => {
  const translate = load('guide-translations').guideTranslation;
  const content = load('translated-content').getTranslatedContent;
  const seo = load('seo');
  for (const locale of ['tr', 'en', 'de']) {
    const body = locale === 'tr' ? gossip.content : content(locale, gossip.slug);
    const t = translate(gossip, locale);
    assert.ok(body && body.includes('2025') && body.includes('2028') && body.includes('2029'));
    assert.match(body, /https:\/\/news\.blizzard\.com/);
    assert.doesNotMatch(body, /pcgamer|icy-veins|reddit/i);
    assert.ok(t.title && t.summary && kind.contentLabel(gossip, locale) === kind.contentText[locale].gossip);
    assert.ok(kind.contentText[locale].notice.length > 80);
    const article = seo.articleSchema({post:gossip,title:t.title,description:t.summary,locale,path:'/example',breadcrumbs:[]})['@graph'][0];
    assert.equal(article['@type'], 'NewsArticle');
    assert.equal(article.dateModified, undefined);
    assert.ok(!('startDate' in article) && !('reviewRating' in article));
  }
});


test('Lore labels and reader destinations agree; Gossip theories remain in News', () => {
  const alAketh = posts.find(p => p.slug === 'wow-forever-al-aketh-rising-2026');
  assert.ok(alAketh.metadata.tags.includes('News') && alAketh.metadata.tags.includes('Lore'));
  assert.equal(kind.contentKind(alAketh), 'lore');
  assert.ok(kind.isLore(alAketh) && !kind.isNews(alAketh) && !kind.isGuide(alAketh));
  for (const locale of ['tr', 'en', 'de']) {
    assert.equal(kind.contentLabel(alAketh, locale), kind.contentText[locale].lore);
    assert.ok(kind.contentText[locale].readLore && kind.contentText[locale].loreEmpty);
  }
  const theory = {...gossip, metadata: {...gossip.metadata, tags: ['News', 'Lore', 'Gossip']}};
  assert.equal(kind.contentKind(theory), 'news');
  assert.ok(!kind.isLore(theory));
  assert.deepEqual(kind.contentInView([theory, alAketh], 'lore', true), [alAketh]);
  assert.deepEqual(kind.contentInView([theory, alAketh], 'news', true), [theory]);
});


test('Class Insights is a distinct localized shelf with complete articles', () => {
  const translate = load('guide-translations').guideTranslation;
  const content = load('translated-content').getTranslatedContent;
  const slugs = ["wow-forever-class-population-december-2026","wow-forever-rogue-mage-warlock-analysis","wow-forever-hunter-level-60-paradox","wow-forever-leveling-class-analysis","wow-forever-casual-class-analysis","wow-forever-hybrid-class-comparison","wow-forever-endgame-class-outlook"];
  assert.equal(kind.catalogView(posts, new URLSearchParams('view=class-insights')), 'class-insights');
  for (const slug of slugs) {
    const post = posts.find(p => p.slug === slug);
    assert.ok(post && kind.contentKind(post) === 'class-insights' && !kind.isNews(post) && !kind.isGuide(post));
    for (const locale of ['tr','en','de']) {
      const body = locale === 'tr' ? post.content : content(locale, slug);
      assert.ok(body && !/aotc|reddit|60\.tools|raider\.io/i.test(body));
      assert.ok(translate(post,locale).summary && kind.contentLabel(post,locale) === kind.contentText[locale]['class-insights']);
    }
  }
});

test('Class Analytics is a WoW-only tool tab, separate from the seven articles', () => {
 const params = new URLSearchParams('view=class-analytics');
 assert.equal(kind.hubCatalogView(posts, params, 'world-of-warcraft'), 'class-analytics');
 assert.equal(kind.hubCatalogView(posts, params, 'diablo-iv'), 'guides');
 assert.equal(kind.hubCatalogView(posts, params), 'guides');
 assert.equal(kind.hubCatalogView(posts, new URLSearchParams('view=class-insights'), 'world-of-warcraft'), 'class-insights');
 assert.equal(kind.contentViews.includes('class-analytics'), false);
 assert.equal(kind.contentInView(posts, 'class-insights').length, 7);
});

test('localized tag labels and locale navigation retain canonical identifiers',()=>{
 const {tagLabel,tagSearchText}=load('tag-translations');const {switchLocaleLocation}=load('i18n');const translate=load('guide-translations').guideTranslation;
 assert.equal(tagLabel('Camping','de'),'Lagersystem');assert.equal(tagLabel('Legacy','de'),'Vermächtnis');assert.equal(tagLabel('Sezon 11','en'),'Season 11');assert.match(tagSearchText(['Guide','Legacy'],'de'),/Leitfaden.*Vermächtnis/);
 assert.equal(switchLocaleLocation('/oyun/hub/world-of-warcraft','de','?view=class-analytics','#articles'),'/de/spiele/hub/world-of-warcraft?view=class-analytics#articles');
 assert.equal(switchLocaleLocation('/de/spiele/wow-forever-analytics','en'),'/en/games/wow-forever-analytics');
 for(const post of posts)for(const locale of ['en','de']){assert.ok(translate(post,locale).title);assert.ok(translate(post,locale).summary,post.slug+' '+locale);}
});

test('December 8 Blizzard news appears in the correct WoW hubs and all three languages', () => {
  const {findHub,hubForGuide} = load('game-hubs');
  const {guideTranslation} = load('guide-translations');
  const {getTranslatedContent} = load('translated-content');
  const expected = [["blizzcon-2028-dates-blizzard-showcase-2027","world-of-warcraft"],["wow-forever-road-to-eternity-blackthorne-december-2026","world-of-warcraft-forever"],["wow-midnight-hotfixes-december-7-2026","world-of-warcraft-retail"]];
  for (const [slug, hubId] of expected) {
    const post = posts.find(p => p.slug === slug);
    assert.ok(post, slug);
    assert.ok(kind.isNews(post), slug);
    assert.ok(findHub('world-of-warcraft').slugs.includes(slug));
    assert.equal(hubForGuide(slug).id, hubId);
    assert.ok(findHub(hubId).slugs.includes(slug));
    for (const edition of ['world-of-warcraft-retail','world-of-warcraft-forever','world-of-warcraft-classic']) {
      assert.equal(findHub(edition).slugs.includes(slug), edition === hubId, slug + ' ' + edition);
    }
    for (const locale of ['tr','en','de']) {
      assert.ok(guideTranslation(post,locale).title);
      assert.ok(guideTranslation(post,locale).summary);
      assert.ok(locale === 'tr' ? post.content : getTranslatedContent(locale,slug));
    }
  }
});

test('Retail lore library uses the lore shelf, correct hub, localized bodies and Blizzard-only references', () => {
  const {findHub,hubForGuide} = load('game-hubs');
  const {guideTranslation} = load('guide-translations');
  const {getTranslatedContent} = load('translated-content');
  for (const [slug,topic] of [
    ['wow-retail-lore-worldsoul-saga','Expansion Stories'],
    ['wow-retail-lore-karesh-ethereals','Short Stories'],
    ['wow-retail-lore-quelthalas-sunwell','Races and Factions']
  ]) {
    const post=posts.find(p=>p.slug===slug);
    assert.ok(post && kind.isLore(post) && !kind.isNews(post));
    assert.ok(post.metadata.tags.includes(topic));
    assert.equal(hubForGuide(slug).id,'world-of-warcraft-retail');
    assert.ok(findHub('world-of-warcraft').slugs.includes(slug));
    assert.ok(!findHub('world-of-warcraft-forever').slugs.includes(slug));
    assert.ok(!findHub('world-of-warcraft-classic').slugs.includes(slug));
    for (const locale of ['tr','en','de']) {
      const body=locale==='tr'?post.content:getTranslatedContent(locale,slug);
      assert.ok(body && body.split(/\s+/).length>500,slug+' '+locale);
      assert.ok(guideTranslation(post,locale).title && guideTranslation(post,locale).summary);
      const links=Array.from(body.matchAll(/https?:\/\/[^\s)]+/g),m=>m[0]);
      assert.ok(links.length>=3);
      assert.ok(links.every(url=>new URL(url).hostname==='news.blizzard.com'),slug+' '+locale);
    }
  }
});

test('Burning Crusade Classic news belongs to the Classic hub and also shows in the main WoW hub', () => {
  const slug = 'wow-burning-crusade-pvp-season-3-end-january-2027';
  const {findHub,hubForGuide} = load('game-hubs');
  const post = posts.find(p => p.slug === slug);
  assert.ok(post && kind.isNews(post));
  assert.equal(hubForGuide(slug).id,'world-of-warcraft-classic');
  for (const id of ['world-of-warcraft','world-of-warcraft-classic']) assert.ok(findHub(id).slugs.includes(slug));
  for (const id of ['world-of-warcraft-retail','world-of-warcraft-forever']) assert.ok(!findHub(id).slugs.includes(slug));
  const related = load('related-guides').relatedGuides(post,posts);
  assert.equal(related.length,3);
  assert.equal(related[0].slug,'wow-burning-crusade-fury-of-the-sunwell-january-2027');
});

test('Eclipse update is a single cross-edition news article with localized coverage', () => {
  const slug = 'wow-eclipse-worldsoul-saga-forever-december-2026';
  const {findHub,hubForGuide} = load('game-hubs');
  const {guideTranslation} = load('guide-translations');
  const {getTranslatedContent} = load('translated-content');
  const post = posts.find(p => p.slug === slug);
  assert.ok(post && kind.isNews(post) && !kind.isGossip(post));
  for (const id of ['world-of-warcraft','world-of-warcraft-retail','world-of-warcraft-forever']) assert.ok(findHub(id).slugs.includes(slug));
  assert.ok(!findHub('world-of-warcraft-classic').slugs.includes(slug));
  assert.equal(hubForGuide(slug).id,'world-of-warcraft');
  for (const locale of ['tr','en','de']) {
    const body = locale === 'tr' ? post.content : getTranslatedContent(locale,slug);
    assert.ok(body.includes('24317870') && body.includes('The Last Titan') && body.includes('Forever'));
    assert.ok(guideTranslation(post,locale).title && guideTranslation(post,locale).summary);
  }
});

test('new Forever, Diablo IV and Midnight news lead in that order; older Forever news does not block newer stories', () => {
  const news = (slug, date, tags = [], updatedAt) => ({slug, metadata: {title: slug, date, updatedAt, tags: ['News', ...tags]}});
  const order = list => list.slice().sort(kind.newsOrder(list)).map(p => p.slug);
  const list = [
    news('wow-burning-crusade-new', '2026-12-28'),
    news('wow-midnight-new', '2026-12-28', ['Midnight']),
    news('diablo-iv-updated', '2026-12-13', ['Diablo IV'], '2026-12-27'),
    news('wow-forever-old', '2026-12-23', ['WoW Forever']),
  ];
  assert.deepEqual(order(list), ['diablo-iv-updated', 'wow-midnight-new', 'wow-burning-crusade-new', 'wow-forever-old']);
  assert.equal(order([...list, news('wow-forever-new', '2026-12-26')])[0], 'wow-forever-new');
});
