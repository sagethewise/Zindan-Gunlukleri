const {test}=require("node:test");const assert=require("node:assert/strict");
const {createNpcService,createVendorService,createTrainerService}=require(process.env.FOREVER_TEST_OUT+"/npc-service.js");
const source="supabase-archive";
test("NPC catalogue uses exact IDs, multiple roles and bounded cursor",async()=>{
 const s=createNpcService({npcPage:async()=>({source,rows:[{id:716,name:"Barnil",roles:["quest","vendors"]}],nextAfter:716})});
 const r=await s.page(0,1,"Barnil");assert.deepEqual(r.rows[0].roles,["quest","vendors"]);await assert.rejects(s.page(716,1));await assert.rejects(s.page(0,101));
});
test("NPC detail preserves start/end and multi-spawn, rejects misleading coordinates and identity",async()=>{
 const s=createNpcService({npcDetail:async()=>({source,npc:{id:716,name:"Barnil",locations:[{zone:"A",x:35.7,y:10.5,seenInForever:true},{zone:"B",x:"20",y:120}],quests:[{id:338,name:"Quest",kind:"start"},{id:338,name:"Quest",kind:"end"}],drops:[{id:10,name:"Item",source:"Classic data",chancePercent:50}]}})});
 const d=(await s.detail(716)).npc;assert.equal(d.quests.length,2);assert.equal(d.locations.length,2);assert.equal(d.locations[1].x,null);assert.equal(d.locations[1].y,null);assert.equal(d.drops[0].chancePercent,undefined);await assert.rejects(s.detail(717));
});
test("Vendor inventory distinguishes stack price from unit price and currency costs",async()=>{
 const s=createVendorService({vendorInventory:async()=>({source,vendor:{id:3518,name:"Vendor",inventoryAvailable:true,total:2,items:[{id:4540,name:"Bread",price:0,pricePerItem:0,stack:5,costs:[{name:"Favor",amount:2}],seenInForever:true}]}})});
 const v=(await s.inventory(3518,0,1)).vendor;assert.equal(v.items[0].price,0);assert.equal(v.items[0].pricePerItem,0);assert.equal(v.items[0].costs[0].amount,2);assert.equal(v.nextOffset,1);await assert.rejects(s.inventory(6));await assert.rejects(s.inventory(3518,-1));
});
test("Trainer recipe linkage preserves conflicting skill as unknown and never conflates evidence with observation",async()=>{
 const s=createTrainerService({trainerRecipes:async()=>({source,id:3347,total:1,recipes:[{id:2329,name:"Recipe",profession:"alchemy",skill:null,skillSource:"conflict",trainerEvidence:true,seenInForever:false}]})});
 const d=await s.recipes(3347);assert.equal(d.recipes[0].skill,null);assert.equal(d.recipes[0].trainerEvidence,true);assert.equal(d.recipes[0].seenInForever,false);await assert.rejects(s.recipes(3348));
});
test("NPC instance-only contact location stays visible without world coordinates",async()=>{
 const s=createNpcService({npcDetail:async()=>({source,npc:{id:716,name:"NPC",locations:[{instance:"Dungeon",x:20,y:30}],quests:[]}})});
 const n=(await s.detail(716)).npc;assert.equal(n.locations[0].instance,"Dungeon");assert.equal(n.locations[0].x,null);assert.equal(n.locations[0].y,null);
});
