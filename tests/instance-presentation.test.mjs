import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {mergeInstanceQuests,mergeInstanceLoot,followupsFor,isChainOnly}=require('./load-lib.cjs')('forever/instance-presentation');
const editorial=(id,name)=>({id,name,level:null,faction:"Alliance",npc:"NPC",where:"Zone",goal:["TR","EN","DE"]});
const db=(id,name,evidence="editorial-reference")=>({id,name,evidence,status:"detailed",level:40,requiredLevel:38,side:"Alliance",zone:"Zone"});
test("chain-only followups stay nested even if an instance mapping or legacy row exists",()=>{
 const root=editorial(94983,"Twilight Mementos"),follow=editorial(94997,"Lingering Essence");
 const rows=mergeInstanceQuests("kroldok-stronghold",[root,follow,editorial(undefined,"Curios of Curiosity")],[db(94983,"Twilight Mementos"),db(94997,"Lingering Essence"),db(94998,"Curios of Curiosity")]);
 assert.deepEqual(rows.map(x=>x.id),[94983]);assert.deepEqual(rows[0].goal,root.goal);assert.equal(rows[0].minLevel,38);
 assert.deepEqual(followupsFor("kroldok-stronghold",94983).map(x=>x.id),[94997,94998]);
 assert.equal(isChainOnly("alcaz-prison",db(95483,"Thrall Needs to Know")),true);
 assert.equal(isChainOnly("razorfen-downs",db(93604,"Agamaggan's Blood")),true);
});
test("no chain graph inferred rows; distinct verified instance objective retained",()=>{
 const rows=mergeInstanceQuests("kroldok-stronghold",[],[db(100,"Verified objective"),db(101,"Chain only","chain-link")]);
 assert.deepEqual(rows.map(x=>x.id),[100]);
});
test("exact item and encounter merged once; alternate boss and source kept separate",()=>{
 const entry={name:"Item",boss:"Boss",sample:"",type:"guide"};
 const loot=(id,boss,source)=>({id,name:"Item",boss,source,timesSeen:1,dropChanceKills:2,slot:"Head",requiredLevel:30});
 const rows=mergeInstanceLoot([entry],[loot(1,"Boss","classic"),loot(1,"Boss","seen"),loot(1,"Other","seen")]);
 assert.equal(rows.length,2);assert.equal(rows[0].id,1);assert.equal(rows[0].type,"seen");assert.equal(rows[0].sample,"1/2");assert.equal(rows[1].boss,"Other");
});
