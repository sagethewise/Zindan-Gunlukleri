import identities from "./instance-quest-identities.json";
import {guideSlugFor} from "./instance-model";
type Identity={id:number;side:string};
const index:Record<string,Identity[]>=identities;
export function guideQuestIdentities(slug:string,name:string,faction:string):Identity[]{
 return index[guideSlugFor(slug)+"|"+name+"|"+faction]??[];
}
// Objective-specific wing assignments; parent-only/unclear quests remain in the parent guide.
const wings:Record<string,string[]>={
 "sm-graveyard":["Hearts of Zeal","Vorrel's Revenge"],
 "sm-library":["Hearts of Zeal","In the Name of the Light","Mythology of the Titans","Past Due","Compendium of the Fallen","Into The Scarlet Monastery","Test of Lore"],
 "sm-armory":["Hearts of Zeal","In the Name of the Light","Into The Scarlet Monastery"],
 "sm-cathedral":["Hearts of Zeal","In the Name of the Light","Into The Scarlet Monastery"],
 "maraudon-foulspore":["Legends of Maraudon","The Pariah's Instructions","Twisted Evils","Vyletongue Corruption"],
 "maraudon-wicked":["Legends of Maraudon","The Pariah's Instructions","Twisted Evils"],
 "maraudon-earth":["Rot and Regret","Seed of Life","Corruption of Earth and Seed","An'she's Radiance"],
 "dire-maul-east":["Lethtendris's Web","Pusillin and the Elder Azj'Tordin","Shards of the Felvine","Arcane Refreshment"],
 "dire-maul-west":["The Madness Within"],
 "dire-maul-north":["Free Knot!","The Gordok Ogre Suit","A Broken Trap","The Gordok Taste Test","Unfinished Gordok Business"],
 "stratholme-living":["The Archivist","The Truth Comes Crashing Down"],
 "stratholme-undead":["The Flesh Does Not Lie","The Active Agent","Aurius' Reckoning","Above and Beyond","Menethil's Gift"]
};
export function wingQuestNames(slug:string){return wings[slug]??[]}
