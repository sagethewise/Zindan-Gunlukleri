import type {Locale} from "@/lib/i18n";
import {wowName} from "@/lib/wow-names-de";
import type {ClassQuest,ClassTrainer} from "@/lib/class-data";
import {neutralZones,questLevels,questRewards,trainerZones,type QuestLine,type TrainerZone} from "@/lib/class-quests";
import {everpath} from "./ClassShell";

const text=(locale:Locale)=>(tr:string,en:string,de:string)=>({tr,en,de})[locale];
const sideName=(side:string,locale:Locale)=>side==="A"?wowName("Alliance",locale):side==="H"?"Horde":text(locale)("İki taraf","Both factions","Beide Fraktionen");

export function ClassTrainers({locale,trainers}:{locale:Locale;trainers:ClassTrainer[]}){
 const t=text(locale),neutral=neutralZones(trainers);
 const kinds={portal:t("portal eğitmeni","portal trainer","Portallehrer"),pet:t("pet eğitmeni","pet trainer","Tierausbilder"),demon:t("demon eğitmeni","demon trainer","Dämonenausbilder")};
 const zone=(z:TrainerZone)=><li key={z.zone}><h4>{wowName(z.zone,locale)}</h4>{z.places.length?z.places.map(p=><div key={p.place} className="cg-place"><p>{wowName(p.place,locale)}</p><ul>{p.trainers.map(n=>{const note=[n.kind&&kinds[n.kind],n.basic&&t("6. seviyeye kadar","up to level 6","bis Stufe 6")].filter(Boolean).join(", ");return <li key={n.name}>{n.atlas?<a href={everpath+"/atlas?"+new URLSearchParams({mode:"npcs",zone:n.zone,q:n.name})}>{n.name}</a>:<strong>{n.name}</strong>}<span>{n.x.toFixed(1)}, {n.y.toFixed(1)}{note&&" · "+note}</span></li>})}</ul></div>):<p className="cg-none">{t("Bu sınıfın eğitmeni yok.","No trainer for this class.","Kein Lehrer für diese Klasse.")}</p>}</li>;
 return <><div className="cg-split">{(["A","H"] as const).map(side=>{const {cities,other}=trainerZones(trainers,side);return <div key={side} data-side={side}><h3>{sideName(side,locale)}</h3><ul className="cg-zones">{cities.map(zone)}{other.map(zone)}</ul></div>})}</div>
  {neutral.length>0&&<div className="cg-neutral"><h3>{sideName("",locale)}</h3><ul className="cg-zones cg-zones--wide">{neutral.map(zone)}</ul></div>}</>;
}

function Line({line,locale,first}:{line:QuestLine;locale:Locale;first?:boolean}){
 const t=text(locale),{name,quests}=line,url=(q:ClassQuest)=>everpath+"/quests/"+q[0];
 const place=(q:ClassQuest)=>q[4]&&wowName(q[4],locale);
 const giver=(q:ClassQuest)=>q[5].startsWith("*")?t("Eşyayla başlar","Starts from an item","Beginnt mit einem Gegenstand"):[first&&q[5],place(q)].filter(Boolean).join(", ");
 if(quests.length===1)return <><a href={url(quests[0])}>{name}</a>{giver(quests[0])&&<span>{giver(quests[0])}</span>}</>;
 const mixed=new Set(quests.map(q=>q[3])).size>1;
 const places=quests.map(q=>[mixed&&sideName(q[3],locale),place(q)].filter(Boolean).join(" · "));
 // Steps that follow each other are numbered; parallel versions are told apart by where they start.
 const steps=!mixed&&quests.filter(q=>!q[7]).length===1,numbered=steps||quests.length>4&&!mixed||places.includes("");
 const labels=places.map((p,i)=>{if(numbered&&!mixed)return String(i+1);const same=places.slice(0,i).filter(x=>x===p).length;return same?`${p} ${same+1}`:p});
 return <><strong>{name}</strong><span className={numbered&&!mixed?"cg-steps":"cg-starts"}>{steps&&<small>{t(`${quests.length} adım`,`${quests.length} steps`,`${quests.length} Schritte`)}</small>}{quests.map((q,i)=><a key={q[0]} href={url(q)} aria-label={`${name}, ${labels[i]}`}>{labels[i]}</a>)}</span></>;
}

export function ClassQuests({locale,quests}:{locale:Locale;quests:ClassQuest[]}){
 const t=text(locale),rewards=questRewards(quests);
 const titles={set2:wowName("Dungeon Set 2",locale),zulgurub:"Zul’Gurub",ahnqiraj:"Ahn’Qiraj",atiesh:"Atiesh"};
 return <><div className="cg-levels">{questLevels(quests).map(({level,sides})=><section key={level} className="cg-level"><h3>{level?t("Seviye","Level","Stufe")+" "+level:t("Seviyesi kayıtlı değil","Level not recorded","Stufe nicht erfasst")}</h3>
  <div className={"cg-sides"+(sides.length===1?" is-single":"")}>{sides.map(({side,chains})=><div key={side||"both"} data-side={side||undefined}><h4>{sideName(side,locale)}</h4><div className="cg-chains">{chains.map((lines,i)=>lines.length===1?<p key={i} className="cg-one"><Line line={lines[0]} locale={locale} first/></p>:<ol key={i}>{lines.map((line,j)=><li key={line.name}><Line line={line} locale={locale} first={j===0}/></li>)}</ol>)}</div></div>)}</div></section>)}</div>
  {rewards.length>0&&<section className="cg-rewards"><h3>{t("58-60 set ve raid ödülleri","Set and raid rewards at 58-60","Set- und Raid-Belohnungen ab 58")}</h3><div>{rewards.map(({kind,lines})=><div key={kind}><h4>{titles[kind]}</h4><ul>{lines.map(line=><li key={line.name}><Line line={line} locale={locale}/></li>)}</ul></div>)}</div></section>}</>;
}
