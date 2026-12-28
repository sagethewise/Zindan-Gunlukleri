const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load-lib.cjs');
const { locales, localizedPath, switchLocaleLocation, messages } = load('i18n');
const { guideTranslation } = load('guide-translations');
const { getTranslatedContent } = load('translated-content');
const { tagLabel } = load('tag-translations');
const { timelineData, timelineEvents } = load('universe-timeline');
const posts = load('posts').getAllPostsByType('oyun');
// Guides plus the pages under /oyun that have a route of their own.
const slugs = new Set([...posts.map(p => p.slug), 'wow-forever-analytics']);

test('all articles have localized copy, metadata, tags and matching internal destinations', t => {
  let links = 0;
  for (const post of posts) {
    const originals = new Set();
    for (const locale of locales) {
      const id = locale + '/' + post.slug;
      const body = locale === 'tr' ? post.content : getTranslatedContent(locale, post.slug);
      assert.ok(body?.trim(), id);
      const {title, summary} = guideTranslation(post, locale);
      assert.ok(title?.trim() && summary?.trim(), id);
      for (const tag of post.metadata.tags ?? []) assert.ok(tagLabel(tag,locale).trim(), id);
      const targets = new Set();
      for (const [,url] of body.matchAll(/\]\((?:https?:\/\/(?:www\.)?zindangunlukleri\.com)?(\/[^)\s]+)/g)) {
        const {pathname, search, hash} = new URL(url, 'https://zindangunlukleri.com');
        if (pathname.startsWith('/images/')) continue;
        assert.ok(pathname.startsWith(localizedPath(locale, 'games') + '/'), id + ' ' + url);
        if (!pathname.includes('/hub/')) assert.ok(slugs.has(pathname.split('/').pop()), url);
        const key = switchLocaleLocation(pathname,'tr',search,hash);
        targets.add(key);
        if (locale === 'tr') originals.add(key);
        links++;
      }
      for (const key of originals) assert.ok(targets.has(key), id + ' missing ' + key);
    }
  }
  t.diagnostic(posts.length * locales.length + ' article versions, ' + links + ' links');
});

test('navigation keys and chronology labels are complete in each locale', t => {
  for (const locale of locales) {
    assert.deepEqual(Object.keys(messages[locale]).sort(), Object.keys(messages.tr).sort());
    for (const world of Object.keys(timelineData)) {
      const events = timelineEvents(world,locale);
      for (const {date,title,body} of events) assert.ok(date?.trim() && title.trim() && body.trim(), world);
      for (const [i,row] of timelineData[world].entries()) {
        const labels = row[0].split(' / ');
        if (labels.length > 1) {
          assert.equal(labels.length,3);
          assert.equal(events[i].date,labels[locales.indexOf(locale)]);
        }
      }
    }
  }
  t.diagnostic(Object.values(timelineData).flat().length + ' events');
});

test('translated editions preserve cover attribution links', () => {
  for (const post of posts) {
    for (const [,url] of post.content.matchAll(/^- \[Kapak görseli.*?\]\((https?:\/\/.*)\)$/gm)) {
      for (const locale of ['en','de']) {
        assert.ok(getTranslatedContent(locale,post.slug).includes(url), locale + '/' + post.slug);
      }
    }
  }
});
