import {unstable_cache} from "next/cache";
import {createClient} from "@supabase/supabase-js";
import type {Snapshot} from "./everloot-trends";
import type {EverlootCensus} from "./everloot-census";
async function loadHistory():Promise<Snapshot[]>{
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)throw Error("Database configuration missing");
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await db.from("class_analytics_snapshots").select("fetched_at,scope,window_id,payload").eq("game_version","forever").eq("source","everloot").eq("scope","all").eq("window_id","week").order("snapshot_date",{ascending:false}).limit(100);
 if(error||!data)throw Error("Archive unavailable");
 return data.map(r=>({capturedAt:r.fetched_at,scope:r.scope,window:r.window_id,data:r.payload as EverlootCensus})).filter(r=>r.data?.source==="everloot"&&Array.isArray(r.data.classes)&&r.data.classes.length>0&&Number.isFinite(Date.parse(r.data.dataAsOf)));
}

// Only the public weekly census is shared. Failed reads throw and use the page fallback.
export const readForeverHistory = unstable_cache(loadHistory, ["forever-week-all-v1"], {revalidate:300});
