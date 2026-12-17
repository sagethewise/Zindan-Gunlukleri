import {NextRequest,NextResponse} from "next/server";
import nodemailer from "nodemailer";
import {windowAllowed} from "@/lib/api-window";
import {createHash} from "node:crypto";
import {CONTACT_EMAIL} from "@/lib/contact";
export const runtime="nodejs";
export const maxDuration=30;
const windows=new Map<string,{count:number;until:number}>();
const reply=(status:number,message:string)=>NextResponse.json({success:status===200,message},{status,headers:{"Cache-Control":"no-store",...(status===429?{"Retry-After":"600"}:{})}});
export async function POST(req:NextRequest){
 const origin=req.headers.get("origin");
 const allowed=new Set(["https://zindangunlukleri.com","https://www.zindangunlukleri.com",...(process.env.VERCEL_URL?["https://"+process.env.VERCEL_URL]:[]),...(process.env.VERCEL_BRANCH_URL?["https://"+process.env.VERCEL_BRANCH_URL]:[])]);
 if(process.env.NODE_ENV==="development")allowed.add(req.nextUrl.origin);
 if(!origin||!allowed.has(origin))return reply(403,"Forbidden");
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers.get("content-type")||""))return reply(415,"Unsupported content type");
 if(Number(req.headers.get("content-length")||0)>24000)return reply(413,"Too large");
 let data:Record<string,unknown>;
 try{const reader=req.body?.getReader();if(!reader)return reply(400,"Invalid request");let size=0;const chunks:Uint8Array[]=[];for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>24000){await reader.cancel();return reply(413,"Too large")}chunks.push(value)}const parsed=JSON.parse(Buffer.concat(chunks).toString("utf8"));if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))return reply(400,"Invalid request");data=parsed}catch{return reply(400,"Invalid request")}
 if(data._honey)return reply(400,"Invalid request");
 const read=(k:string)=>typeof data[k]==="string"?(data[k] as string).trim():"";
 const name=read("name"),email=read("email"),subject=read("subject"),message=read("message"),house=read("house");
 if(house&&!["Gryffindor","Slytherin","Ravenclaw","Hufflepuff"].includes(house))return reply(400,"Invalid house");
 if(name.length>120||email.length>254||!/^([^\s<>@,;]+)@([^\s<>@,;]+\.[^\s<>@,;]+)$/.test(email)||!subject||subject.length>150||!message||message.length>5000||/[\r\n\x00-\x1f\x7f]/.test(name+email+subject))return reply(400,"Invalid fields");
 const user=process.env.SMTP_USER,password=process.env.SMTP_PASSWORD;
 if(!user||!password||user!==CONTACT_EMAIL)return reply(503,"Service unavailable");
 const now=Date.now();for(const [k,v] of windows)if(v.until<=now)windows.delete(k);
 const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown";
 const key=createHash("sha256").update(ip).digest("hex");const limit=windows.get(key)||{count:0,until:now+600000};if(limit.count>=3||(!windows.has(key)&&windows.size>=1000))return reply(429,"Try again later");limit.count++;windows.set(key,limit);
 const allowedByWindow=await windowAllowed(ip,'contact');
 if(allowedByWindow===false)return reply(429,"Try again later");
 if(allowedByWindow===null)return reply(503,"Service unavailable");
 const transport=nodemailer.createTransport({host:"smtpout.secureserver.net",port:465,secure:true,auth:{user,pass:password},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:12000,tls:{rejectUnauthorized:true,minVersion:"TLSv1.2"},disableFileAccess:true,disableUrlAccess:true});
 try{const info=await transport.sendMail({from:{name:"Dungeon Diaries",address:user},to:CONTACT_EMAIL,replyTo:{name:name||"Visitor",address:email},subject:"[Dungeon Diaries] "+subject,text:"Name: "+(name||"—")+"\nEmail: "+email+"\nSubject: "+subject+(house?"\nHogwarts house: "+house:"")+"\n\n"+message});if(!info.accepted?.length)return reply(502,"Delivery not accepted");return reply(200,"Accepted")}catch{return reply(502,"Delivery could not be confirmed")}finally{transport.close()}
}
