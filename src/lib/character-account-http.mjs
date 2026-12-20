export const EVERPATH_ORIGIN="https://everpath.zindangunlukleri.com";
export function allowedOrigin(req,cross=true){
 const origin=req.headers.get("origin");
 return origin===new URL(req.url).origin||cross&&origin===EVERPATH_ORIGIN;
}
export function accountHeaders(req,cross=true){
 const headers=new Headers({"Cache-Control":"private, no-store, max-age=0","Pragma":"no-cache","CDN-Cache-Control":"no-store","Vercel-CDN-Cache-Control":"no-store","Vary":"Origin","X-Robots-Tag":"noindex, nofollow"});
 if(cross&&req.headers.get("origin")===EVERPATH_ORIGIN){headers.set("Access-Control-Allow-Origin",EVERPATH_ORIGIN);headers.set("Access-Control-Allow-Credentials","true");headers.set("Access-Control-Allow-Methods","GET, PUT, DELETE, OPTIONS");headers.set("Access-Control-Allow-Headers","Content-Type");}
 return headers;
}
export function accountJson(req,data,status=200,cross=true){return Response.json(data,{status,headers:accountHeaders(req,cross)})}
export async function boundedJson(req,limit){
 if(req.headers.get("content-type")?.split(";")[0]!=="application/json")throw Error("Invalid content type");
 const len=Number(req.headers.get("content-length"));if(len>limit)throw Error("Request too large");
 const reader=req.body?.getReader();if(!reader)throw Error("Missing body");
 const decoder=new TextDecoder("utf-8",{fatal:true});let length=0,raw="";
 try{while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>limit)throw Error("Request too large");raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();const parsed=JSON.parse(raw);if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw Error("Invalid JSON object");return parsed}finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
}
