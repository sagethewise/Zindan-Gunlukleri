// Manual collector; no scheduler or credentials required. Run from repo root: node scripts/collect-everloot.cjs
const fs=require("node:fs"),path=require("node:path"),Module=require("node:module"),ts=require("typescript");
const root=path.resolve(__dirname,".."),src=path.join(root,"src/lib/everloot-census.ts"),target=path.join(root,"src/lib/everloot-history.json");
const compiled=ts.transpileModule(fs.readFileSync(src,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod=new Module(src,module);mod._compile(compiled,src);
async function collect(){
 const response=await fetch("https://everloot.app/api/tools/population",{headers:{Accept:"application/json"},signal:AbortSignal.timeout(10000)});
 if(!response.ok||response.headers.get("x-everloot-licence")!=="CC BY-SA 4.0")throw Error("Upstream or license check failed");
 const body=await response.json();if(body?.answer?.page)body.answer.page.licence="CC BY-SA 4.0";
 const data=mod.exports.normalizeEverloot(body);if(!data)throw Error("Invalid upstream schema");
 const capturedAt=new Date().toISOString(),day=data.dataAsOf.slice(0,10),history=JSON.parse(fs.readFileSync(target,"utf8"));
 const old=history.find(x=>x.scope==="all"&&x.window==="week"&&x.data.dataAsOf.slice(0,10)===day);
 if(old&&Date.parse(old.data.dataAsOf)>=Date.parse(data.dataAsOf)){console.log("No newer daily snapshot");return;}
 const next=history.filter(x=>!(x.scope==="all"&&x.window==="week"&&x.data.dataAsOf.slice(0,10)===day));
 next.push({capturedAt,scope:"all",window:"week",data});next.sort((a,b)=>a.data.dataAsOf.localeCompare(b.data.dataAsOf));
 fs.writeFileSync(target+".tmp",JSON.stringify(next,null,2)+"\n");fs.renameSync(target+".tmp",target);
 console.log("Saved Everloot weekly snapshot:",data.dataAsOf);
}
collect().catch(e=>{console.error(e.message);process.exitCode=1});
