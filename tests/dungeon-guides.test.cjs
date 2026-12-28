const test=require('node:test');
const assert=require('node:assert/strict');
const load=require('./load-lib.cjs');
const {allDungeonDefinitions,dungeons,wingsOf}=load('forever-dungeons');
const {instanceExtra,raidBossNames}=load('instance-extra');
const {getDungeonDetail}=load('dungeon-details');
const {planChains}=load('quest-chain-plan');
const {mergeInstanceQuests}=load('forever/instance-presentation');
const {isChainOnly}=load('forever/instance-quest-scope');
const saved=require('../src/lib/forever/guides/quest-chains.json');
const {dungeonTactics,raidMechanicsBySlug}=load('forever/guides/dungeon-tactics');
const locales=['tr','en','de'];
const extra=(slug,locale='en')=>instanceExtra(slug,getDungeonDetail(slug)?.bosses.map(b=>b.name)??[],locale);

test('a dungeon with wings has a parent page and one page per wing',()=>{
 for(const [parent,count] of [['scarlet-monastery',4],['maraudon',3],['dire-maul',3],['stratholme',2],['blackrock-spire',2]]){
  assert.equal(wingsOf(parent).length,count,parent);
  assert.ok(allDungeonDefinitions.some(d=>d.id===parent),parent);
  assert.ok(!dungeons.some(d=>d.id===parent),parent+' is not listed next to its wings');
 }
});
test('a boss on the way to several wings stands on each of them',()=>{
 for(const id of ['maraudon-foulspore','maraudon-wicked','maraudon-earth'])assert.ok(getDungeonDetail(id).bosses.some(b=>b.name==='Celebras the Cursed'),id);
});
test('every written wing and boss tactic reaches a page',()=>{
 for(const d of dungeonTactics){
  for(const w of d.wings)assert.ok(extra(w.slug).trash,w.slug+' trash');
  const pages=dungeons.filter(x=>x.id===d.slug||wingsOf(d.slug).some(w=>w.id===x.id));
  const shown=new Set(pages.flatMap(p=>Object.values(extra(p.id).roles).map(r=>JSON.stringify(r))));
  for(const b of d.bosses)assert.ok(shown.has(JSON.stringify(b.roles.map(r=>({role:r.role,tip:r.tip[1]})))),d.slug+' '+b.boss);
 }
 for(const [slug,bosses] of Object.entries(raidMechanicsBySlug)){
  const e=instanceExtra(slug,raidBossNames(slug),'de');
  for(const b of bosses){assert.equal(e.mechanics[b.boss].rows.length,b.mechanics.length);assert.equal(e.roles[b.boss].length,4,b.boss)}
 }
});
test('every saved chain is complete and shown on its page',()=>{
 for(const [root,c] of Object.entries(saved.chains)){
  const ids=c.steps.flat();
  assert.ok(ids.includes(+root),root);assert.equal(new Set(ids).size,ids.length,root);
  for(const id of ids)assert.ok(saved.quests[id]?.[0],root+' '+id);
  assert.ok([...Object.values(saved.instances),...Object.values(saved.access)].some(l=>l.includes(+root)),root+' has a page');
 }
 for(const slug of Object.keys(saved.instances)){
  const e=extra(slug),ids=Object.keys(e.chains).map(Number),plan=planChains(ids,e.chains);
  for(const id of ids){
   const p=plan[id],host=p.shownAt??id,steps=e.chains[host].steps;
   assert.ok(p.shownAt===undefined?true:plan[host].shownAt===undefined&&steps[p.step-1].includes(id),slug+' '+id);
   assert.ok(e.chains[id].steps.flat().every(q=>steps.flat().includes(q)),slug+' '+id);
   if(p.shared)assert.deepEqual(e.chains[p.shared.with].steps.slice(0,p.shared.steps).map(s=>[...s].sort()),e.chains[id].steps.slice(0,p.shared.steps).map(s=>[...s].sort()));
  }
 }
});
test('no quest of a parent dungeon is lost between its wings and its own page',()=>{
 const names=(slug)=>mergeInstanceQuests(slug,getDungeonDetail(slug)?.quests??[],extra(slug).instanceQuests.map(q=>({...q,status:'detailed',evidence:'editorial-reference'})));
 for(const parent of ['scarlet-monastery','maraudon','dire-maul','stratholme'])for(const id of saved.instances[parent])
  assert.ok(names(parent).some(q=>q.id===id),parent+' '+id);
 for(const slug of Object.keys(saved.instances).filter(s=>dungeons.some(d=>d.id===s)))for(const q of extra(slug).instanceQuests)
  assert.ok(slug==='city-of-dalaran'||slug==='razorfen-downs'||names(slug).some(x=>x.id===q.id)||isChainOnly(slug,q)&&Object.values(extra(slug).chains).some(c=>c.steps.flat().includes(q.id)),slug+' '+q.id);
});
test('texts exist in all three languages',()=>{
 for(const d of allDungeonDefinitions){
  const all=locales.map(l=>extra(d.id,l));
  for(const e of all){assert.deepEqual(Object.keys(e.chains),Object.keys(all[0].chains));assert.ok(!JSON.stringify(e).includes('undefined'),d.id)}
 }
});
