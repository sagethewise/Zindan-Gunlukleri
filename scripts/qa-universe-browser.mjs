// Optional release smoke test. Run with Playwright installed in a local QA environment.
// QA_BASE_URL must point to an approved preview or local server.
// For protected previews use a local Vercel-authenticated browser or an origin-scoped
// QA_VERCEL_OIDC_TOKEN; never commit or print authentication tokens.
import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = new URL(process.env.QA_BASE_URL || "http://localhost:3000");
const widths = [320,390,768,1024,1440,1920];
const locales = [
  ["tr","/evrenler","Karakter ara","Sonraki","Önceki","Kanatlı Aslan"],
  ["en","/en/universes","Search characters","Next","Previous","Winged Lion"],
  ["de","/de/welten","Figuren suchen","Weiter","Zurück","Geflügelter Löwe"],
];
const browser = await chromium.launch({headless:true});
const results=[];
async function check(name,run){try{await run();results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:e.message});}}
async function context(width){
 const c=await browser.newContext({viewport:{width,height:900},reducedMotion:"no-preference"});
 if(process.env.QA_VERCEL_OIDC_TOKEN) await c.route("**/*",route=>{
  const req=route.request();
  return route.continue({headers:new URL(req.url()).origin===base.origin?{...req.headers(),"x-vercel-trusted-oidc-idp-token":process.env.QA_VERCEL_OIDC_TOKEN}:req.headers()});
 });
 return c;
}
async function go(page,path){const response=await page.goto(new URL(path,base),{waitUntil:"domcontentloaded"});assert.equal(response?.status(),200);}
try{
 for(const width of widths){
  const c=await context(width);const page=await c.newPage();
  try{
   await check("Falin reader / "+width,async()=>{
    await go(page,"/evrenler/hub/anime/delicious-in-dungeon/character-falin");
    const reader=page.locator('[class*="characterReader"]');
    await reader.waitFor({state:"visible"});
    assert(await reader.locator("h1").isVisible());
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
    assert.equal(overflow,false,"Horizontal page overflow");
    const rect=await reader.boundingBox();assert(rect&&rect.width<=1441,"Reader exceeds safe area");
    const spoilers=reader.locator("details[data-nosnippet]");assert(await spoilers.count()>0);
    assert.equal(await reader.locator("details[open]").count(),0);
    const variant=spoilers.filter({has:page.locator("h2",{hasText:/Falin.*Chimera/i})});
    assert.equal(await variant.count(),1);
    const heading=variant.locator("h2").first();assert.equal(await heading.isVisible(),false);
    await variant.locator("summary").click();assert.equal(await heading.isVisible(),true);
    await variant.locator("summary").click();assert.equal(await heading.isVisible(),false);
   });
   await check("Hogwarts crest stage / "+width,async()=>{
    await go(page,"/evrenler/hub/fantastik/harry-potter");
    const stage=page.locator('[class*="hogwartsHouseStage"]').first();
    await stage.scrollIntoViewIfNeeded();
    assert.equal(await stage.locator("[data-house]").count(),4);
    await page.waitForFunction(()=>{const s=document.querySelector('[class*="hogwartsHouseStage"]');return s&&[...s.querySelectorAll("[data-house]")].every(e=>Number(getComputedStyle(e).opacity)>.95);},{},{timeout:10000});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
   });
  }finally{await c.close();}
 }
 for(const [lang,prefix,search,next,prev,title] of locales){
  const c=await context(390);const page=await c.newPage();
  try{
   await check("Character pagination and search / "+lang,async()=>{
    await go(page,prefix+"/hub/anime/delicious-in-dungeon#characters");
    const input=page.getByRole("textbox",{name:search,exact:true});
    await input.waitFor({state:"visible"});
    const dir=page.locator('[class*="CharacterGlassGrid_directory"]').filter({has:input});
    const cards=dir.locator('[class*="CharacterGlassGrid_card"]');
    assert.equal(await cards.count(),24);
    await dir.getByRole("button",{name:next,exact:true}).click();
    assert((await cards.count())>0&&(await cards.count())<=24);
    await input.fill(title);
    assert.equal(await cards.count(),1);
    assert.equal(await dir.getByRole("button",{name:prev,exact:true}).count(),0);
    await input.clear();assert.equal(await cards.count(),24);
    assert(await dir.getByRole("button",{name:prev,exact:true}).isDisabled());
   });
   await check("Localized title and metadata / "+lang,async()=>{
    await go(page,prefix+"/hub/anime/delicious-in-dungeon/character-winged-lion");
    assert.equal(await page.locator('[class*="characterReader"] h1').innerText(),title);
    assert((await page.title()).includes(title));
    assert.equal(await page.locator("html").getAttribute("lang"),lang);
    assert.equal(await page.locator('head link[rel="alternate"][hreflang]').count(),4);
   });
  }finally{await c.close();}
 }
}finally{await browser.close();}
console.log(JSON.stringify({passed:results.filter(x=>x.pass).length,total:results.length,results},null,2));
if(results.some(x=>!x.pass))process.exitCode=1;
