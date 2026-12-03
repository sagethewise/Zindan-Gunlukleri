export type TalentTreeSummary={name:string;talents:number;ranks:number;changes:number};
export type TalentCatalog={source:"Talents Forever";license:"CC-BY-4.0";generated:string;classes:{name:string;trees:TalentTreeSummary[]}[]};
const obj=(v:unknown):Record<string,unknown>|null=>v!==null&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:null;
const names=["Druid","Hunter","Mage","Paladin","Priest","Rogue","Shaman","Warlock","Warrior"];
export function normalizeTalentCatalog(value:unknown):TalentCatalog|null{
 const root=obj(value),classes=obj(root?.talents),date=root?.generated;
 if(root?.license!=="CC-BY-4.0"||typeof date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||!classes)return null;
 const out:TalentCatalog["classes"]=[];
 for(const name of names){
  const entry=obj(classes[name]);if(!Array.isArray(entry?.trees)||entry.trees.length!==3)return null;
  const trees:TalentTreeSummary[]=[];
  for(const raw of entry.trees){const t=obj(raw);if(!t||typeof t.name!=="string"||!t.name.trim()||t.name.length>80||!Array.isArray(t.talents)||t.talents.length<1||t.talents.length>100||trees.some(x=>x.name===t.name))return null;
   let ranks=0,changes=0;for(const node of t.talents){const n=obj(node),max=n?.max;if(typeof max!=="number"||!Number.isSafeInteger(max)||max<1||max>10)return null;ranks+=max;if(["changed","new","moved"].includes(String(obj(n?.classic)?.status)))changes++;}
   trees.push({name:t.name,talents:t.talents.length,ranks,changes});
  }
  out.push({name,trees});
 }
 return {source:"Talents Forever",license:"CC-BY-4.0",generated:date,classes:out};
}
