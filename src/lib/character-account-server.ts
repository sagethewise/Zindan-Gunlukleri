import "server-only";
import {cookies} from "next/headers";
import {createServerClient} from "@supabase/ssr";

export const CHARACTER_TABLE="forever_character_snapshots";
export async function characterClient(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY??process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||new URL(url).origin!=="https://sabqnocmojsvqchufplj.supabase.co"||!key)throw Error("Character account unavailable");
 const store=await cookies(),secure=process.env.NODE_ENV==="production";
 // The independent server-only session never shares refresh tokens with Everpath.
 return createServerClient(url,key,{
  cookieOptions:{name:secure?"__Host-dd-character-auth-v1":"dd-character-auth-local-v1",path:"/",secure,httpOnly:true,sameSite:"lax"},
  cookies:{getAll:()=>store.getAll(),setAll:items=>{for(const {name,value,options} of items)store.set(name,value,{...options,secure,httpOnly:true,path:"/",sameSite:"lax",domain:undefined})}}
 });
}
export {allowedOrigin,accountHeaders,accountJson,boundedJson} from "./character-account-http.mjs";
