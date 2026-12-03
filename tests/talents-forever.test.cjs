const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),Module=require("node:module"),ts=require("typescript");
const file=path.resolve(__dirname,"../src/lib/talents-forever.ts"),mod=new Module(file,module);
mod._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {normalizeTalentCatalog}=mod.exports;
const names=["Druid","Hunter","Mage","Paladin","Priest","Rogue","Shaman","Warlock","Warrior"];
const fixture=()=>({license:"CC-BY-4.0",generated:"2026-11-27",talents:Object.fromEntries(names.map(n=>[n,{trees:["One","Two","Three"].map(name=>({name,talents:[{max:3,desc:["excluded"],classic:{status:"changed"}},{max:1,classic:{status:"same"}}]}))}]))});
test("only normalized counts and names survive",()=>{const d=normalizeTalentCatalog(fixture());assert.equal(d.classes.length,9);assert.deepEqual(d.classes[0].trees[0],{name:"One",talents:2,ranks:4,changes:1});assert.ok(!JSON.stringify(d).includes("excluded"));});
test("reject wrong license, incomplete trees and invalid ranks",()=>{const d=fixture();d.license="restricted";assert.equal(normalizeTalentCatalog(d),null);const e=fixture();e.talents.Hunter.trees.pop();assert.equal(normalizeTalentCatalog(e),null);const f=fixture();f.talents.Hunter.trees[0].talents[0].max=0;assert.equal(normalizeTalentCatalog(f),null);});
