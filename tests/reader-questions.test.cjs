const test=require('node:test');
const assert=require('node:assert/strict');
const load=require('./load-lib.cjs');
const {readerQuestions}=load('reader-questions');
const pages=[['harry-potter','films'],['harry-potter','hogwarts'],['harry-potter','harry-potter-series'],['lord-of-the-rings','ring'],['dune','prophecy']];

test('searched universe pages answer four questions in every language',()=>{
 for(const [world,slug] of pages)for(const locale of ['tr','en','de']){const items=readerQuestions(world,slug,locale);assert.equal(items.length,4,world+'/'+slug);
  for(const {question,answer} of items){assert.ok(question.endsWith('?')&&question.length<=90,question);assert.ok(answer.length>=80&&answer.length<=520,question+' '+answer.length);assert.doesNotMatch(question+answer,/[—→]|https?:/)}}
});
test('a page without questions gets an empty list',()=>assert.deepEqual(readerQuestions('dune','unknown','de'),[]));
