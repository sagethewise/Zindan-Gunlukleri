const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const locales=[['content/oyun/','Sık sorulan sorular','/oyun/'],['content/translations/en/','Frequently asked questions','/en/games/'],['content/translations/de/','Häufige Fragen','/de/spiele/']];
const guides=['barbarian-whirlwind-endgame','barbarian-whirlwind-leveling','sorcerer-static-field-blizzard-leveling','rogue-dance-of-knives-leveling','druid-leap-trample-endgame','warlock-blazing-scream-leveling','necromancer-minion-leveling','spiritborn-stinger-leveling'];
const questions=(slug,[dir,heading])=>{const text=fs.readFileSync(dir+slug+'-s16.md','utf8'),parts=text.split('## '+heading+'\n');assert.equal(parts.length,2,dir+slug);
 return parts[1].split(/\n## /)[0].split('\n### ').slice(1).map(x=>{const [q,a]=x.trim().split('\n\n');return {q,a}})};

test('searched Season 16 builds answer the same number of questions in three languages',()=>{
 for(const slug of guides){const all=locales.map(l=>questions(slug,l));
  assert.ok(all[0].length>=3&&all[0].length<=5,slug);assert.ok(all.every(x=>x.length===all[0].length),slug);
  for(const {q,a} of all.flat()){assert.ok(q.endsWith('?')&&q.length<=90,q);assert.ok(a.length>=80&&a.length<=520,q+' '+a.length);assert.doesNotMatch(q+a,/[—→]|https?:/)}}
});
test('answers link only to guides that exist, in the reader\'s language',()=>{
 for(const slug of guides)for(const l of locales)for(const {a} of questions(slug,l))for(const [,href] of a.matchAll(/\]\(([^)]+)\)/g)){assert.ok(href.startsWith(l[2]),href);assert.ok(fs.existsSync(l[0]+href.slice(l[2].length)+'.md'),href)}
});
