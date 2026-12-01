import test from "node:test";
import assert from "node:assert/strict";
import {reconciliationSnapshot as s,reconciliationTotals} from "../src/lib/forge-reconciliation-snapshot.ts";
test("reconciliation coverage is partitioned without promoting a match",()=>{assert.deepEqual(reconciliationTotals(),{candidates:1961,singleReference:1072,ambiguous:46,unmatched:843});for(const r of s.season15.rows)assert.equal(r.candidates,r.singleReference+r.ambiguous+r.unmatched);assert.equal(s.season15.publishable,0);assert.equal(s.season16.publishable,0);assert.equal(s.season16.indexedReferences,0)});
test("boot discrepancy snapshot is internally consistent",()=>{assert.equal(s.boots.conflicts+s.boots.agreement,s.boots.singleReference);assert.equal(s.boots.singleReference+s.boots.unmatched,s.boots.legacy)});
