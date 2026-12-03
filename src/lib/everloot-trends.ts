import type {EverlootCensus} from "./everloot-census";
export type Snapshot={capturedAt:string;scope:string;window:string;data:EverlootCensus};
export type TrendPoint={day:string;value:number|null;sample:number};
const DAY=86400000;
export function dailyTrend(history:readonly Snapshot[],name:string,days:7|30|90,metric:"share"|"count"):TrendPoint[]{
 const daily=new Map<string,Snapshot>();
 for(const row of history){
  if(row.scope!=="all"||row.window!=="week"||row.data.source!=="everloot"||!Number.isFinite(Date.parse(row.data.dataAsOf)))continue;
  const key=new Date(row.data.dataAsOf).toISOString().slice(0,10),old=daily.get(key);
  if(!old||Date.parse(row.data.dataAsOf)>Date.parse(old.data.dataAsOf))daily.set(key,row);
 }
 const rows=[...daily.entries()].sort(([a],[b])=>a.localeCompare(b));if(!rows.length)return [];
 const last=Date.parse(rows[rows.length-1][0]),first=last-(days-1)*DAY;
 return rows.filter(([day])=>Date.parse(day)>=first).map(([day,row])=>({day,value:row.data.classes.find(c=>c.label===name)?.[metric]??null,sample:row.data.characters}));
}
export function trendDelta(points:readonly TrendPoint[]){
 if(points.length<2)return null;
 const first=points[0],last=points[points.length-1];
 return first.value===null||last.value===null?null:last.value-first.value;
}
export function contiguousSegments(points:readonly TrendPoint[]){
 const result:TrendPoint[][]=[];let segment:TrendPoint[]=[];
 for(const p of points){
  if(p.value===null||(segment.length&&Date.parse(p.day)-Date.parse(segment[segment.length-1].day)!==DAY)){if(segment.length)result.push(segment);segment=[];}
  if(p.value!==null)segment.push(p);
 }
 if(segment.length)result.push(segment);return result;
}
