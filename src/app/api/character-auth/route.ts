import {accountJson,allowedOrigin,boundedJson,characterClient} from "@/lib/character-account-server";
export const dynamic="force-dynamic";
const json=(req:Request,data:unknown,status=200)=>accountJson(req,data,status,false);
export async function POST(req:Request){
 if(!allowedOrigin(req,false))return json(req,{error:"forbidden"},403);
 let input;try{input=await boundedJson(req,8192)}catch{return json(req,{error:"invalid"},400)}
 try{
  const db=await characterClient();
  if(input?.action==="logout"){const {error}=await db.auth.signOut({scope:"local"});return json(req,error?{error:"unavailable"}:{ok:true},error?503:200)}
  if(input?.action!=="login"||typeof input.email!=="string"||input.email.length>320||typeof input.password!=="string"||input.password.length<1||input.password.length>512)return json(req,{error:"invalid"},400);
  const {data,error}=await db.auth.signInWithPassword({email:input.email.trim(),password:input.password});
  if(error||!data.user||data.user.is_anonymous)return json(req,{error:"sign-in-failed"},401);
  return json(req,{ok:true});
 }catch{return json(req,{error:"unavailable"},503)}
}
