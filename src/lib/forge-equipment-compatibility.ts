import type {CatalogEntry} from "./forge-catalog";
export const slotFamilies=["helm","chest","gloves","pants","boots","amulet","ring","weapon","offhand"] as const;
export type SlotFamily=typeof slotFamilies[number];
const map:Record<string,SlotFamily>={"helm":"helm","chest armor":"chest","gloves":"gloves","pants":"pants","boots":"boots","amulet":"amulet","ring":"ring","focus":"offhand","shield":"offhand","totem":"offhand","1h axe":"weapon","1h dagger":"weapon","1h mace":"weapon","1h scythe":"weapon","1h sword":"weapon","2h axe":"weapon","2h mace":"weapon","2h scythe":"weapon","2h sword":"weapon","bow":"weapon","crossbow":"weapon","glaive":"weapon","polearm":"weapon","quarterstaff":"weapon","staff":"weapon","wand":"weapon"};
// A label-derived family is a candidate only, never a verified slot or class rule.
export function candidateSlotFamily(entry:CatalogEntry):SlotFamily|undefined{
 if(!entry.reference||!entry.equipmentReference?.itemType)return undefined;
 const type=entry.equipmentReference.itemType.trim().toLowerCase();
 return Object.hasOwn(map,type)?map[type]:undefined;
}
export function matchesRecordedEquipment(entry:CatalogEntry,filters:{equipmentType?:string;slotFamily?:string;affixQuery?:string;aspectCategory?:string}){
 const {equipmentType,slotFamily,affixQuery,aspectCategory}=filters;
 if(!equipmentType&&!slotFamily&&!affixQuery?.trim()&&!aspectCategory)return true;
 const d=entry.reference?entry.equipmentReference:undefined;if(!d)return false;
 return (!equipmentType||d.itemType===equipmentType)&&(!slotFamily||candidateSlotFamily(entry)===slotFamily)&&(!aspectCategory||d.category===aspectCategory)&&(!affixQuery?.trim()||[...d.stats.en,...d.stats.tr].some(s=>s.toLowerCase().includes(affixQuery.trim().toLowerCase())));
}
