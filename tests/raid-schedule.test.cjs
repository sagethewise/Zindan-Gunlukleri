const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Module=require('node:module');
const ts=require('typescript');
const filename=path.resolve(__dirname,'../src/lib/raid-schedule.ts');
const m=new Module(filename,module);
m._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
const {RAID_LAUNCH,nextRaidReset}=m.exports;
const iso=(now,region)=>new Date(nextRaidReset(Date.parse(now),region)).toISOString();
test('global launch and first regional weekly resets',()=>{
 assert.equal(new Date(RAID_LAUNCH).toISOString(),'2026-12-09T23:00:00.000Z');
 for(const [r,expected] of Object.entries({na:'2026-12-15T15:00:00.000Z',eu:'2026-12-16T04:00:00.000Z',kr:'2026-12-16T23:00:00.000Z',tw:'2026-12-16T23:00:00.000Z'})){
  assert.equal(iso('2026-12-08T00:00:00Z',r),expected);
  assert.equal(iso('2026-12-09T23:00:00Z',r),expected);
 }
});
test('reset advances at the exact boundary and follows local DST',()=>{
 assert.equal(iso('2026-12-16T03:59:59Z','eu'),'2026-12-16T04:00:00.000Z');
 assert.equal(iso('2026-12-16T04:00:00Z','eu'),'2026-12-23T04:00:00.000Z');
 assert.equal(iso('2027-07-01T00:00:00Z','na'),'2027-07-06T14:00:00.000Z');
 assert.equal(iso('2027-07-01T00:00:00Z','eu'),'2027-07-07T03:00:00.000Z');
 assert.equal(iso('2027-07-01T00:00:00Z','kr'),'2027-07-07T23:00:00.000Z');
});
