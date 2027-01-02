const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = require('./load-lib.cjs');
const {warcraftLoreGuide, warcraftStories, warcraftStorySection} = load('warcraft-stories');
const files = {tr: 'content/oyun', en: 'content/translations/en', de: 'content/translations/de'};

test('old Warcraft realm pages point at sections that exist in the lore guide', async () => {
  const {default: Slugger} = await import('github-slugger');
  for (const [locale, dir] of Object.entries(files)) {
    const text = fs.readFileSync(path.join(__dirname, '..', dir, warcraftLoreGuide + '.md'), 'utf8');
    const slugger = new Slugger();
    const ids = [...text.matchAll(/^#{2,3} (.+)$/gm)].map(match => slugger.slug(match[1]));
    for (const [slug, sections] of Object.entries(warcraftStories)) assert.ok(ids.includes(sections[locale]), `${locale}/${slug}`);
  }
});

test('only the five former stories get a section', () => {
  assert.equal(warcraftStorySection('/en/universes/hub/fantastik/warcraft/film', 'en'), 'where-does-the-warcraft-film-fit');
  assert.equal(warcraftStorySection('/evrenler/hub/fantastik/warcraft', 'tr'), '');
  assert.equal(warcraftStorySection('/evrenler/hub/fantastik/warcraft/constructor', 'tr'), '');
});
