// Usage: node scripts/check-seo.mjs [origin] [--sample]
// Defaults to the public production site; preview origin may also be used.
// Canonical URLs must point to the public site even when testing a preview.
const args = process.argv.slice(2);
const canonicalOrigin = "https://zindangunlukleri.com";
const target = new URL(args.find(a => !a.startsWith("--")) || canonicalOrigin).origin;
const sample = args.includes("--sample");
const errors = [], warnings = [];
const decode = s => s.replace(/&amp;|&quot;|&#39;|&apos;|&lt;|&gt;|&#x[0-9a-f]+;|&#\d+;/gi, m => {
  const entities = {"&amp;":"&","&quot;":'"',"&#39;":"'","&apos;":"'","&lt;":"<","&gt;":">"};
  if (m in entities) return entities[m];
  const n = m.startsWith("&#x") ? parseInt(m.slice(3,-1),16) : Number(m.slice(2,-1));
  return Number.isInteger(n) && n >= 0 && n <= 0x10ffff ? String.fromCodePoint(n) : m;
});
const attrs = tag => Object.fromEntries([...tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3]??m[4])]));
const key = value => { const u = new URL(value); return u.origin + (u.pathname.replace(/\/$/,"") || "/") + u.search; };
async function get(path) {
  const headers = {"user-agent":"DungeonDiaries-SEO-Check/1.0"};
  // Optional trusted automation bypass supplied by CI; never print the value.
  if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET && target !== canonicalOrigin && new URL(target).hostname.endsWith(".vercel.app")) headers["x-vercel-protection-bypass"] = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  const res = await fetch(new URL(path,target),{headers,redirect:"manual",signal:AbortSignal.timeout(30000)});
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.text();
}
const xml = await get("/sitemap.xml");
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m=>{
  const loc = m[1].match(/<loc>([\s\S]*?)<\/loc>/)?.[1];
  if (!loc) throw new Error("Sitemap entry missing loc");
  const langs = Object.fromEntries([...m[1].matchAll(/<xhtml:link\b[^>]*>/gi)].map(x=>attrs(x[0])).filter(x=>x.hreflang&&x.href).map(x=>[x.hreflang,x.href]));
  return {url:key(decode(loc)),langs};
});
if (!entries.length) throw new Error("Empty sitemap");
const byUrl = new Map(entries.map(x=>[x.url,x]));
if (byUrl.size !== entries.length) errors.push("Duplicate sitemap URLs");
for (const e of entries) {
  const check = (ok,msg) => {if(!ok) errors.push(e.url+": "+msg);};
  check(new URL(e.url).origin===canonicalOrigin,"wrong sitemap origin");
  check(e.langs["x-default"] && e.langs.tr && key(e.langs["x-default"])===key(e.langs.tr),"missing or incorrect x-default");
  check(Object.entries(e.langs).some(([l,u])=>l!=="x-default"&&key(u)===e.url),"missing self hreflang");
  for (const [lang,u] of Object.entries(e.langs)) {
    const other=byUrl.get(key(u));
    check(other && Object.values(other.langs).some(v=>key(v)===e.url),"non-reciprocal alternate "+lang);
  }
}
const robots=await get("/robots.txt");
if (!robots.includes("Sitemap: "+canonicalOrigin+"/sitemap.xml")) errors.push("robots.txt missing canonical sitemap");
const selected=sample ? entries.filter(e=>["/","/en","/de","/oyun/diablo-4","/en/games/diablo-4","/de/spiele/diablo-4","/oyun/spiritborn-quill-volley-leveling","/en/games/dnd-wow-organized-play-november-2026","/de/spiele/hub/world-of-warcraft"].includes(new URL(e.url).pathname)) : entries;
if (!selected.length) throw new Error("No pages selected");
let tested=0;
async function checkPage(e) {
  const check=(ok,msg)=>{if(!ok) errors.push(e.url+": "+msg);};
  try {
    const raw=await get(new URL(e.url).pathname);
    const html=raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"");
    const titles=[...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    check(titles.length===1,"expected exactly one title");
    const title=decode(titles[0]?.[1]??"").trim();
    check(title.length>0&&[...title].length<=60,"title outside 1–60 characters");
    check((html.match(/<h1\b/gi)||[]).length===1,"expected exactly one H1");
    const images=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>attrs(m[0]));
    check(images.every(i=>Object.hasOwn(i,"alt")),"image missing alt attribute");
    const empty=images.filter(i=>i.alt==="").length;
    if(empty) warnings.push(e.url+": "+empty+" empty alt (review decorative intent)");
    const links=[...html.matchAll(/<link\b[^>]*>/gi)].map(m=>attrs(m[0]));
    const canon=links.filter(l=>l.rel==="canonical");
    check(canon.length===1&&canon[0].href&&key(canon[0].href)===e.url,"incorrect canonical");
    const alternates=links.filter(l=>l.rel==="alternate"&&l.hreflang);
    for (const [lang,url] of Object.entries(e.langs)) {
      check(alternates.some(l=>l.hreflang===lang&&l.href&&key(l.href)===key(url)),"HTML hreflang mismatch: "+lang);
    }
    const schemas = [];
    for (const match of raw.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try { const data=JSON.parse(match[1]); schemas.push(...(data["@graph"]??[data])); }
      catch { errors.push(e.url+": invalid JSON-LD"); }
    }
    check(schemas.some(s=>s["@type"]==="Organization"),"missing Organization schema");
    check(schemas.some(s=>s["@type"]==="WebSite"),"missing WebSite schema");
    const path=new URL(e.url).pathname;
    if (/^\/(?:oyun|en\/games|de\/spiele)\/[^/]+$/.test(path)) {
      // The live analytics dashboard shares the article route but has no publication date.
      if (path.endsWith("/wow-forever-analytics")) {
        check(/<h1\b[^>]*>[^<]+<\/h1>/i.test(html), "missing dashboard heading");
        check(/<table\b/i.test(html), "missing analytics archive");
      } else {
        const article=schemas.find(s=>["NewsArticle","BlogPosting","Article"].includes(s["@type"]));
        check(article && article.headline && article.image?.length && article.author?.name && article.url && key(article.url)===e.url,"missing or incomplete Article schema");
        if(article&&!article.datePublished) warnings.push(e.url+": article datePublished absent");
      }
      check(schemas.some(s=>s["@type"]==="BreadcrumbList"&&s.itemListElement?.length>=2),"missing BreadcrumbList");
    }
    for(const property of ["og:title","og:description","og:image","og:url"]) {
      check([...html.matchAll(/<meta\b[^>]*>/gi)].map(m=>attrs(m[0])).some(m=>m.property===property&&m.content),"missing "+property);
    }
    tested++;
  } catch (err) {errors.push(e.url+": "+err.message);}
}
for(let i=0;i<selected.length;i+=5) await Promise.all(selected.slice(i,i+5).map(checkPage));
console.log(JSON.stringify({target,sitemapUrls:entries.length,pagesTested:tested,selected:selected.length,errors,warnings},null,2));
if(errors.length) process.exitCode=1;
