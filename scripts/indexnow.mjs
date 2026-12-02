import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
const origin = "https://zindangunlukleri.com";
const host = new URL(origin).hostname;
const key = "7f3637541920f3a5002bd63afead4545";
const keyLocation = origin + "/" + key + ".txt";
const args = process.argv.slice(2);
const submit = args.includes("--submit");
const base = args.find(a => !a.startsWith("--"));
if (!base || base.startsWith("-")) throw new Error("Usage: node scripts/indexnow.mjs <previous-production-commit> [--submit]");
const git = (...args) => execFileSync("git", args, {encoding:"utf8"}).trim();
const previous = git("rev-parse","--verify",base+"^{commit}");
const head = git("rev-parse","HEAD");
git("merge-base","--is-ancestor",previous,head);
const changed = git("diff","--name-only","--no-renames",previous,head,"--","content/oyun","content/translations").split("\n").filter(Boolean);
const routes = { tr:"/oyun/", en:"/en/games/", de:"/de/spiele/" };
const candidates = new Map();
for (const file of changed) {
  const tr = file.match(/^content\/oyun\/([a-zA-Z0-9-]+)\.md$/);
  const other = file.match(/^content\/translations\/(en|de)\/([a-zA-Z0-9-]+)\.md$/);
  if (tr) {
    for (const locale of Object.keys(routes)) {
      const slug = tr[1], source = "content/oyun/"+slug+".md";
      const translation = locale==="tr" ? source : "content/translations/"+locale+"/"+slug+".md";
      const existed = [source,translation].every(p=>{try{git("cat-file","-e",previous+":"+p);return true;}catch{return false;}});
      const exists = existsSync(source)&&existsSync(translation);
      if (exists||existed) candidates.set(origin+routes[locale]+slug, exists);
    }
  } else if (other) {
    const [,locale,slug]=other;
    candidates.set(origin+routes[locale]+slug, existsSync(file)&&existsSync("content/oyun/"+slug+".md"));
  }
}
// A dry run never makes a network request.
console.log(JSON.stringify({previous,head,mode:submit?"submit":"dry-run",candidates:[...candidates].map(([url,exists])=>({url,expected:exists?"published":"removed"}))},null,2));
if (!submit || !candidates.size) process.exit(0);
const get= (url,method="GET")=>fetch(url,{method,redirect:"manual",signal:AbortSignal.timeout(30000)});
const verification=await get(keyLocation);
if(!verification.ok || (await verification.text()).trim()!==key) throw new Error("IndexNow key is not deployed on production");
const sitemap=await get(origin+"/sitemap.xml");
if(!sitemap.ok) throw new Error("Production sitemap unavailable");
const live=new Set([... (await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const urls=[];
for(const [url,exists] of candidates) {
  const response=await get(url);
  if(exists && response.ok && live.has(url)) urls.push(url);
  else if(!exists && !live.has(url) && ([404,410].includes(response.status) || (response.ok && /<meta\\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(await response.text())))) urls.push(url);
  else throw new Error("Production does not match expected publication state: "+url+" ("+response.status+")");
  if (!response.bodyUsed) await response.body?.cancel();
}
for(let i=0;i<urls.length;i+=10000){
  const response=await fetch("https://api.indexnow.org/indexnow",{method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify({host,key,keyLocation,urlList:urls.slice(i,i+10000)}),signal:AbortSignal.timeout(30000)});
  if(![200,202].includes(response.status)) throw new Error("IndexNow submission failed: HTTP "+response.status);
  console.log("IndexNow accepted "+urls.slice(i,i+10000).length+" URLs (HTTP "+response.status+"); indexing not guaranteed.");
}
