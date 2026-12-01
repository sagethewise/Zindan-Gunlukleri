import type {CatalogEntry,Kind,EquipmentReferenceDetails,SkillReferenceDetails} from "./forge-catalog";

// Existing anonymous legacy tables only; all equipment fields remain unverified preview references.
// Never pass raw JSON, images, or an inferred patch assignment.
export const referenceTables=[
 {table:"d4_uniques",kind:"item",hasClass:true},
 {table:"d4_unique_variants",kind:"item",hasClass:true},
 {table:"d4_legendary_aspects",kind:"aspect",hasClass:true},
 {table:"d4_skills_tr",kind:"skill",hasClass:true},
 {table:"d4_paragon_boards",kind:"paragon_board",hasClass:true},
 {table:"d4_paragon_glyphs",kind:"glyph",hasClass:true},
 {table:"d4_runes",kind:"rune",hasClass:false},
 {table:"d4_tempering_manuals",kind:"temper_manual",hasClass:true},
] as const satisfies readonly {table:string;kind:Kind;hasClass:boolean}[];
export type ReferenceTable=typeof referenceTables[number];
export const previewEnabled=(environment:string|undefined)=>environment==="preview";
const name=(v:unknown)=>typeof v==="string"?v.trim().slice(0,300):"";
const detailText=(v:unknown)=>typeof v==="string"?v.trim().slice(0,2000):"";
const list=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"&&!!x.trim()).map(x=>x.trim().slice(0,500)).slice(0,40):[];
export function referenceSelect(table:ReferenceTable){
 const base="id,name_en,name_tr"+(table.hasClass?",class_key":"");
 switch(table.table){
 case "d4_uniques":return base+",type,slot_key,boss,drop_type,effect_en,effect_tr,secondary_stats_en,secondary_stats_tr,tertiary_stats_en,tertiary_stats_full_en,tertiary_stats_tr";
 case "d4_unique_variants":return base+",type_en,variant_index";
 case "d4_legendary_aspects":return base+",category";
 case "d4_skills_tr":return base+",description_en,description_tr";
 default:return base;
 }
}
export function equipmentDetails(table:ReferenceTable,row:Record<string,unknown>):EquipmentReferenceDetails|undefined{
 const stats={en:[] as string[],tr:[] as string[]},effect:{en?:string;tr?:string}={};
 if(table.table==="d4_uniques"){
  const full=list(row.tertiary_stats_full_en);stats.en=[...new Set([...list(row.secondary_stats_en),...(full.length?full:list(row.tertiary_stats_en))])];stats.tr=[...new Set([...list(row.secondary_stats_tr),...list(row.tertiary_stats_tr)])];
  effect.en=detailText(row.effect_en)||undefined;effect.tr=detailText(row.effect_tr)||undefined;
  return {rarity:"unique",itemType:name(row.type)||undefined,slot:name(row.slot_key)||undefined,boss:name(row.boss)||undefined,dropType:name(row.drop_type)||undefined,stats,effect};
 }
 if(table.table==="d4_unique_variants")return {rarity:"unique_variant",itemType:name(row.type_en)||undefined,variantIndex:typeof row.variant_index==="number"&&Number.isInteger(row.variant_index)?row.variant_index:undefined,stats,effect};
 if(table.table==="d4_legendary_aspects")return {rarity:"aspect",category:name(row.category)||undefined,stats,effect};
}
export function skillDetails(table:ReferenceTable,row:Record<string,unknown>):SkillReferenceDetails|undefined{
 if(table.table!=="d4_skills_tr")return undefined;
 // The legacy table does not specify active/passive, rank, tree or prerequisites.
 return {classification:"unclassified",descriptions:{en:detailText(row.description_en)||undefined,tr:detailText(row.description_tr)||undefined}};
}
export function referenceEntries(table:ReferenceTable,rows:unknown):CatalogEntry[]{
 if(!Array.isArray(rows))return [];
 const seen=new Set<string>();const result:CatalogEntry[]=[];
 for(const row of rows){
  if(!row||typeof row!=="object")continue;
  const en=name(row.name_en),tr=name(row.name_tr),fallback=en||tr;
  if(!fallback||!(typeof row.id==="string"||typeof row.id==="number"))continue;
  const id="reference:"+table.table+":"+row.id;if(seen.has(id))continue;seen.add(id);
  const classKey=table.hasClass?name(row.class_key).toLowerCase():"";
  result.push({id,kind:table.kind,patch:"Unverified",channel:"historical",
   classKey:classKey||undefined,reference:true,equipmentReference:equipmentDetails(table,row),skillReference:skillDetails(table,row),aliases:[en,tr].filter(Boolean),
   source:{name:table.table,url:"",reviewedDate:""},
   texts:{en:{name:en||tr},tr:{name:tr||en},de:{name:en||tr}}});
 }
 return result;
}
