// Run the dependency-free Forge regression suite during preview builds.
import {spawnSync} from "node:child_process";
if(process.env.VERCEL_ENV==="preview"){
 const result=spawnSync("npm",["run","test:forge"],{stdio:"inherit"});
 if(result.error)throw result.error;
 process.exitCode=result.status??1;
}
