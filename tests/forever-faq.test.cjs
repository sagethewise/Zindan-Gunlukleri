const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const load=require('./load-lib.cjs');
const {foreverFaq,faqFor}=load('forever-faq'),{isInstancePage}=load('instance-pages'),{classGuides}=load('class-pages');

test('every question belongs to a page that exists and is complete in three languages',()=>{
 for(const [page,items] of Object.entries(foreverFaq)){const [kind,slug]=page.split('/');
  assert.ok(kind==='class'?Object.hasOwn(classGuides,slug):isInstancePage(kind,slug),page);assert.ok(items.length>=2&&items.length<=5,page);
  for(const f of items)for(let i=0;i<3;i++){assert.ok(f.q[i].endsWith('?')&&f.q[i].length<=90,f.q[i]);assert.ok(f.a[i].length>=80&&f.a[i].length<=520,page+' '+f.a[i].length);assert.doesNotMatch(f.q[i]+f.a[i],/[—→]|https?:/)}
  for(const f of items)if(f.more){assert.ok(fs.existsSync('content/oyun/'+f.more[0]+'.md'),f.more[0]);assert.ok(f.more[1].every(Boolean))}}
});
test('no question is asked on two pages',()=>{for(const i of [0,1,2]){const all=Object.values(foreverFaq).flat().map(f=>f.q[i]);assert.equal(new Set(all).size,all.length)}});
test('a page without questions gets an empty list',()=>{assert.deepEqual(faqFor('dungeon/unknown','de'),[]);assert.equal(faqFor('class/mage','en').length,3)});
