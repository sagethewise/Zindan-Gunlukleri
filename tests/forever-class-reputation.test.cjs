const {test}=require("node:test");const assert=require("node:assert/strict");
const {createClassService}=require(process.env.FOREVER_TEST_OUT+"/class-service.js");
const {createReputationService}=require(process.env.FOREVER_TEST_OUT+"/reputation-service.js");
const source="supabase-archive";
test("Class trainer relationship requires exact ability and learned trainer method",async()=>{
 const s=createClassService({classJournal:async()=>({source,class:"druid",rows:[{id:99,name:"Roar",kind:"ability",status:"matched",level:10,learned:"trainer"},{id:5487,name:"Bear Form",kind:"ability",status:"matched",level:10,learned:"quest"},{id:12,name:"Talent",kind:"talent",status:"matched",level:10}],trainers:[{id:1,spells:[99,5487,12,100],contacts:[{name:"Trainer",zone:"Zone"}]}],quests:[{id:26,name:"Quest",level:16}]})});
 const r=await s.journal("druid");assert.deepEqual(r.trainers[0].spells,[99]);assert.equal(r.rows[2].level,null);assert.equal(r.quests[0].id,26);await assert.rejects(s.journal("rogue"));await assert.rejects(s.journal("invalid"));
});
test("Reputation requirement and reward are independent; absence does not imply zero",async()=>{
 const s=createReputationService({questReputation:async()=>({source,id:5507,available:true,requirements:[{id:529,name:"Argent Dawn",standing:7}],rewards:[]})});
 const r=await s.quest(5507);assert.equal(r.requirements[0].standing,7);assert.deepEqual(r.rewards,[]);await assert.rejects(s.quest(1));
});
test("Reputation faction associations do not become vendor purchase requirements",async()=>{
 const s=createReputationService({reputationDetail:async()=>({source,faction:{id:529,name:"Argent Dawn",quests:[{id:5507,name:"Quest",standing:9}],vendors:[{id:1,name:"Vendor",zone:"Zone",standing:7}]}})});
 const r=(await s.detail(529)).faction;assert.equal(r.quests[0].standing,null);assert.equal(r.vendors[0].standing,undefined);await assert.rejects(s.detail(2));
});
