import test from "node:test";
import assert from "node:assert/strict";
import {referenceTables,referenceEntries,referenceSelect} from "../src/lib/forge-preview-catalog.ts";
import {filterCatalog,defaultFilter,parsePublicCatalog} from "../src/lib/forge-catalog.ts";
import {skillClassCounts,skillDescription} from "../src/lib/forge-skill-reference.ts";
const table=referenceTables.find(t=>t.table==="d4_skills_tr");
test("skill references preserve original-language descriptions without inferred classifications",()=>{const [e]=referenceEntries(table,[{id:42,name_en:"Example Skill",class_key:"druid",description_tr:"Örnek açıklama",rank:5,classification:"active",raw:"private"}]);assert.equal(e.skillReference.classification,"unclassified");assert.deepEqual(skillDescription(e,"en"),{language:"tr",text:"Örnek açıklama"});assert.equal(e.skillReference.rank,undefined);assert.equal(e.patch,"Unverified");assert.equal(filterCatalog([e],"en",{...defaultFilter,query:"açıklama"}).length,1);assert.ok(!JSON.stringify(e).includes("private"));assert.throws(()=>parsePublicCatalog({version:1,entries:[e]}))});
test("coverage shows only records loaded for each class",()=>{const entries=referenceEntries(table,[{id:1,name_en:"Skill",class_key:"druid"},{id:2,name_en:"Skill",class_key:"barbarian"}]);assert.deepEqual(skillClassCounts(entries,["barbarian","druid","necromancer"]),{barbarian:1,druid:1,necromancer:0});assert.ok(referenceSelect(table).includes("description_tr"));assert.ok(!referenceSelect(table).includes("raw"))});
