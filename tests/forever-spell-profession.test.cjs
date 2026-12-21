const {test}=require("node:test");const assert=require("node:assert/strict");
const {createSpellService}=require(process.env.FOREVER_TEST_OUT+"/spell-service.js");
const {createProfessionService}=require(process.env.FOREVER_TEST_OUT+"/profession-service.js");
const source="supabase-archive";
const spell={id:99,name:"Demoralizing Roar",status:"matched",castTimeMs:0,costs:[{resource:"Rage",amount:10}],description:"raw text"};
test("SpellService exact ID and class membership, no raw description",async()=>{
 const s=createSpellService({spellDetail:async()=>({source,spell,classes:[{class:"druid",kind:"ability",requiredLevel:10}],recipes:[{id:9,name:"Other",profession:"alchemy"}]})});
 const {spell:detail}=await s.detail(99);assert.equal(detail.castTimeMs,0);assert.equal(detail.costs[0].amount,10);assert.equal(detail.recipes.length,0);assert.ok(!JSON.stringify(detail).includes("raw text"));
 assert.equal((await s.page(0,30,"99","druid")).rows[0].id,99);assert.equal((await s.page(0,30,"99","mage")).rows.length,0);
 await assert.rejects(s.detail(100));
});
test("Unmatched spell has no guessed factual details",async()=>{
 const s=createSpellService({spellDetail:async()=>({source,spell:{...spell,status:"pending"},classes:[],recipes:[]})});
 const d=(await s.detail(99)).spell;assert.equal(d.castTimeMs,null);assert.deepEqual(d.costs,[]);
});
test("Spell catalogue retains cursor and class-provided level separately",async()=>{
 const s=createSpellService({spellPage:async()=>({source,rows:[{spell_id:99,name:spell.name,detail_status:"matched",spell_required_level:10,class_required_level:12,relation_kinds:["ability"]}],nextAfter:99})});
 const d=await s.page(0,1,null,"druid");assert.equal(d.nextAfter,99);assert.equal(d.rows[0].requiredLevel,10);assert.equal(d.rows[0].classRequiredLevel,12);
});
const recipe={id:11459,name:"Philosopher's Stone",profession:"alchemy",skill:null,skillSource:"conflict",thresholds:{orange:225},spellStatus:"matched",makes:{itemId:9149,name:"Philosopher's Stone",count:1},reagents:[{itemId:1,name:"Reagent",count:4}],sources:[{npc:"NPC",price:8000,currency:"favor",costs:[{name:"Merchant's Favor",amount:2}],seenInForever:true}]};
test("Recipe finder preserves unresolved skill, item IDs and mixed currency",async()=>{
 const p=createProfessionService({recipePage:async()=>({source,catalogCount:1,sourceCount:1,total:1,recipes:[recipe]})});
 const r=await p.finder({profession:"Alchemy"});assert.equal(r.mode,"supabase");assert.equal(r.recipes[0].skill,null);assert.equal(r.recipes[0].makes.itemId,9149);assert.equal(r.recipes[0].reagents[0].quantity,4);assert.equal(r.recipes[0].sources[0].price,8000);assert.equal(r.recipes[0].sources[0].costs[0].amount,2);await assert.rejects(p.finder({profession:"cooking"}));
});
test("Recipe detail rejects wrong identity and distinguishes inferred observations",async()=>{
 const p=createProfessionService({recipeDetail:async()=>({source,recipe:{spellId:11459,name:recipe.name,learnedFrom:{sources:{trainers:{alliance:[{npcId:1,name:"Teacher",seenInForever:true,inferred:true}]},note:"raw description"}}}})});
 const d=await p.detail("alchemy",11459,recipe.name);assert.equal(d.recipe.sources[0].seenInForever,false);assert.ok(!JSON.stringify(d).includes("raw description"));await assert.rejects(p.detail("alchemy",11459,"Wrong"));
});
