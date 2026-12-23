// Original planner. Rank and gate data cross-checked against live-client
// references, 2026-12-06. No third-party script or calculator is embedded.
export const LEGACY_CAP=16;
export const TREES=["professions","adventure","resourcefulness"] as const;
export type Tree=typeof TREES[number];
export type Allocation=Record<string,number>;
export type Perk={id:string;name:string;tree:Tree;max:number;gate:number;requires:string|null;effect:[string,string,string]};
export const PERKS:Perk[]=[
  {
    "id": "working",
    "name": "Working Overtime",
    "tree": "professions",
    "max": 5,
    "gate": 0,
    "requires": null,
    "effect": [
      "Skill-up olasılığı +{v}%.",
      "+{v}% skill-up chance.",
      "Fertigkeitsanstieg +{v} %."
    ]
  },
  {
    "id": "harvest",
    "name": "Bountiful Harvest",
    "tree": "professions",
    "max": 5,
    "gate": 0,
    "requires": null,
    "effect": [
      "Scarce gathering malzemeleri bulma olasılığı +{v}%.",
      "+{v}% chance of scarce gathering materials.",
      "Chance auf seltene Sammelmaterialien +{v} %."
    ]
  },
  {
    "id": "chef",
    "name": "Master Chef",
    "tree": "professions",
    "max": 5,
    "gate": 5,
    "requires": null,
    "effect": [
      "Ek Cooking ürünü ihtimali %{v}.",
      "{v}% chance of an extra cooking result.",
      "{v} % Chance auf zusätzliches Kochergebnis."
    ]
  },
  {
    "id": "bartering",
    "name": "Bartering",
    "tree": "professions",
    "max": 2,
    "gate": 5,
    "requires": null,
    "effect": [
      "Vendor fiyatları −%{v}.",
      "Vendor prices −{v}%.",
      "Händlerpreise −{v} %."
    ]
  },
  {
    "id": "bonus",
    "name": "Performance Bonus",
    "tree": "professions",
    "max": 3,
    "gate": 5,
    "requires": "harvest",
    "effect": [
      "Crate tesliminde çift Merchant’s Favor ihtimali %{v}.",
      "{v}% chance of double Merchant’s Favor from crates.",
      "{v} % Chance auf doppeltes Händlerwohlwollen aus Kisten."
    ]
  },
  {
    "id": "lure",
    "name": "Luremaster",
    "tree": "professions",
    "max": 2,
    "gate": 5,
    "requires": null,
    "effect": [
      "Aktif lure ile ek balık ihtimali %{v}.",
      "{v}% chance of an extra fish with a lure.",
      "{v} % Chance auf zusätzlichen Fisch mit Köder."
    ]
  },
  {
    "id": "study",
    "name": "Dedicated Study",
    "tree": "professions",
    "max": 1,
    "gate": 10,
    "requires": "bartering",
    "effect": [
      "En düşük uygun mesleğe +1 skill; tümü 300 ise 2–4 rastgele Elemental Essence. 23 saat cooldown.",
      "+1 lowest eligible tradeskill; if all are 300, 2–4 random Elemental Essences. 23-hour cooldown.",
      "+1 niedrigste passende Berufsfertigkeit; bei allen auf 300: 2–4 zufällige Elemental Essences. 23 Std. Abklingzeit."
    ]
  },
  {
    "id": "rested",
    "name": "Well Rested",
    "tree": "adventure",
    "max": 5,
    "gate": 0,
    "requires": null,
    "effect": [
      "Rested XP birikimi ve sınırı +%{v}.",
      "Rested XP rate and cap +{v}%.",
      "Ruhe-EP-Rate und Limit +{v} %."
    ]
  },
  {
    "id": "thrill",
    "name": "Thrill of Adventure",
    "tree": "adventure",
    "max": 5,
    "gate": 0,
    "requires": null,
    "effect": [
      "Uygun öldürme sonrası 10 sn'de %{v} can/mana; instance ve BG dışında.",
      "Restore {v}% health/mana over 10 sec after eligible kills, outside instances and BGs.",
      "{v} % Gesundheit/Mana in 10 Sek. nach passenden Kills, außerhalb Instanzen und BGs."
    ]
  },
  {
    "id": "alert",
    "name": "High Alert",
    "tree": "adventure",
    "max": 2,
    "gate": 5,
    "requires": null,
    "effect": [
      "Stealth tespitinde +{v} efektif seviye; BG dışında.",
      "+{v} effective stealth detection levels; outside BGs.",
      "+{v} effektive Stufen der Verstohlenheitserkennung; außerhalb BGs."
    ]
  },
  {
    "id": "talented",
    "name": "Talented",
    "tree": "adventure",
    "max": 5,
    "gate": 5,
    "requires": "rested",
    "effect": [
      "Class talent puanları level {v} itibarıyla; toplam 51 sınırı değişmez.",
      "Class talent points from level {v}; total cap remains 51.",
      "Klassentalente ab Stufe {v}; maximal 51 Punkte."
    ]
  },
  {
    "id": "field",
    "name": "Field Guide",
    "tree": "adventure",
    "max": 3,
    "gate": 5,
    "requires": null,
    "effect": [
      "Kamp özelliği cooldown'u −%{v}.",
      "Camp feature cooldown −{v}%.",
      "Lagerobjekt-Abklingzeit −{v} %."
    ]
  },
  {
    "id": "medicine",
    "name": "Field Medicine",
    "tree": "adventure",
    "max": 2,
    "gate": 5,
    "requires": null,
    "effect": [
      "Recently Bandaged −{v} sn; instance ve BG dışında.",
      "Recently Bandaged −{v} sec; outside instances and BGs.",
      "Recently Bandaged −{v} Sek.; außerhalb Instanzen und BGs."
    ]
  },
  {
    "id": "flier",
    "name": "Frequent Flier",
    "tree": "adventure",
    "max": 1,
    "gate": 10,
    "requires": "field",
    "effect": [
      "Flight path ücreti −%50, uçuş hızı +%20.",
      "Flight fares −50%; flight path speed +20%.",
      "Flugkosten −50 %, Flugtempo +20 %."
    ]
  },
  {
    "id": "gourmand",
    "name": "Gourmand",
    "tree": "resourcefulness",
    "max": 3,
    "gate": 0,
    "requires": null,
    "effect": [
      "Yemek buff süresi +%{v}.",
      "Food buff duration +{v}%.",
      "Essensbuffdauer +{v} %."
    ]
  },
  {
    "id": "quick",
    "name": "The Quick and the Dead",
    "tree": "resourcefulness",
    "max": 2,
    "gate": 0,
    "requires": null,
    "effect": [
      "Ruh hızı +%{v}; dirilme sonrası {r} dk veya combat'a kadar destek yetenekleri ücretsiz.",
      "Ghost speed +{v}%; helpful abilities free for {r} min after resurrection or until combat.",
      "Geisttempo +{v} %; hilfreiche Fähigkeiten {r} Min. nach Wiederbelebung oder bis Kampf kostenlos."
    ]
  },
  {
    "id": "reinforce",
    "name": "Reinforce",
    "tree": "resourcefulness",
    "max": 5,
    "gate": 0,
    "requires": null,
    "effect": [
      "Ölümde durability kaybı −%{v}.",
      "Death durability loss −{v}%.",
      "Haltbarkeitsverlust beim Tod −{v} %."
    ]
  },
  {
    "id": "honor",
    "name": "For Great Honor",
    "tree": "resourcefulness",
    "max": 5,
    "gate": 5,
    "requires": null,
    "effect": [
      "Honor kazancı +%{v}.",
      "Honor gain +{v}%.",
      "Ehregewinn +{v} %."
    ]
  },
  {
    "id": "permanence",
    "name": "Permanence",
    "tree": "resourcefulness",
    "max": 2,
    "gate": 5,
    "requires": "gourmand",
    "effect": [
      "Uzun süreli grup/raid stat buff'ları ve kamp dinlenme buff'ları +%{v} süre.",
      "Long group/raid stat buffs and camp rest buffs last {v}% longer.",
      "Lange Gruppen-/Raid-Attribut- und Lagerruheeffekte halten {v} % länger."
    ]
  },
  {
    "id": "diplomat",
    "name": "Diplomat",
    "tree": "resourcefulness",
    "max": 5,
    "gate": 5,
    "requires": null,
    "effect": [
      "Reputation kazancı +%{v}.",
      "Reputation gain +{v}%.",
      "Rufgewinn +{v} %."
    ]
  },
  {
    "id": "reagent",
    "name": "Reagent Economy",
    "tree": "resourcefulness",
    "max": 1,
    "gate": 10,
    "requires": "quick",
    "effect": [
      "Satıcıdan alınan class reagent'ları gerekmez. Kamp malzemesi etkisi kaynaklarda farklı.",
      "No vendor-sold class reagents. Camp material effects differ by source.",
      "Keine Händler-Klassenreagenzien. Lagermaterialeffekt je nach Quelle unterschiedlich."
    ]
  }
];
const rankValues:Record<string,number[]>={"working":[4,8,12,16,20],"harvest":[20,40,60,80,100],"chef":[10,20,30,40,50],"bartering":[5,10],"bonus":[5,10,15],"lure":[25,50],"rested":[4,8,12,16,20],"thrill":[1,2,3,4,5],"alert":[1,2],"talented":[9,8,7,6,5],"field":[8,17,25],"medicine":[5,10],"gourmand":[33,67,100],"quick":[5,10],"reinforce":[8,16,24,32,40],"honor":[2,4,6,8,10],"permanence":[50,100],"diplomat":[2,4,6,8,10]};
export const rank=(a:Allocation,id:string)=>a[id]??0;
export const spent=(a:Allocation)=>PERKS.reduce((n,p)=>n+rank(a,p.id),0);
export const treeSpent=(a:Allocation,tree:Tree)=>PERKS.filter(p=>p.tree===tree).reduce((n,p)=>n+rank(a,p.id),0);
export const gateSpent=(a:Allocation,p:Perk)=>PERKS.filter(v=>v.tree===p.tree&&v.gate<p.gate).reduce((n,v)=>n+rank(a,v.id),0);
export const prerequisite=(p:Perk)=>PERKS.find(v=>v.id===p.requires);
export function requirementsMet(a:Allocation,p:Perk){
 const req=prerequisite(p);
 return gateSpent(a,p)>=p.gate&&(!req||rank(a,req.id)===req.max);
}
export function validAllocation(a:Allocation,budget=LEGACY_CAP){
 if(!Number.isInteger(budget)||budget<0||budget>LEGACY_CAP||spent(a)>budget)return false;
 if(Object.keys(a).some(id=>!PERKS.some(p=>p.id===id)))return false;
 return PERKS.every(p=>Number.isInteger(rank(a,p.id))&&rank(a,p.id)>=0&&rank(a,p.id)<=p.max&&(!rank(a,p.id)||requirementsMet(a,p)));
}
export function changeRank(a:Allocation,id:string,delta:1|-1,budget=LEGACY_CAP):Allocation|null{
 const p=PERKS.find(v=>v.id===id);if(!p)return null;
 const next={...a,[id]:rank(a,id)+delta};
 return validAllocation(next,budget)?next:null;
}
export function effectText(p:Perk,r:number,lang:0|1|2){
 return p.effect[lang].replace("{v}",String(rankValues[p.id]?.[r-1]??"")).replace("{r}",String(r));
}
// Stable, versioned URL format; not an in-game import code.
export function encodePlan(a:Allocation,budget:number){return "v1-"+budget+"-"+PERKS.map(p=>rank(a,p.id)).join("")}
export function decodePlan(code:string):{allocation:Allocation;budget:number}|null{
 const m=/^v1-(\d{1,2})-(\d{21})$/.exec(code);if(!m)return null;
 const budget=Number(m[1]),allocation=Object.fromEntries(PERKS.map((p,i)=>[p.id,Number(m[2][i])]));
 return validAllocation(allocation,budget)?{allocation,budget}:null;
}
