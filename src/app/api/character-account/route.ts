import {accountHeaders,accountJson,allowedOrigin,boundedJson,characterClient,CHARACTER_TABLE} from "@/lib/character-account-server";
import {validateSnapshot} from "@/lib/character-progress.mjs";
import {validProfile} from "@/lib/quest-progress.mjs";
export const dynamic="force-dynamic";
const fields="profile_id,payload,revision,updated_at";
const error=(req:Request,status:number)=>accountJson(req,{error:status===401?"sign-in-required":status===409?"conflict":status===403?"forbidden":"unavailable"},status);
function readAllowed(req:Request){return !req.headers.has("origin")||allowedOrigin(req)}
async function authorize(){const db=await characterClient();const {data:{user},error}=await db.auth.getUser();return !error&&user&&!user.is_anonymous?{db,user}:null}
export function OPTIONS(req:Request){return new Response(null,{status:allowedOrigin(req)?204:403,headers:accountHeaders(req)})}
export async function GET(req:Request){
 if(!readAllowed(req))return error(req,403);
 try{
  const auth=await authorize();if(!auth)return error(req,401);
  const {db,user}=auth,profile=new URL(req.url).searchParams.get("profile");
  if(profile!==null){
   if(!validProfile(profile))return error(req,400);
   const {data,error:failure}=await db.from(CHARACTER_TABLE).select(fields).eq("user_id",user.id).eq("profile_id",profile).maybeSingle();
   if(failure)return error(req,503);
   return accountJson(req,{account:user.id,record:data?{profile:data.profile_id,snapshot:validateSnapshot(data.payload),revision:data.revision,updatedAt:data.updated_at}:null});
  }
  const {data,error:failure}=await db.from(CHARACTER_TABLE).select("profile_id,revision,updated_at").eq("user_id",user.id).order("updated_at",{ascending:false}).limit(100);
  if(failure)return error(req,503);
  return accountJson(req,{account:user.id,profiles:(data??[]).filter(r=>validProfile(r.profile_id)).map(r=>({profile:r.profile_id,revision:r.revision,updatedAt:r.updated_at}))});
 }catch{return error(req,503)}
}
export async function PUT(req:Request){
 if(!allowedOrigin(req))return error(req,403);
 let input;try{input=await boundedJson(req,1500000)}catch{return error(req,400)}
 let payload;try{payload=validateSnapshot(input?.snapshot)}catch{return error(req,400)}
 const expected=input?.expectedRevision;
 if(expected!==null&&(typeof expected!=="number"||!Number.isInteger(expected)||expected<1||expected>=2147483647))return error(req,400);
 try{
  const auth=await authorize();if(!auth)return error(req,401);
  const {db,user}=auth;if(input?.account!==user.id)return error(req,409);
  // Only the user-owned row can be changed, and only at the previously read revision.
  const result=expected===null
   ?await db.from(CHARACTER_TABLE).insert({profile_id:payload.profile,payload}).select(fields).single()
   :await db.from(CHARACTER_TABLE).update({payload,revision:expected+1}).eq("user_id",user.id).eq("profile_id",payload.profile).eq("revision",expected).select(fields).maybeSingle();
  if(result.error)return error(req,result.error.code==="23505"?409:503);
  if(!result.data)return error(req,409);
  return accountJson(req,{account:user.id,record:{profile:result.data.profile_id,snapshot:validateSnapshot(result.data.payload),revision:result.data.revision,updatedAt:result.data.updated_at}});
 }catch{return error(req,503)}
}
export async function DELETE(req:Request){
 if(!allowedOrigin(req))return error(req,403);
 let input;try{input=await boundedJson(req,4096)}catch{return error(req,400)}
 if(!validProfile(input?.profile)||typeof input?.expectedRevision!=="number"||!Number.isInteger(input.expectedRevision)||input.expectedRevision<1)return error(req,400);
 try{
  const auth=await authorize();if(!auth)return error(req,401);
  const {db,user}=auth;if(input.account!==user.id)return error(req,409);
  const {data,error:failure}=await db.from(CHARACTER_TABLE).delete().eq("user_id",user.id).eq("profile_id",input.profile).eq("revision",input.expectedRevision).select("profile_id").maybeSingle();
  if(failure)return error(req,503);if(!data)return error(req,409);
  return accountJson(req,{account:user.id,deleted:true});
 }catch{return error(req,503)}
}
