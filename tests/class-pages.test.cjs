const test=require('node:test');
const assert=require('node:assert/strict');
const load=require('./load-lib.cjs');
const pages=load('class-pages'),{classData}=load('class-data'),{spellNamesDe,spellName}=load('forever/class-names-de');
const {rotations}=load('forever/guides/rotation'),{statPriority}=load('forever/guides/stat-priority'),{talentOrders,stepLevels}=load('forever/guides/talent-order');
/** [tree, name, tier, max rank, [[required talent, ranks]]] from the saved class archive, build 1.60.1.71346. */
const nodes=require('./fixtures/talent-nodes.json');
const locales=['tr','en','de'],keys=Object.entries(pages.classGuides).flatMap(([cls,c])=>c.specs.map(s=>cls+':'+s.key));
const isText=v=>Array.isArray(v)&&v.length===3&&v.every(x=>typeof x==='string');
function texts(value,found=[]){if(isText(value)&&value[0]!==value[1])found.push(value);else if(value&&typeof value==='object')Object.values(value).forEach(v=>texts(v,found));return found}

test('every class page has its own address, title and description in three languages',()=>{
 assert.equal(pages.classRoutes.length,9+28+27);
 for(const locale of locales){const titles=new Set();
  for(const [cls,slug] of [[],...pages.classRoutes]){const seo=pages.classSeo(locale,cls,slug);
   assert.ok(seo.title&&seo.title.length<=70,seo.title);assert.ok(seo.description.length>=80&&seo.description.length<=175,seo.description.length+' '+seo.description);
   assert.ok(!titles.has(seo.title),seo.title);titles.add(seo.title)}}
 assert.equal(pages.classSeo('en','druid','unknown'),undefined);assert.equal(pages.classSeo('en','monk'),undefined);
});
test('the 28 roles all have a rotation, stat priorities and a talent order',()=>{
 for(const data of [rotations,statPriority,talentOrders])assert.deepEqual(Object.keys(data).sort(),[...keys].sort());
});
test('no talent of the saved archive is missing from the trees',()=>{
 for(const [cls,list] of Object.entries(nodes)){const saved=Object.entries(classData[cls].trees).flatMap(([tree,talents])=>talents.map(t=>[tree,t.name,t.tier,t.ranks,t.requires??[]]));
  const sort=rows=>rows.map(r=>JSON.stringify(r)).sort();assert.deepEqual(sort(saved),sort(list),cls)}
 for(const [cls,c] of Object.entries(classData)){assert.ok(c.abilities.length>20&&c.quests.length&&c.trainers.length,cls);for(const t of Object.values(c.trees).flat())assert.ok(t.text.every(Boolean),t.name)}
});
for(const [key,guide] of Object.entries(talentOrders))test(key+' spends 51 points the game would allow, in that order',()=>{
 const tree=nodes[key.split(':')[0]],spent=new Map();
 for(const {talent,ranks} of guide.steps){
  const node=tree.find(n=>n[1]===talent);assert.ok(node,talent);const [name,,tier,max,required]=node;
  assert.ok(tree.filter(n=>n[0]===name&&n[2]<tier).reduce((sum,n)=>sum+(spent.get(n[1])??0),0)>=(tier-1)*5,talent);
  for(const [other,rank] of required)assert.ok((spent.get(other)??0)>=rank,`${talent} needs ${other}`);
  spent.set(talent,(spent.get(talent)??0)+ranks);assert.ok(ranks>0&&spent.get(talent)<=max,talent);
 }
 assert.equal([...spent.values()].reduce((a,b)=>a+b,0),51);assert.equal(stepLevels(guide.steps).at(-1).to,60);
 for(const list of rotations[key].lists)for(const s of list.steps)if(s.spell&&tree.some(n=>n[1]===s.spell))assert.ok(spent.has(s.spell),s.spell);
});
test('German guides use the German ability names',()=>{
 // Words that are also names of people or part of a longer name without a known German form.
 const keep=/Rend\b|für Furor|Vicious|Soul Rip|Heaven's Wrath|Mass Insect Swarm|Berserker Charge|Rushing Charge|Sundering Cleave|Sweeping Slam|Shadow Wrath|Unsealed Wrath|Furious Precision|Crowd Pummel|Savage Slam|Druid's Slumber/;
 const names=Object.keys(spellNamesDe).filter(n=>spellNamesDe[n]!==n).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),english=new RegExp("(?<![\\w'])(?:"+names.join('|')+")(?!\\w)");
 const {dungeonTactics,raidTactics,raidMechanicsBySlug}=load('forever/guides/dungeon-tactics');
 const german=texts([rotations,statPriority,talentOrders,dungeonTactics,raidTactics,raidMechanicsBySlug]).map(t=>t[2]);
 assert.ok(german.length>1500);
 assert.deepEqual([...new Set(german)].filter(t=>english.test(t)&&!keep.test(t)),[]);
 assert.equal(spellName('Frostbolt','de'),'Frostblitz');assert.equal(spellName('Frostbolt','tr'),'Frostbolt');
});
test('trainer names are never in another script',()=>{
 for(const [cls,c] of Object.entries(classData))for(const {name} of c.trainers)assert.doesNotMatch(name,/[\u0400-\u04ff\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7a3]/,cls+' '+name);
});
