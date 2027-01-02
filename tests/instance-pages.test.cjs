const test=require('node:test');
const assert=require('node:assert/strict');
const load=require('./load-lib.cjs');
const pages=load('instance-pages');
const {allDungeonDefinitions}=load('forever-dungeons');

test('every dungeon and raid has a page, title and description in three languages',()=>{
 assert.equal(pages.dungeonPages.length,allDungeonDefinitions.length);
 for(const locale of ['tr','en','de'])for(const [kind,slugs] of [['dungeon',pages.dungeonPages.map(d=>d.id)],['raid',pages.raidPages.map(r=>r.slug)]]){
  const titles=new Set();
  for(const slug of slugs){
   const seo=pages.instanceSeo(locale,kind,slug);
   assert.ok(seo.title.length<=70,seo.title);
   assert.ok(seo.description.length>=80&&seo.description.length<=175,slug+' '+seo.description.length);
   assert.ok(!titles.has(seo.title),seo.title);titles.add(seo.title);
   assert.ok(pages.relatedInstances(kind,slug).length>=2,slug);
   assert.ok(pages.relatedInstances(kind,slug).every(r=>r.slug!==slug&&pages.isInstancePage(r.kind,r.slug)));
  }
 }
});
test('old query addresses lead to the new page, unknown ones stay where they are',()=>{
 const old=(path,query)=>pages.legacyInstancePath(path,new URLSearchParams(query));
 assert.equal(old('/oyun/hub/world-of-warcraft-forever','view=dungeon-guides&dungeon=deadmines'),'/oyun/hub/world-of-warcraft-forever/dungeon/deadmines');
 assert.equal(old('/de/spiele/hub/world-of-warcraft','view=raid-guides&raid=onyxias-lair'),'/de/spiele/hub/world-of-warcraft-forever/raid/onyxias-lair');
 assert.equal(old('/en/games/hub/world-of-warcraft-forever','view=dungeon-guides'),undefined);
 assert.equal(old('/en/games/hub/world-of-warcraft-forever','view=dungeon-guides&dungeon=unknown'),undefined);
 assert.equal(old('/en/games/hub/diablo-iv','view=dungeon-guides&dungeon=deadmines'),undefined);
});
test('the old Maraudon part addresses lead to the one Maraudon page',()=>{
 for(const part of ['foulspore','wicked','earth'])for(const base of ['/oyun/hub/','/en/games/hub/','/de/spiele/hub/'])
  assert.equal(pages.mergedInstancePath(base+'world-of-warcraft-forever/dungeon/maraudon-'+part),base+'world-of-warcraft-forever/dungeon/maraudon');
 assert.equal(pages.mergedInstancePath('/oyun/hub/world-of-warcraft-forever/dungeon/maraudon'),undefined);
 assert.equal(pages.mergedInstancePath('/oyun/hub/world-of-warcraft-forever/dungeon/sm-library'),undefined);
 assert.equal(pages.legacyInstancePath('/oyun/hub/world-of-warcraft-forever',new URLSearchParams('view=dungeon-guides&dungeon=maraudon-earth')),'/oyun/hub/world-of-warcraft-forever/dungeon/maraudon');
});
