// Selected Forever boss and item cross-checks, 2026-12-05.
// Sources are guide evidence, not observed drop rates or a complete item catalog.
import type {DungeonDetail,LocalText} from "./dungeon-details";
type Boss=DungeonDetail["bosses"][number];
type Patch={sources:[string,string][];loot?:Record<string,string[]>;bosses?:Boss[];tips?:Record<string,{tip:LocalText;abilities?:string}>;notice?:LocalText};
const mb=(slug:string):[string,string]=>["Mobalytics · Forever","https://mobalytics.gg/wow-forever/dungeons/"+slug];
const iv=(slug:string):[string,string]=>["Icy Veins · Forever","https://www.icy-veins.com/wow-forever/"+slug+"-guide"];
const rfds:[string,string]=["Mobalytics · Razorfen Downs","https://mobalytics.gg/wow-forever/profile/ruse_cruize/dungeons/razorfen-downs-dungeon-guide-bosses-loot-and-quests"];
const rare:LocalText=["Nadir karşılaşma. Varsa çevredeki düşmanları temizle ve grubu hazırladıktan sonra çek.","Optional rare encounter. Clear surrounding enemies and prepare the group before pulling.","Seltener optionaler Gegner. Umgebung räumen und Gruppe vor dem Pull vorbereiten."];
const patch:Record<string,Patch>={
 "blackrock-depths":{sources:[mb("blackrock-depths-guide")],loot:{
 "High Interrogator Gerstahn":["Kentic Amice","Enthralled Sphere","Blackveil Cape","Greaves of Withering Despair"],
 "Lord Roccor":["Earthslag Shoulders","Stoneshell Guard","Mantle of Lost Hope","Idol of Ferocity","Rockshard Pellets","Formula: Smoking Heart of the Mountain"],
 "Houndmaster Grebmar":["Fleetfoot Greaves","Spritecaster Cape","Houndmaster's Bow","Houndmaster's Rifle"],
 "Ring of Law":["Savage Gladiator Chain","Bloodclot Band","Flarethorn","Leggings of Frenzied Magic","Grizzle's Skinner","Stonewall Girdle","Dregmetal Spaulders","Entrenching Boots","Savage Gladiator Shoulders","Plans: Dark Iron Pulverizer","Rubicund Armguards","Splinthide Shoulders"]
 },tips:{
 "High Interrogator Gerstahn":{abilities:"Psychic Scream · Mana Burn · Shadow Shield",tip:["Fear ile ek grupları çekmemek için çevreyi temizle. Mana Burn'ü kes, Shadow Word: Pain'i uygun dispel ile kaldır.","Clear nearby packs to avoid fear pulls. Interrupt Mana Burn and dispel Shadow Word: Pain when possible.","Umgebung gegen Fear-Pulls räumen. Mana Burn unterbrechen und Shadow Word: Pain wenn möglich bannen."]},
 "Emperor Dagran Thaurissan":{tip:["Kurtarma görevini yapan oyuncular varsa Moira'yı canlı bırak. Tank boss'u kontrol etsin ve hedef seçimini pull öncesi kararlaştırın.","Keep Moira alive if players need the rescue quest. Tank the Emperor and agree on target selection before pulling.","Moira bei Rettungsquest am Leben lassen. Kaiser tanken und Zielwahl vor dem Pull absprechen."]}
 }},
 "upper-blackrock":{sources:[["Blizzard · November 17 hotfix","https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-november-17-2026"]],notice:["17 Kasım hotfix'iyle UBRS düşmanlarının canı ve hasarı amaçlanan seviyeye yükseltildi; tam grup ve kontrollü pull planla. Loot tablosu Classic referansıdır.","The November 17 hotfix restored intended enemy health and damage in UBRS; plan for a full group and controlled pulls. Loot remains a Classic reference.","Der Hotfix vom 17. November stellte beabsichtigte Gegnergesundheit und Schaden wieder her; volle Gruppe und kontrollierte Pulls planen. Beute bleibt Classic-Referenz."]},
 "dire-maul":{sources:[["Icy Veins · Forever Retribution gear","https://www.icy-veins.com/wow-forever/retribution-paladin-melee-dps-pve-gear-best-in-slot"]],loot:{"":["Ogre Forged Hauberk"]},notice:["Ogre Forged Hauberk North Tribute sandığından gelir, doğrudan bir boss drop'u değildir.","Ogre Forged Hauberk comes from the North Tribute Chest, not a direct boss drop.","Ogre Forged Hauberk stammt aus der North-Tributtruhe, nicht direkt vom Boss."]},
 "stratholme":{sources:[mb("stratholme-live-dungeon-guide"),mb("stratholme-undead-dungeon-guide")],tips:{"Baron Rivendare":{tip:["Çağırılan iskeletleri boss'u iyileştirmeden önce temizle. Tank threat'i korusun ve grup gereksiz hasardan kaçınsın.","Kill summoned skeletons before they heal the Baron. Maintain tank threat and avoid unnecessary damage.","Beschworene Skelette töten, bevor sie den Baron heilen. Tank hält Bedrohung; unnötigen Schaden vermeiden."]}}},
 "blackfathom-deeps":{sources:[mb("blackfathom-deeps-guide")],loot:{
 "Ghamoo-ra":["Tortoise Armor","Ghamoo-ra's Bind","Spiked Shell Band"],
 "Lady Sarevess":["Naga Battle Gloves","Naga Heartpiercer","Darkwater Talwar","Pattern: Brawler's Leather Hood"],
 "Geilhast":["Algae Fists","Reef Axe","Murloc Skin Bag"],
 "Lorgus Jett":["Fallenroot Longbow"],
 "Twilight Lord Kelris":["Rod of the Sleepwalker","Gaze Dreamer Pants","Twilight Lord Girdle"],
 "Old Serra'kis":["Glowing Thresher Cape","Bite of Serra'kis","Bands of Serra'kis"],
 "Aku'mai":["Moss Cinch","Leech Pants","Strike of the Hydra"],
 "":["Staff of the Blessed Seer","Staff of the Friar","Ring of Precision","Crested Scepter","Grimclaw"]
 }},
 "shadowfang-keep":{sources:[iv("shadowfang-keep"),mb("shadowfang-keep-guide")],loot:{
 "Rethilgore":["Rugged Spaulders","Sorcerer Collar","Cell Keeper's Claws"],
 "Baron Silverlaine":["Blade of Silverlaine","Silverlaine's Family Seal"],
 "Fenrus the Devourer":["Fenrus' Hide"]
 },notice:["Blade of Silverlaine, Cold Flame Saber ile bağlantılı yeni bir Forever eşyasıdır; sıradan Classic ganimetiyle karıştırma.","Blade of Silverlaine is linked to the Cold Flame Saber secret in Forever; distinguish it from Classic loot.","Blade of Silverlaine gehört zum Cold-Flame-Saber-Geheimnis in Forever; nicht mit Classic-Beute verwechseln."]},
 "deadmines":{sources:[mb("the-deadmines-dungeon-guide"),iv("deadmines")],loot:{"Cookie":["Cookie's Stirring Rod"]},tips:{
 "Cookie":{abilities:"Cookie's Cooking · Acid Splash",tip:["İyileştirme büyüsünü interrupt et; galley'deki isteğe bağlı boss'u çekmeden önce çevreyi temizle.","Interrupt the self-heal; clear the galley before engaging this optional boss.","Selbstheilung unterbrechen; Kombüse vor dem optionalen Boss säubern."]},
 "Edwin VanCleef":{abilities:"Thrash · Defias adds",tip:["Tank boss ve yeni gelen muhafızları kontrol etsin. DPS ek düşmanlara CC veya odak hasar uygulasın; healer çift silah hasarına hazırlıklı olsun.","Tank the boss and incoming guards; control or focus adds. Healer should prepare for dual-wield burst.","Boss und neue Wachen tanken, Adds kontrollieren oder fokussieren. Heiler auf Nahkampfschaden vorbereiten."]}
 }},
 "scarlet-monastery":{sources:[mb("scarlet-monastery-graveyard-guide"),mb("scarlet-monastery-library-guide"),mb("scarlet-monastery-armory-guide"),mb("scarlet-monastery-cathedral-guide")],
 bosses:[
 {name:"Azshir the Sleepless (Rare)",wing:"Graveyard",tip:rare},
 {name:"Fallen Champion (Rare)",wing:"Graveyard",tip:rare},
 {name:"Ironspine (Rare)",wing:"Graveyard",tip:rare},
 {name:"Scarlet Commander Mograine",wing:"Cathedral",abilities:"Whitemane encounter",tip:["Mograine'i Whitemane ortaya çıkana kadar indir; dirilme sonrası iki hedefi tankta tut, Whitemane'in iyileştirmelerini kes.","Defeat Mograine to trigger Whitemane; after resurrection tank both and interrupt her healing.","Mograine besiegen, um Whitemane auszulösen; nach Wiederbelebung beide tanken und Heilung unterbrechen."]}
 ],loot:{
 "Interrogator Vishas":["Torturing Poker","Bloody Brass Knuckles"],
 "Azshir the Sleepless (Rare)":["Blighted Leggings","Necrotic Wand","Ghostshard Talisman"],
 "Fallen Champion (Rare)":["Embalmed Shroud","Ebon Vise","Morbid Dawn"],
 "Ironspine (Rare)":["Ironspine's Ribcage","Ironspine's Fist","Ironspine's Eye"],
 "Bloodmage Thalnos":["Orb of the Forgotten Seer","Bloodmage Mantle"],
 "Houndmaster Loksey":["Dog Training Gloves","Dog Whistle","Loksey's Training Stick"],
 "Arcanist Doan":["Mantle of Doan","Robe of Doan","Hypnotic Blade","Illusionary Rod"],
 "Herod":["Herod's Shoulder","Raging Berserker's Helm","Ravager","Scarlet Leggings"],
 "Scarlet Commander Mograine":["Aegis of the Scarlet Commander","Gauntlets of Divinity","Scarlet Leggings","Mograine's Might"],
 "High Inquisitor Whitemane":["Hand of Righteousness","Triune Amulet","Whitemane's Chapeau"],
 "":["Scarlet Boots","Scarlet Chestpiece","Scarlet Belt","Scarlet Leggings","Scarlet Gauntlets","Scarlet Wristguards"]
 }},
 "razorfen-downs":{sources:[rfds,iv("razorfen-downs")],loot:{
 "Tuten'kash":["Carapace of Tuten'kash","Silky Spider Cape","Arachnid Gloves"],
 "Mordresh Fire Eye":["Glowing Eye of Mordresh","Deathmage Sash","Mordresh's Lifeless Skull"],
 "Glutton":["Fleshhide Shoulders","Glutton's Cleaver"],
 "Ragglesnout (Rare)":["X'caliboar","Savage Boar's Guard","Boar Champion's Belt"],
 "Amnennar the Coldbringer":["Icemetal Barbute","Robes of the Lich"],
 "Plaguemaw the Rotting (Quest)":["Swine Fists","Plaguerot Sprig"],
 "":["Freezing Shard","Manslayer"]
 },tips:{
 "Glutton":{abilities:"Disease Cloud · heavy melee",tip:["Tank threat'i korusun; ranged oyuncular hastalık alanının dışında kalsın, healer yüksek melee hasarına hazırlansın.","Maintain tank threat; ranged players avoid the disease cloud, healer prepare for heavy melee hits.","Tank hält Bedrohung; Fernkämpfer meiden Krankheitswolke, Heiler auf starke Nahkampftreffer achten."]},
 "Ragglesnout (Rare)":{abilities:"Dominate Mind · healing",tip:["İyileştirmeleri kes; mind control sırasında grup arkadaşını öldürme. Healer önceden canları doldursun.","Interrupt healing; avoid killing mind-controlled allies. Keep party health topped up.","Heilung unterbrechen; kontrollierte Verbündete nicht töten. Gruppe vorher hochheilen."]},
 "Amnennar the Coldbringer":{abilities:"Frost spells · summoned adds",tip:["Pull öncesi add odaklı mı boss odaklı mı oynayacağınızı kararlaştırın. Tank yeni add'leri hemen toplasın; healer threat'e dikkat etsin.","Agree before pulling whether to prioritize adds or the boss. Tank picks up new adds; healer watches threat.","Vor dem Pull Add- oder Bossfokus vereinbaren. Tank sammelt neue Adds, Heiler achtet auf Bedrohung."]},
 "Plaguemaw the Rotting (Quest)":{abilities:"Escort event · Putrid Stench",tip:["Belnistrasz eskortu sırasında grup birlikte kalsın. Boss çıkınca tank normal şekilde kontrol etsin; uygun dispel varsa Putrid Stench'i temizle.","Stay together during the Belnistrasz escort. Tank the boss when he appears and dispel Putrid Stench if possible.","Bei Belnistrasz-Eskorte zusammenbleiben. Boss tanken und Putrid Stench wenn möglich bannen."]}
 }},
 "gnomeregan":{sources:[iv("gnomeregan")],loot:{
 "Grubbis":["Skullduggery Belt","Grubbis Paws","Irradiated Shield"],
 "Viscous Fallout":["Acidic Walkers","Toxic Revenger","Hydrocane"],
 "Electrocutioner 6000":["Spidertank Oilrag","Electrocutioner Lagnut","Electrocutioner Leg","Workshop Key"]
 },tips:{"Grubbis":{tip:["Blastmaster Emi Shortfuse ile konuşarak etkinliği başlat; trogg dalgalarını temizle ve ikinci dalgadaki Grubbis'i tankta topla.","Start the event with Blastmaster Emi Shortfuse, clear trogg waves and pick up Grubbis on the second wave.","Ereignis mit Blastmaster Emi Shortfuse starten, Trogg-Wellen räumen und Grubbis in der zweiten Welle tanken."]}}},
 "uldaman":{sources:[iv("uldaman"),["Blizzard · November 23 hotfix","https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-november-23-2026"]],loot:{
 "Revelosh":["Revelosh's Gloves","Revelosh's Spaulders","Revelosh's Armguards","Revelosh's Boots"],
 "Baelog, Eric and Olaf":["Worn Running Boots","Horned Viking Helmet","Battered Viking Shield","Olaf's All Purpose Shield","Nordic Longshank","Baelog's Shortbow","Precision Arrow"],
 "Ironaya":["Stoneweaver Leggings","Ironaya's Bracers","Axe of Inevitable Ruin","Ironshod Bludgeon"],
 "Obsidian Sentinel":["Dark Golem Breastplate","Axe of Lingering Dread","Rock Sentinel Slicer","White Obsidian Wand"],
 "Ancient Stone Keeper":["Rockshard Pauldrons","Cragfists","Sandstorm Staff"],
 "Galgann Firehammer":["Flameseer Mantle"]
 },notice:["23 Kasım hotfix'i: Obsidian Sentinel tekrar loot bırakıyor. Lost Dwarves karşılaşması Horde'a özeldir. İki durum için Forever rehberini esas al.","November 23 hotfix restored Obsidian Sentinel loot. The Lost Dwarves encounter is Horde-only.","Der Hotfix vom 23. November stellte Obsidian-Sentinel-Beute wieder her. Lost Dwarves ist nur für Horde."],tips:{
 "Ironaya":{abilities:"Arcing Smash · high armor",tip:["Medalyon ve shaft ile Staff of Prehistoria oluştur, temizlenmiş odada model üzerinde kullan. Tank boss'u gruptan ters yöne çevirsin.","Combine the medallion and shaft into the Staff of Prehistoria; use it on the model after clearing the room. Face Ironaya away from the group.","Medaillon und Stab zum Staff of Prehistoria kombinieren; nach Räumung am Modell einsetzen. Ironaya von der Gruppe wegdrehen."]},
 "Obsidian Sentinel":{abilities:"Obsidian Shardlings",tip:["Can azaldıkça ortaya çıkan küçük elemental'ları temizle; yüksek zırh ve DoT bağışıklığına dikkat et.","Kill the small elementals as the boss loses health; account for high armor and DoT immunity.","Kleine Elementare bei sinkender Bossgesundheit beseitigen; hohe Rüstung und DoT-Immunität beachten."]}
 }},
 "maraudon":{sources:[iv("maraudon")],loot:{
 "Noxxion":["Noxxion's Shackles","Heart of Noxxion","Noxious Shooter"],
 "Razorlash":["Chloromesh Girdle","Vinerot Sandals","Phytoskin Spaulders","Brusslehide Leggings"],
 "Lord Vyletongue":["Satyrmane Sash","Infernal Trickster Leggings","Putridus Wall","Satyr's Lash"]
 },tips:{
 "Noxxion":{abilities:"Toxic Volley · Uppercut · summoned adds",tip:["Nature hasarına hazırlan; tank savrulabileceği güvenli alan seçsin, küçük add'leri hızla öldür.","Prepare for nature damage, choose safe tank positioning for knockback and kill small adds quickly.","Auf Naturschaden vorbereiten, sichere Tankposition wegen Rückstoß wählen, kleine Adds rasch töten."]},
 "Lord Vyletongue":{tip:["Gizli satyr'leri temizle; muhafızları tankta tutarken boss'a odaklan. Yakın mesafede durarak sürekli ranged saldırısını azalt.","Clear hidden satyrs; hold guards while focusing the boss. Stay close to reduce ranged attacks.","Versteckte Satyrn räumen; Wachen tanken, Boss fokussieren. Nah stehen, um Fernangriffe zu reduzieren."]}
 }},
 "zulfarrak":{sources:[mb("zul-farrak-dungeon-guide")],loot:{
 "Chief Ukorz Sandscalp":["Big Bad Pauldrons","Jang'thraze the Protector","The Chief's Enforcer","Ripsaw","Embrace of the Lycan"],
 "Shadowpriest Sezz'ziz":["Diabolic Skiver","Jinxed Hoodoo Kilt","Bad Mojo Mask","Jinxed Hoodoo Skin"],
 "Witch Doctor Zum'rah":["Jumanza Grips","Zum'rah's Vexing Cane"],
 "Antu'sul":["The Hand of Antu'sul","Sang'thraze the Deflector","Vice Grips","Lifeblood Amulet"],
 "Gahz'rilla":["Gahz'rilla Fang","Gahz'rilla Scale Armor"]
 },tips:{"Antu'sul":{abilities:"Healing Wards · Earthgrab Totem · Healing Wave · adds",tip:["Öncelik Healing Ward ve çağırılan add'ler; iyileştirme cast'ini kes. Tank küçük düşmanları toplarken DPS totemleri temizlesin.","Prioritize healing wards and summoned adds; interrupt the heal. Tank gathers mobs while DPS handles totems.","Heil-Totems und Adds priorisieren; Heilzauber unterbrechen. Tank sammelt Gegner, DPS zerstört Totems."]}}},
 "scholomance":{sources:[mb("scholomance-dungeon-guide-bosses-loot-table-and-quests")],loot:{
 "Kirtonos the Herald":["Boots of Valor","Clutch of Andros","Frightalon","Gargoyle Slashers","Gravestone War Axe","Heart of the Fiend","Loomguard Armbraces","Stoneform Shoulders","Windreaver Greaves"],
 "Jandice Barov":["Staff of Metanoia","Barovian Family Sword","Phantasmal Cloak","Darkshade Gloves","Dreadmist Mantle","Ghostloom Leggings","Royal Cap Spaulders"],
 "Rattlegore":["Bone Golem Shoulders","Bone Ring Helm","Corpselight Greaves","Deadwalker Mantle","Frightskull Shaft","Rattlecage Buckler","Shadowcraft Boots","Top Half of Advanced Armorsmithing: Volume II","Viewing Room Key"],
 "Marduk Blackpool":["Death Knight Sabatons","Ebon Hilt of Marduk"],
 "Ras Frostwhisper":["Alanna's Embrace","Bonechill Hammer","Boneclenched Gauntlets","Death's Clutch","Freezing Lich Robes","Frostbite Girdle","Iceblade Hacker","Intricately Runed Shield","Maelstrom Leggings","Magister's Mantle","Shadowy Mail Greaves","Shivery Handwraps","Spellbound Tome"]
 }}
};
export function auditedEncounters(d:DungeonDetail):DungeonDetail{
 const p=patch[d.id];if(!p)return d;
 const bosses=[...d.bosses,...(p.bosses??[]).filter(b=>!d.bosses.some(v=>v.name===b.name))].map(b=>({...b,...p.tips?.[b.name],...(p.tips?.[b.name]?{strategySource:d.id==="stratholme"?p.sources[1][1]:p.sources[0][1]}:{})}));
 // Keep observations. Only promote exact item/boss pairs with a source;
 // mismatched legacy entries remain explicitly Classic reference.
 const loot=d.loot.map(l=>({...l}));
 for(const [boss,names] of Object.entries(p.loot??{})){
  const wing=bosses.find(b=>b.name===boss)?.wing;
  const source=d.id==="scarlet-monastery"?p.sources[wing==="Library"?1:wing==="Armory"?2:wing==="Cathedral"?3:0][1]:p.sources[0][1];
  for(const name of names){
   const same=loot.find(l=>l.name===name&&l.boss===boss);
   if(same){if(same.type==="classic")same.type="guide";same.source=source;continue}
   const unassigned=loot.find(l=>l.name===name&&!l.boss&&boss);
   if(unassigned){unassigned.boss=boss;unassigned.source=source;continue}
   loot.push({name,boss,sample:"",type:"guide",source});
  }
 }
 // An old Classic assignment is superseded by a more recent Forever assignment
 // only when the same item has a different verified boss and no observed sample.
 const listed=loot.filter(l=>!(l.type==="classic"&&loot.some(other=>other.name===l.name&&other.type==="guide"&&other.boss!==l.boss)));
 return {...d,bosses,loot:listed,strategySources:[...(d.strategySources??[]),...p.sources.filter(s=>!(d.strategySources??[]).some(v=>v[1]===s[1]))],encounterNotice:p.notice};
}
