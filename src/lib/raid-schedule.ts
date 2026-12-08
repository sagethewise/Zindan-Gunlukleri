// Blizzard: https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-go-live-december-9
export const RAID_LAUNCH=Date.parse("2026-12-09T23:00:00Z");
export const RAID_REGIONS={
 eu:{zone:"Europe/Paris",firstDay:16,hour:5},
 na:{zone:"America/Los_Angeles",firstDay:15,hour:7},
 kr:{zone:"Asia/Seoul",firstDay:17,hour:8},
 tw:{zone:"Asia/Taipei",firstDay:17,hour:7},
} as const;
export type RaidRegion=keyof typeof RAID_REGIONS;
const WEEK=7*86400000;
const formatters=new Map<string,Intl.DateTimeFormat>();
function wallClock(utc:number,zone:string){
 let f=formatters.get(zone);
 if(!f){f=new Intl.DateTimeFormat("en-GB",{timeZone:zone,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});formatters.set(zone,f)}
 const p=Object.fromEntries(f.formatToParts(utc).map(x=>[x.type,Number(x.value)]));
 return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
}
// Use regional wall-clock time; seasonal clock changes are estimates pending Blizzard confirmation.
// Korea/Taiwan's December 10 reset coincides with launch, so their next reset is December 17.
export function nextRaidReset(now:number,region:RaidRegion){
 const r=RAID_REGIONS[region], first=Date.UTC(2026,11,r.firstDay,r.hour);
 const localNow=wallClock(Math.max(now,RAID_LAUNCH),r.zone);
 let n=Math.max(0,Math.floor((localNow-first)/WEEK));
 for(;;n++){
   const local=first+n*WEEK;
   let utc=local;
   for(let i=0;i<3;i++)utc+=local-wallClock(utc,r.zone);
   if(utc>now&&utc>RAID_LAUNCH)return utc;
 }
}
