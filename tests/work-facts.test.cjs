const test=require('node:test');
const assert=require('node:assert/strict');
const load=require('./load-lib.cjs');
const {workFacts,arcFacts,workFactPages,workSummary}=load('work-facts');
const {isSpoiler}=load('spoilers');

test('every fact sheet is complete and different in each language',()=>{
 assert.ok(workFactPages.length>=60);
 const seen=new Set();
 for(const page of workFactPages){const [world,slug]=page.split('/');
  for(const locale of ['tr','en','de']){const {facts,points}=workFacts(world,slug,locale);
   assert.ok(facts.length>=4&&facts.length<=8,page+' '+facts.length);assert.ok(points.length>=3&&points.length<=5,page);
   for(const [label,value] of facts)assert.ok(label&&value&&!/undefined|Invalid/.test(value),page+' '+label);
   for(const point of points){assert.ok(point.length>=30&&point.length<=200,page+' '+point.length+' '+point);assert.doesNotMatch(point,/[—→]|https?:/);assert.ok(!seen.has(point),point);seen.add(point)}
   assert.ok(workSummary(world,slug,locale).length<=400)}
  if(['frieren','black-clover','delicious-in-dungeon'].includes(world))assert.doesNotMatch(JSON.stringify(workFacts(world,slug,'tr')),/\bdizi|çizgi film/i);
 }
});
test('episode groups count their episodes',()=>{
 assert.deepEqual(arcFacts('frieren','29–33','en').facts.at(-1),['Episodes','29–33 (5 in total)']);
 assert.equal(arcFacts('dune','1–2','tr'),null);
 assert.equal(workFacts('dune','unknown','tr'),null);
});
test('pages without story reveals are open, the others stay marked',()=>{
 for(const page of ['dune/prophecy','harry-potter/films','star-wars/andor','frieren/manga'])assert.equal(isSpoiler('/x/'+page),false,page);
 for(const page of ['dune/messiah','harry-potter/cursed-child','star-wars/rebels','star-wars/mando','frieren/season-two','frieren/arc-aura'])assert.equal(isSpoiler('/x/'+page),true,page);
});

test('every world overview has 3-5 spoiler-free notes in each language',()=>{
 const {noteWorlds,worldNotes}=load('world-notes');
 assert.equal(noteWorlds.length,7);
 for(const world of noteWorlds){const all=['tr','en','de'].map(l=>worldNotes(world,l));
  for(const notes of all){assert.ok(notes.length>=3&&notes.length<=5,world);for(const n of notes)assert.ok(n.length>=30&&n.length<=200&&!/[—→]|https?:/.test(n),world+' '+n.length+' '+n)}
  assert.equal(new Set(all.flat()).size,all.flat().length,world);
  if(['frieren','black-clover','delicious-in-dungeon'].includes(world))assert.ok(!/\bdizi|çizgi film/i.test(all[0].join(' ')),world)}
});

test('every game overview has a complete, spoiler-free sheet in each language',()=>{
 const {sheets,gameSheet}=load('game-sheets'),{allHubs}=load('game-hubs');
 assert.deepEqual(Object.keys(sheets).sort(),allHubs.map(h=>h.id).sort());
 for(const {id} of allHubs){const seen=new Set();
  for(const locale of ['tr','en','de']){const {heading,facts,notes,intro}=gameSheet(id,locale);
   assert.ok(heading,id);assert.equal(facts.length,6,id);assert.equal(notes.length,4,id);assert.equal(intro.length,2,id);
   for(const [label,value] of facts)assert.ok(label&&value&&value.length<=90,id+' '+value);
   for(const n of notes)assert.ok(n.length>=30&&n.length<=200,id+' '+n.length+' '+n);
   for(const p of intro)assert.ok(p.length>=250&&p.length<=620,id+' '+locale+' '+p.length);
   assert.doesNotMatch(intro[0][0],/[ÇŞÖÜİĞ]/);
   for(const s of [...notes,...intro]){assert.doesNotMatch(s,/[—→]|https?:/);assert.ok(!seen.has(s),s);seen.add(s)}}}
 assert.equal(gameSheet('unknown','tr'),null);
});
