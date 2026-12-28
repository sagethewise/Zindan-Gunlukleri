const {test}=require("node:test"),assert=require("node:assert/strict"),path=require("node:path");
const out=process.env.FOREVER_TEST_OUT;
const {getDungeonDetail}=require(path.join(out,"dungeon-details.js"));
const {mergeInstanceQuests}=require(path.join(out,"forever/instance-presentation.js"));
const {wingQuestNames}=require(path.join(out,"forever/instance-quest-identities.js"));
const wings=require(path.join(out,"forever/instance-wings.json"));
test("each wing exposes separately reviewed quests, not the complete parent list",()=>{
 for(const w of wings.filter(w=>w.wing)){const d=getDungeonDetail(w.slug),p=getDungeonDetail(w.guideSlug);assert.ok(d.quests.length>0,w.slug);assert.ok(d.quests.length<p.quests.length,w.slug);assert.ok(d.quests.every(q=>wingQuestNames(w.slug).includes(q.name)),w.slug);assert.ok(mergeInstanceQuests(w.slug,d.quests,[]).some(q=>q.id>0),w.slug)}
});
test("legacy dungeon cards have verified anchors even when the db instance endpoint is unavailable",()=>{
 for(const slug of ["deadmines","wailing-caverns","shadowfang-keep","gnomeregan","uldaman","blackrock-depths","scholomance"]){const d=getDungeonDetail(slug),rows=mergeInstanceQuests(slug,d.quests,[]);assert.ok(rows.filter(q=>q.id>0).length>=rows.length-1,slug)}
 const kr=mergeInstanceQuests("kroldok-stronghold",getDungeonDetail("kroldok-stronghold").quests,[]);
 assert.ok(kr.some(q=>q.id===94983));assert.ok(!kr.some(q=>[94997,94998].includes(q.id)));
 assert.deepEqual(kr.filter(q=>q.name==="Key Ingredients").map(q=>q.faction).sort(),["Alliance","Horde"]);
});
test("wing pages select their own bosses, not other wings' encounters",()=>{
 for(const w of wings.filter(w=>w.wing)){
  const d=getDungeonDetail(w.slug),p=getDungeonDetail(w.guideSlug);
  assert.ok(d && p,w.slug);
  assert.equal(d.id,w.slug);
  assert.deepEqual(d.bosses,p.bosses.filter(b=>b.wing===w.wing||b.wing==="Shared"),w.slug);
 }
});
test("dungeon guide derives wing from the page identity without a redundant selector",()=>{
 const source=require("node:fs").readFileSync("src/components/StandardDungeonGuide.tsx","utf8");
 assert.match(source,/const wing=dungeonWing\(id\)/);
 assert.doesNotMatch(source,/setWing|<select value=\{wing\}|wingNote/);
});
