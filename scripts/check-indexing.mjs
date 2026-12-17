import assert from 'node:assert/strict'
const origin='https://zindangunlukleri.com'
const get=async path=>fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(20000)})
const www=await get('https://www.zindangunlukleri.com/')
assert.equal(www.status,308)
assert.equal(new URL(www.headers.get('location')).href,origin+'/')
const map=await get('/sitemap.xml')
assert.equal(map.status,200)
const xml=await map.text()
const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const index=new Set(urls)
assert(index.size>100 && index.size===urls.length)
for(const url of index){
 const u=new URL(url)
 assert.equal(u.origin,origin)
 assert(!u.search&&!u.hash&&!/\/(admin|login|api|build-firini|build-forge|build-schmiede)(\/|$)/.test(u.pathname),url)
}
for(const m of xml.matchAll(/<xhtml:link\b[^>]*href="([^"]+)"/g))assert(index.has(m[1]),m[1])
const groups=new Map()
for(const [,entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)){
 const loc=entry.match(/<loc>(.*?)<\/loc>/)?.[1]
 const links=new Map([...entry.matchAll(/<xhtml:link\b[^>]+>/g)].map(([line])=>[line.match(/hreflang="([^"]+)"/)?.[1],line.match(/href="([^"]+)"/)?.[1]]))
 if(!links.size) continue
 const lang=new URL(loc).pathname.match(/^\/(en|de)(?:\/|$)/)?.[1]||'tr'
 assert.equal(links.get(lang),loc,loc)
 assert.equal(links.get('x-default'),links.get('tr'),loc)
 groups.set(loc,links)
}
assert(groups.size>=100)
for(const [url,links] of groups)for(const target of links.values())assert.deepEqual(groups.get(target),links,url)
const sample=new Set(['/', '/en','/de','/oyun','/en/games','/de/spiele',...urls.filter((_,i)=>i%Math.ceil(urls.length/12)===0)])
for(const path of sample){
 const url=new URL(path,origin)
 const r=await get(url)
 assert.equal(r.status,200,url.href)
 assert.equal(r.headers.get('x-content-type-options'),'nosniff',url.href)
 assert(!/noindex/i.test(r.headers.get('x-robots-tag')||''),url.href)
 const html=await r.text()
 const canonical=html.match(/<link[^>]*rel="canonical"[^>]*>/i)?.[0].match(/href="([^"]+)"/)?.[1]
 assert(canonical,url.href)
 assert.equal(new URL(canonical).href,url.href,url.href)
 assert(!/<meta[^>]*name="robots"[^>]*noindex/i.test(html),url.href)
 assert.equal(html.match(/<html[^>]*lang="([^"-]+)/)?.[1],url.pathname.match(/^\/(en|de)(?:\/|$)/)?.[1]||'tr',url.href)
 for(const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs))JSON.parse(m[1])
}
console.log(index.size,'sitemap URLs,',sample.size,'pages checked')
