const {test}=require("node:test");
const assert=require("node:assert/strict");
const load=require("./load-lib.cjs");
const m=load("dune-review-news");
test("preserves the verified launch snapshot and full trilogy",()=>{
 const r=m.reviewSnapshots[0];
 assert.deepEqual([r.critic,r.criticCount,r.audience,r.verifiedAudienceMinimum,r.imdb,r.imdbVotesApprox,r.metascore,r.cinemaScore],[77,304,90,1000,7.9,61000,67,"A−"]);
 assert.deepEqual(m.trilogyRatings.slice(0,2).map(f=>[f.critic,f.audience]),[[83,90],[92,95]]);
 for(const locale of ["tr","en","de"])assert.ok(m.reviewCopy[locale].summary&&m.reviewCopy[locale].title);
});
test("publishes once, only marks a later date as an update, sorts latest first",()=>{
 const publishedAt=m.reviewDates.publishedAt;
 assert.equal(publishedAt,"2026-12-21");
 assert.equal(m.editorialUpdate(m.reviewDates),undefined);
 assert.equal(m.editorialUpdate({publishedAt,updatedAt:publishedAt}),undefined);
 assert.equal(m.editorialUpdate({publishedAt,updatedAt:"2026-12-25"}),"2026-12-25");
 assert.equal(m.newestEditorialFirst({publishedAt},{publishedAt:"2026-12-14"}),-1);
 assert.equal(m.newestEditorialFirst({publishedAt},{publishedAt:"2026-12-14",updatedAt:"2026-12-25"}),1);
});
