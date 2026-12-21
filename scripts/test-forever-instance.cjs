const {mkdtempSync,rmSync}=require("node:fs");
const {tmpdir}=require("node:os");
const {join}=require("node:path");
const {execFileSync}=require("node:child_process");
const out=mkdtempSync(join(tmpdir(),"dd-forever-"));
try{
 execFileSync(process.execPath,[require.resolve("typescript/bin/tsc"),"--module","commonjs","--target","es2022","--outDir",out,"--skipLibCheck","--esModuleInterop","--resolveJsonModule","--strict","src/lib/forever/repository.ts","src/lib/forever/instance-model.ts","src/lib/forever/instance-service.ts","src/lib/forever/instance-access-service.ts","src/lib/forever/quest-service.ts","src/lib/forever/quest-graph-service.ts","src/lib/forever/item-service.ts","src/lib/forever/relationship-service.ts","src/lib/forever/spell-service.ts","src/lib/forever/profession-service.ts","src/lib/forever/npc-service.ts","src/lib/forever/class-service.ts","src/lib/forever/journey-service.ts","src/lib/forever/reputation-service.ts","node_modules/next/types/global.d.ts"],{stdio:"inherit"});
 execFileSync(process.execPath,["--test","tests/forever-instance.test.cjs","tests/forever-catalogue.test.cjs","tests/forever-quest-graph.test.cjs","tests/forever-spell-profession.test.cjs","tests/forever-npc.test.cjs","tests/forever-class-reputation.test.cjs","tests/forever-journey.test.cjs","tests/quest-eligibility.test.mjs","tests/quest-progress.test.mjs"],{stdio:"inherit",env:{...process.env,FOREVER_TEST_OUT:out}});
 const guideOut=join(out,"guide");
 execFileSync(process.execPath,[require.resolve("typescript/bin/tsc"),"--module","commonjs","--target","es2022","--outDir",guideOut,"--skipLibCheck","--esModuleInterop","--resolveJsonModule","--strict","src/lib/dungeon-details.ts","src/lib/forever/instance-presentation.ts"],{stdio:"inherit"});
 execFileSync(process.execPath,["--test","tests/forever-instance-identities.test.cjs"],{stdio:"inherit",env:{...process.env,FOREVER_TEST_OUT:guideOut}});
}finally{rmSync(out,{recursive:true,force:true})}
