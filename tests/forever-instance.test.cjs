const {test}=require('node:test');const assert=require('node:assert/strict');
const {createForeverRepository}=require(process.env.FOREVER_TEST_OUT+'/repository.js');
const {createInstanceService}=require(process.env.FOREVER_TEST_OUT+'/instance-service.js');
const {matchInstance,mergeDungeonCards}=require(process.env.FOREVER_TEST_OUT+'/instance-model.js');
const row={id:129,name:"Razorfen Downs",kind:"dungeon",players:5,levelRange:[37,46],status:"classic",announced:true,entrances:[{zone:"The Barrens",x:50,y:92}]};
const archived=data=>({reviewStatus:"source-record",savedAt:"2026-12-13T23:02:34Z",build:"1.60",data});
const instances={...row,bosses:[{name:"Tuten'kash",loot:[{itemId:10776,name:"Silky Spider Cape",source:"seen"}]}],trashLoot:[],notableLoot:[]};
test("catalogue and detail use fixed archive data, project and credentials",async()=>{
 const calls=[];const repo=createForeverRepository({NEXT_PUBLIC_SUPABASE_URL:"https://sabqnocmojsvqchufplj.supabase.co",SUPABASE_SECRET_KEY:"mock-secret",NEXT_PUBLIC_SUPABASE_ANON_KEY:"mock-anon"},async(url,init)=>{calls.push([url,init]);return Response.json(url.includes("forever_instance_guides")?[]:archived(JSON.parse(init.body).p_path==="dungeons"?[row]:instances))});
 const service=createInstanceService(repo);const b=await service.bundle("razorfen-downs","Razorfen Downs","dungeon");
 assert.equal(b.instance.id,129);assert.equal(b.instance.loot[0].boss,"Tuten'kash");assert.equal(b.guideStatus,"missing");
 assert.equal(calls.filter(([url])=>url.includes("rpc")).length,2);assert.equal(calls.find(([url])=>url.includes("guides"))[1].headers.apikey,"mock-anon");
 assert.ok(calls.every(([url])=>url.startsWith("https://sabqnocmojsvqchufplj.supabase.co/")));
});
test("unreviewed archive and mismatched identities fail closed",async()=>{
 const service=createInstanceService({instanceCatalogue:async()=>({...archived([row]),reviewStatus:"redistribution-review"}),guide:async()=>[]});
 await assert.rejects(service.catalogue());assert.equal((await service.bundle("razorfen-downs",row.name,"dungeon")).instanceStatus,"unavailable");
 const wrong=createInstanceService({instanceCatalogue:async()=>archived([row]),instanceDetail:async()=>archived({...instances,id:99}),guide:async()=>[]});
 assert.equal((await wrong.bundle("razorfen-downs",row.name,"dungeon")).instance,null);
});
test("wing data and unannounced maps are not silently substituted",async()=>{
 const wing={id:189,name:"Scarlet Monastery",kind:"dungeon",players:5,levelRange:[30,38],zones:[],status:"classic",announced:true};
 const card={id:"sm-library",name:"Scarlet Monastery: Library",kind:"classic",min:29,max:33,zone:"Tirisfal",group:5};
 assert.equal(matchInstance([wing],card.id,card.name,"dungeon").id,189);
 assert.deepEqual(mergeDungeonCards([card],[wing]),[card]);
 const service=createInstanceService({guide:async()=>[],instanceCatalogue:async()=>archived([{...row,announced:false}]),instanceDetail:async()=>{throw Error("not allowed")}});
 assert.equal((await service.bundle("razorfen-downs",row.name,"dungeon")).instanceStatus,"missing");
});
test("archived editorial guide remains available without provider credentials",async()=>{
 const service=createInstanceService({instanceCatalogue:async()=>{throw Error("no credentials")},guide:async()=>[{slug:"razorfen-downs",kind:"dungeon",name:row.name,updated_at:"2026-12-20",payload:{note:["tr","en","de"],bosses:[],quests:[],prep:[]}}]});
 const b=await service.bundle("razorfen-downs",row.name,"dungeon");assert.equal(b.guideStatus,"available");assert.equal(b.instanceStatus,"unavailable");assert.deepEqual(b.guide.note,["tr","en","de"]);
});
test("Access service keeps exact wing scope and classic references unverified",async()=>{
 const {createInstanceAccessService,parseInstanceAccess}=require(process.env.FOREVER_TEST_OUT+"/instance-access-service.js");
 const row={key:"crescent-key",scope:"initial-entry",requirement:"unverified",kind:"key",faction:"both",classes:[],evidence:"classic-reference",sourceRef:"editorial:forever-dungeons:dire-maul",note:["TR","EN","DE"],reviewedOn:"2026-12-20",item:{id:"18249",name:"Crescent Key"},quest:null};
 const s=createInstanceAccessService({instanceAccess:async slug=>({source:"supabase-archive",slug,rows:slug==="dire-maul-west"?[row]:[]})});
 assert.equal((await s("dire-maul-west")).rows.length,1);assert.deepEqual((await s("dire-maul-east")).rows,[]);
 assert.throws(()=>parseInstanceAccess({source:"supabase-archive",slug:"dire-maul-west",rows:[{...row,requirement:"required"}]},"dire-maul-west"));
 assert.throws(()=>parseInstanceAccess({source:"supabase-archive",slug:"dire-maul-west",rows:[row]},"dire-maul-east"));
 await assert.rejects(()=>s("../dire-maul"));
});
