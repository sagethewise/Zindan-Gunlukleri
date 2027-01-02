const {test}=require("node:test");const assert=require("node:assert/strict");
const {createQuestService}=require(process.env.FOREVER_TEST_OUT+"/quest-service.js");
const {createItemService}=require(process.env.FOREVER_TEST_OUT+"/item-service.js");
const {createInstanceService}=require(process.env.FOREVER_TEST_OUT+"/instance-service.js");
const {createLootService}=require(process.env.FOREVER_TEST_OUT+"/loot-service.js");
const source="supabase-archive",q={id:8922,name:"A Supernatural Device",status:"detailed",chain:{previous:[{id:8905,name:"An Earnest Proposition",relation:"One of these first",source:"Classic data (CMaNGOS)"}],next:[]}};
test("QuestService preserves canonical chain, reads exact starts and ends",async()=>{
 const service=createQuestService({questChain:async()=>({source,quest:q}),questDetail:async()=>({savedAt:"2026-12-20",quest:{id:q.id,name:q.name,starts:[{id:1,name:"NPC",coordinates:{x:12,y:34}}],ends:[]}})});
 const {quest}=await service.detail(q.id,true);assert.equal(quest.chain.previous[0].relation,"One of these first");assert.equal(quest.starts[0].x,12);assert.equal(quest.detailAvailable,true);
});
test("QuestService rejects candidate-like statuses and mismatched instance responses",async()=>{
 const service=createQuestService({questChain:async()=>({source,quest:{...q,status:"reference"}}),instanceQuests:async()=>({source,slug:"maraudon",rows:[q]})});
 await assert.rejects(service.detail(q.id));await assert.rejects(service.instance("maraudon-earth"));
});
test("item stats require exact archive identity; no raw effect text is exposed",async()=>{
 const item={id:10776,name:"Silky Spider Cape",itemLevel:42,requiredLevel:37,quality:"Rare"},p={...item,armor:30,stats:[{stat:"Stamina",value:10}],effects:[{spellId:1293819,text:"unpublished raw text",trigger:"equip"}]};
 const service=createItemService({itemDetail:async()=>({source,item,quests:[]}),itemStats:async()=>({reviewStatus:"source-record",savedAt:"2026-12-20",data:p})});
 const result=await service.detail(item.id);assert.deepEqual(result.item.stats,[{name:"Stamina",value:10}]);assert.equal(result.item.armor,30);assert.deepEqual(result.item.spells,[{id:1293819,trigger:"equip"}]);assert.ok(!JSON.stringify(result).includes("unpublished"));
 const wrong=createItemService({itemDetail:async()=>({source,item,quests:[]}),itemStats:async()=>({reviewStatus:"source-record",savedAt:"2026-12-20",data:{...p,id:2}})});
 assert.equal((await wrong.detail(item.id)).item.statsAvailable,false);
});
test("catalogue cursor and row shape are bounded",async()=>{
 const service=createQuestService({questPage:async()=>({source,rows:[q],nextAfter:8922})});
 assert.equal((await service.page(0,1,"foo")).nextAfter,8922);await assert.rejects(service.page(8922,1));await assert.rejects(service.page(0,101));
});
test("loot preserves boss/trash/notable and never exposes unobserved chance as measured",()=>{
 const r=createLootService().parse({bosses:[{name:"A",loot:[{itemId:1,name:"Item",source:"classic",dropChancePercent:44}]}],trashLoot:[{itemId:1,name:"Item",source:"seen"}],notableLoot:[{itemId:1,name:"Item",source:"seen"}]});
 assert.deepEqual(r.loot.map(x=>x.scope),["boss","trash","notable"]);assert.equal(r.loot[0].dropChancePercent,null);
 assert.equal(createLootService().forWing(r,["A"]).loot.length,1);
});
test("wing instance includes only matching boss loot and no inherited parent quests",async()=>{
 const row={id:189,name:"Scarlet Monastery",kind:"dungeon",players:5,levelRange:[30,38],status:"classic",announced:true};
 const archive=data=>({reviewStatus:"source-record",savedAt:"2026-12-20",data});
 const s=createInstanceService({instanceCatalogue:async()=>archive([row]),instanceDetail:async()=>archive({...row,bosses:[{name:"Library boss",loot:[{itemId:1,name:"Book"}]},{name:"Armory boss",loot:[{itemId:2,name:"Sword"}]}],trashLoot:[{itemId:3,name:"Trash"}],notableLoot:[]}),guide:async()=>[{slug:"scarlet-monastery",kind:"dungeon",name:row.name,updated_at:"2026-12-20",payload:{bosses:[{name:"Library boss",wing:"Library"},{name:"Armory boss",wing:"Armory"}],quests:[q]}}]});
 const b=await s.bundle("sm-library","Scarlet Monastery: Library","dungeon");assert.deepEqual(b.instance.bosses,["Library boss"]);assert.deepEqual(b.instance.loot.map(x=>x.id),[1]);assert.deepEqual(b.guide.quests,[]);assert.equal(b.instance.levelRange,null);
});
test("quest contacts preserve instance identity and reject invalid world coordinates",async()=>{
 const service=createQuestService({questChain:async()=>({source,quest:q}),questDetail:async()=>({savedAt:"2026-12-20",quest:{id:q.id,name:q.name,starts:[{id:1,name:"Inside",type:"npc",instance:"Dungeon",coordinates:{x:12,y:34}},{id:2,name:"Invalid",coordinates:{x:120,y:-1}}],ends:[]}})});
 const {quest}=await service.detail(q.id,true);assert.equal(quest.starts[0].instance,"Dungeon");assert.equal(quest.starts[0].x,null);assert.equal(quest.starts[1].x,null);assert.equal(quest.starts[1].y,null);
});
test("loot keeps distinct encounter IDs even when boss names and item IDs coincide",()=>{
 const loot=createLootService().parse({bosses:[{name:"Boss",encounterId:1,loot:[{itemId:42,name:"Item"}]},{name:"Boss",encounterId:2,loot:[{itemId:42,name:"Item"}]}]});
 assert.deepEqual(loot.loot.map(x=>x.encounterId),[1,2]);assert.equal(loot.loot.every(x=>x.id===42),true);
});
test("shared wing manifest contains 11 unique wing identities across four parents",()=>{
 const definitions=require("../src/lib/forever/instance-wings.json"),{isWing,parentSlug,guideSlugFor}=require(process.env.FOREVER_TEST_OUT+"/instance-model.js");
 assert.equal(definitions.length,11);assert.equal(new Set(definitions.map(w=>w.slug)).size,11);assert.equal(new Set(definitions.map(w=>w.parentSlug)).size,4);
 for(const w of definitions){assert.equal(isWing(w.slug),true);assert.equal(parentSlug(w.slug),w.parentSlug);assert.equal(guideSlugFor(w.slug),w.guideSlug)}
});
test("ItemService exposes exact recipe links, recorded creatures and spell IDs without verified stats",async()=>{
 const item={id:785,name:"Mageroyal"};
 const s=createItemService({itemDetail:async()=>({source,item,recipeCount:102,recipes:[{recipe_id:"2331",recipe_name:"Minor Mana Potion",profession:"alchemy",role:"reagent",quantity:1},{recipe_id:"0x12",recipe_name:"Invalid",profession:"alchemy",role:"output",quantity:1}],spells:[{id:"123",name:"Effect"}],creatures:[{id:"12",name:"Creature"}]}),itemStats:async()=>{throw Error()}});
 const r=(await s.detail(785)).item;assert.deepEqual(r.recipes,[{id:2331,name:"Minor Mana Potion",profession:"alchemy",role:"reagent",quantity:1}]);assert.equal(r.recipeCount,102);assert.deepEqual(r.spells,[{id:123,trigger:null}]);assert.deepEqual(r.creatures,[{id:12,name:"Creature"}]);assert.equal(r.statsAvailable,false);
});
test("ItemService acquisition enforces exact identity and evidence semantics",async()=>{
 const raw={source,item:{id:"785",name:"Mageroyal"},sources:[{kind:"vendor",name:"Seller",zone:"Zone",source_id:"12",evidence:"vendor_listing"},{kind:"addon",name:"Loot",zone:"Zone",evidence:"loot_window_context"},{kind:"addon",name:"Fake",zone:"Zone",evidence:"vendor_listing"},{kind:"vendor",name:"Other",zone:"Zone",source_id:"0x12",evidence:"vendor_listing"}]};
 const service=createItemService({itemSources:async()=>raw});let r=await service.sources(785);assert.equal(r.sources.length,3);assert.equal(r.sources[0].sourceId,12);assert.equal(r.sources[2].sourceId,null);
 raw.item.id="0785";r=await service.sources(785);assert.equal(r.item,null);assert.deepEqual(r.sources,[]);
});
test("inverse loot keeps exact wing and parent notable references separate",async()=>{
 const {createRelationshipService,parseLoot}=require(process.env.FOREVER_TEST_OUT+"/relationship-service.js");
 const boss={instance_id:"189",instance_name:"Scarlet Monastery",kind:"dungeon",scope:"boss",boss:"Vishas",wing_slug:"sm-graveyard",wing_status:"wing"};
 const notable={...boss,scope:"notable",boss:null,wing_slug:null,wing_status:"parent-unassigned"};
 const raw={source,itemId:7683,total:2,rows:[boss,notable]};
 const s=createRelationshipService({itemLoot:async id=>{assert.equal(id,7683);return raw}});
 assert.deepEqual(await s.loot(7683),raw);
 assert.throws(()=>parseLoot({...raw,rows:[{...notable,wing_slug:"sm-graveyard",wing_status:"wing"}]},7683));
 assert.throws(()=>parseLoot({...raw,rows:[{...boss,wing_slug:"dire-maul-east"}]},7683));
});
test("quest item links preserve choice evidence and do not assert entry requirements",async()=>{
 const {createRelationshipService,parseQuestLinks}=require(process.env.FOREVER_TEST_OUT+"/relationship-service.js");
 const raw={source,questId:377,exists:true,rewardCount:1,rewards:[{id:"2033",name:"Boots",kind:"choice"}],instances:[{slug:"stockade",evidence:"editorial-reference"}]};
 const s=createRelationshipService({questLinks:async id=>{assert.equal(id,377);return raw}});
 assert.deepEqual(await s.quest(377),raw);assert.throws(()=>parseQuestLinks({...raw,exists:false},377));
});
const {parseQuestLinks}=require(process.env.FOREVER_TEST_OUT+"/relationship-service.js");
test('reward item effects remain distinct from direct learning, recipe refs require matched spell and recorded trigger',()=>{
 const recipe={spellId:2543,spellName:"Westfall Stew",spellStatus:"matched",trigger:"use",triggerId:"6",recipes:[{name:"Westfall Stew",profession:"cooking"}],classes:[]};
 const proc={spellId:1293407,spellName:"Shadow Bolt",spellStatus:"pending",trigger:"chance on hit",triggerId:"2",recipes:[],classes:[]};
 const raw={source:"supabase-archive",questId:38,exists:true,rewardCount:1,rewardEvidence:"item-rewardFrom",directRewardDetailsIncluded:false,rewards:[{id:"728",name:"Recipe: Westfall Stew",kind:"fixed",evidence:"seen in WoW Forever",spellRefs:[recipe,proc]}],instances:[]};
 assert.deepEqual(parseQuestLinks(raw,38),raw);
 for(const bad of [{...recipe,spellId:0},{...recipe,spellStatus:"pending"},{...recipe,triggerId:"2"},{...proc,classes:[""]},{...recipe,recipes:[{name:"",profession:"cooking"}]}]){
  assert.throws(()=>parseQuestLinks({...raw,rewards:[{...raw.rewards[0],spellRefs:[bad]}]},38));
 }
});

test("archive records filed under a merged Maraudon part lead to Maraudon",()=>{
 const {parseLoot,parseQuestLinks}=require(process.env.FOREVER_TEST_OUT+"/relationship-service.js");
 const row={boss:"Princess Theradras",kind:"dungeon",scope:"boss",creature:null,evidence:"seen",wing_slug:"maraudon-earth",instance_id:"349",wing_status:"wing",encounter_id:"429",instance_name:"Maraudon"};
 const loot=parseLoot({source,itemId:17715,rows:[row],total:1},17715);
 assert.equal(loot.rows[0].wing_slug,null);assert.equal(loot.rows[0].wing_status,"instance");
 const quest=parseQuestLinks({source,questId:7065,exists:true,rewards:[],rewardCount:0,instances:[{slug:"maraudon",evidence:"editorial-reference"},{slug:"maraudon-earth",evidence:"editorial-reference"}]},7065);
 assert.deepEqual(quest.instances.map(i=>i.slug),["maraudon"]);
});
