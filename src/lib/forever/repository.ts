/** Server-only, fixed project and fixed read operations. No raw client-supplied table or RPC names. */
const BASE="https://sabqnocmojsvqchufplj.supabase.co";
export class ArchiveUnavailable extends Error {}
export function createForeverRepository(env=process.env,send=fetch){
 if(typeof window!=="undefined")throw new ArchiveUnavailable("Server only");
 const origin=(env.NEXT_PUBLIC_SUPABASE_URL||env.SUPABASE_URL||"").replace(/\/$/,"");
 async function read(path:string,key:string|undefined,body?:object,timeout=6000){
  if(origin!==BASE||!key)throw new ArchiveUnavailable("Database configuration missing");
  const headers:Record<string,string>={apikey:key,Accept:"application/json"};
  if(key.startsWith("eyJ"))headers.Authorization="Bearer "+key;
  if(body)headers["Content-Type"]="application/json";
  const res=await send(BASE+path,{method:body?"POST":"GET",headers,body:body?JSON.stringify(body):undefined,redirect:"error",signal:AbortSignal.timeout(timeout),next:{revalidate:300}});
  if(!res.ok)throw new ArchiveUnavailable("Database read failed");
  return res.json() as Promise<unknown>;
 }
 const secret=env.SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY;
 const pub=env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 const rpc=(name:string,body:object,timeout=6000)=>read("/rest/v1/rpc/"+name,secret,body,timeout);
 return {
  instanceAccess:(slug:string)=>rpc("everpath_instance_access",{p_slug:slug}),
  instanceMap:(slug:string)=>{if(!/^[a-z0-9-]{1,80}$/.test(slug))throw new ArchiveUnavailable("Invalid slug");const params=new URLSearchParams({select:"slug,payload",slug:"eq."+slug,game_scope:"eq.forever",limit:"1"});return read("/rest/v1/forever_instance_catalogue?"+params,pub)},
  instanceCatalogue:()=>rpc("everpath_read_provider_payload",{p_path:"dungeons",p_params:{limit:100,offset:0}}),
  instanceDetail:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>100000000)throw new ArchiveUnavailable("Invalid instance");return rpc("everpath_read_provider_payload",{p_path:"dungeons/"+id,p_params:{loot:"full"}})},
  guide:(slug:string)=>{if(!/^[a-z0-9-]{1,80}$/.test(slug))throw new ArchiveUnavailable("Invalid slug");const params=new URLSearchParams({select:"slug,name,kind,payload,updated_at",slug:"eq."+slug,published:"eq.true",limit:"1"});return read("/rest/v1/forever_instance_guides?"+params,pub)},
  questEligibility:(id:number)=>rpc("everpath_quest_eligibility",{p_id:id}),
  questGraph:(id:number)=>rpc("everpath_quest_chain_graph",{p_id:id}),
  questPage:(after:number,limit:number,search:string|null)=>rpc("everpath_quest_catalogue_page",{p_after:after,p_limit:limit,p_search:search}),
  instanceQuests:(slug:string)=>{if(!/^[a-z0-9-]{1,80}$/.test(slug))throw new ArchiveUnavailable("Invalid slug");return rpc("everpath_instance_quests",{p_slug:slug})},
  questDetail:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>999999999)throw new ArchiveUnavailable("Invalid quest");return rpc("everpath_read_quest",{p_id:id})},
  itemPage:(after:number,limit:number,search:string|null)=>rpc("everpath_item_catalogue_page",{p_after:after,p_limit:limit,p_search:search}),
  itemLoot:(id:number)=>rpc("everpath_item_instance_loot",{p_id:id}),
  questLinks:(id:number)=>rpc("everpath_quest_item_links",{p_id:id}),
  itemDetail:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>100000000)throw new ArchiveUnavailable("Invalid item");return rpc("everpath_item_catalogue_detail",{p_id:id})},
  itemSources:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>100000000)throw new ArchiveUnavailable("Invalid item");return rpc("everpath_recipe_item_sources",{p_item_id:id,p_name:null})},
  itemStats:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>100000000)throw new ArchiveUnavailable("Invalid item");return rpc("everpath_read_provider_payload",{p_path:"items/"+id,p_params:{}})},
  spellPage:(after:number,limit:number,classSlug:string|null,search:string|null)=>rpc("everpath_spell_catalogue_page",{p_after:after,p_limit:limit,p_class:classSlug,p_search:search}),
  spellDetail:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>999999999)throw new ArchiveUnavailable("Invalid spell");return rpc("everpath_spell_catalogue_detail",{p_id:id})},
  recipePage:(profession:string|null,query:string|null,faction:string|null,source:string|null,offset:number,limit:number)=>rpc("everpath_recipe_finder",{p_profession:profession,p_query:query,p_faction:faction,p_source:source,p_offset:offset,p_limit:limit},12000),
  recipeDetail:(profession:string,id:number,name:string)=>rpc("everpath_read_recipe_record",{p_profession:profession,p_spell_id:id,p_name:name}),
  npcPage:(after:number,limit:number,search:string|null)=>rpc("everpath_npc_catalogue_page",{p_after:after,p_limit:limit,p_search:search},12000),
  npcDetail:(id:number)=>rpc("everpath_npc_catalogue_detail",{p_id:id}),
  vendorInventory:(id:number,offset:number,limit:number)=>rpc("everpath_vendor_inventory",{p_id:id,p_offset:offset,p_limit:limit}),
  trainerRecipes:(id:number)=>rpc("everpath_trainer_recipes",{p_id:id},12000),
  journeyQuests:(kind:string,slug:string)=>rpc("everpath_journey_quests",{p_kind:kind,p_slug:slug},12000),
  classJournal:(cls:string)=>rpc("everpath_class_journal",{p_class:cls},12000),
  questReputation:(id:number)=>rpc("everpath_quest_reputation",{p_id:id}),
  reputationPage:(after:number,limit:number,search:string|null)=>rpc("everpath_reputation_catalogue",{p_after:after,p_limit:limit,p_search:search}),
  reputationDetail:(id:number)=>rpc("everpath_reputation_detail",{p_id:id}),
  questChain:(id:number)=>{if(!Number.isSafeInteger(id)||id<=0||id>999999999)throw new ArchiveUnavailable("Invalid quest");return rpc("everpath_quest_catalogue_detail",{p_id:id})}
 };
}
