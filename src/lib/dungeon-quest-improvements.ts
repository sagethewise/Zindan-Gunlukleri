// Original quest summaries from the Forever quest-guide cross-check, 2026-12-05.
// A row can represent a chain rather than a single quest ID; do not infer IDs or counts.
import type {DungeonDetail,LocalText} from "./dungeon-details";
import {questAudit} from "./dungeon-guide-audit";
type Q=DungeonDetail["quests"][number];
const q=(name:string,faction:string,minLevel:number,npc:string,where:string,phase:"before"|"inside"|"outdoor",goal:LocalText,rewards:string[]=[],prerequisite?:string,className?:string,id?:number):Q=>({name,faction,level:null,minLevel,npc,where,phase,goal,rewards,prerequisite,className,id});
const B="Both",A="Alliance",H="Horde",P="before",I="inside",O="outdoor";
export const questImprovements:Record<string,Q[]>={
 "dire-maul":[
 q("Lethtendris's Web",A,54,"Latronicus Moonspear","Feathermoon Stronghold · 30, 46",P,["East kanadında Lethtendris hedefini tamamla.","Complete the Lethtendris objective in East.","Lethtendris-Ziel im Ostflügel abschließen."]),
 q("Lethtendris's Web",H,54,"Talo Thornhoof","Camp Mojache · 76, 43",P,["East kanadında Lethtendris hedefini tamamla.","Complete the Lethtendris objective in East.","Lethtendris-Ziel im Ostflügel abschließen."]),
 q("Pusillin and the Elder Azj'Tordin",B,54,"Azj'Tordin","Lariss Pavilion · 76, 37",P,["East'te Pusillin'i takip edip yen; görev kitabını ve Crescent Key'i al.","Follow and defeat Pusillin in East; collect the quest book and Crescent Key.","Pusillin im Ostflügel verfolgen und besiegen; Questbuch und Crescent Key holen."],["Crescent Key"]),
 q("Shards of the Felvine",B,56,"Rabine Saturna","Moonglade · 51, 45",P,["East kanadındaki Felvine parçalarını topla; önce üç kanadı keşfet.","Gather Felvine shards in East after exploring all three wings.","Felvine-Splitter im Ostflügel nach Erkundung aller drei Flügel sammeln."],[],"A Reliquary of Purity"),
 q("Arcane Refreshment",B,60,"Lorekeeper Lydros","Dire Maul · Library",I,["Mage su görevi; Hydrospawn hedefini tamamla.","Mage water quest; complete the Hydrospawn objective.","Magier-Wasserquest; Hydrospawn-Ziel abschließen."],[] ,undefined,"Mage"),
 q("The Madness Within",B,56,"Shen'dralar Ancient","Dire Maul West · upper floor",I,["West'te Immol'thar ve Prince Tortheldrin hedeflerini tamamla.","Complete Immol'thar and Prince Tortheldrin objectives in West.","Immol'thar und Prince Tortheldrin im Westflügel abschließen."]),
 q("Nostro's Compendium",B,60,"Nostro's Compendium of Dragon Slaying","Dire Maul · rare drop / Dusty Tome",I,["Kitapla Quel'Serrar zincirini başlat.","Use the book to start the Quel'Serrar chain.","Mit dem Buch die Quel'Serrar-Kette beginnen."],["Quel'Serrar (chain reward)"]),
 q("Elven Legends",A,54,"Scholar Runethorn","Feathermoon Stronghold · 31, 43",P,["Kütüphanedeki Kariel Winthalus hedefini tamamla; libram görevleri açılır.","Complete the Kariel Winthalus objective in the library to unlock libram quests.","Kariel-Winthalus-Ziel in der Bibliothek für Libram-Quests abschließen."]),
 q("Elven Legends",H,54,"Sage Korolusk","Camp Mojache · 74, 43",P,["Kütüphanedeki Kariel Winthalus hedefini tamamla; libram görevleri açılır.","Complete the Kariel Winthalus objective in the library to unlock libram quests.","Kariel-Winthalus-Ziel in der Bibliothek für Libram-Quests abschließen."]),
 q("Free Knot!",B,56,"Knot Thimblejack","Dire Maul North",I,["Gordok Shackle Key ile Knot'u serbest bırak. Tribute koşusunda önceden anahtar gerektirebilir.","Free Knot using the Gordok Shackle Key; a tribute run may require a key brought in.","Knot mit Gordok Shackle Key befreien; beim Tributlauf eventuell vorher Schlüssel besorgen."]),
 q("The Gordok Ogre Suit",B,56,"Knot Thimblejack","Dire Maul North",I,["4 Bolt of Runecloth, 8 Rugged Leather, 2 Rune Thread ve Ogre Tannin getir.","Bring four Bolt of Runecloth, eight Rugged Leather, two Rune Thread and Ogre Tannin.","Vier Runenstoffballen, acht Stück Unverwüstliches Leder, zwei Runenfaden und Ogre Tannin bringen."],["Gordok Ogre Suit"]),
 q("A Broken Trap",B,56,"Broken Trap","Dire Maul North",I,["Frost Oil ve Thorium Widget ile Slip'kik tuzağını onar.","Repair Slip'kik's trap with Frost Oil and Thorium Widget.","Slip'kiks Falle mit Frostöl und Thoriumapparat reparieren."]),
 q("The Gordok Taste Test",B,56,"Stomper Kreeg","Dire Maul North",I,["Tribute koşusundan sonra NPC ile konuş.","Speak to the NPC after a tribute run.","Nach einem Tributlauf mit dem NPC sprechen."],[],"Tribute Run"),
 q("Unfinished Gordok Business",B,56,"Captain Kromcrush","Dire Maul North",I,["İlk Tribute sonrası West'te Prince Tortheldrin'den Gauntlet of Gordok Might al, ikinci Tribute'a dön.","After a first tribute, get the Gauntlet of Gordok Might from Prince Tortheldrin in West; return for a second tribute.","Nach erstem Tribut Gauntlet of Gordok Might von Prince Tortheldrin im Westflügel holen; zweiten Tribut absolvieren."],[],"Tribute Run → Dire Maul West → Tribute Run")
 ],
 "blackmaw-hold":[q("Feeding Time!",B,45,"Flesh-Eating Lasher","Blackmaw Hold · near end",I,["Fel-Tainted Flesh ×1 ver; tekrar edilebilir.","Feed one Fel-Tainted Flesh to the lasher; repeatable.","Ein Fel-Tainted Flesh verfüttern; wiederholbar."],["Regurgitated Seed Pod"],undefined,undefined,92067)],
 "shapers-terrace":[q("The Dark Crystal",H,55,"Master Apothecary Faranell","Undercity · 48.6, 69.6",P,["Achromatic Crystal yakınında Drained Crystal Fragment al.","Collect a Drained Crystal Fragment near the Achromatic Crystal.","Drained Crystal Fragment nahe dem Achromatic Crystal sammeln."],["Crystal-Infused Cleaver","Beastslayer's Trident","Faintly Glowing Orb"],undefined,undefined,95926)],
 "alcaz-prison":[q("Thrall Needs to Know",H,48,"Commander Folkar","Alcaz Prison",I,["Varian Wrynn haberini Thrall'a Orgrimmar'da ilet.","Bring news of Varian Wrynn to Thrall in Orgrimmar.","Nachricht über Varian Wrynn zu Thrall nach Orgrimmar bringen."],["Fatebound Buckler","Courier's Clasp","Dustwallow Dirk"],"Alcaz Horde quest chain",undefined,95483)],
 "shadowfang-keep":[
 q("The Orb of Soran'ruk",B,20,"Doan Karhan","The Barrens · 49.2, 57.2",P,["Silverlaine sonrasındaki Shadowfang Darksoul'dan Large Soran'ruk Fragment al.","Loot a Large Soran'ruk Fragment from Darksouls beyond Silverlaine.","Large Soran'ruk Fragment von Darksouls hinter Silverlaine holen."],["Orb of Soran'ruk","Staff of Soran'ruk"],undefined,"Warlock"),
 q("The Horn of Xelthos",B,1,"Dead Drop","Silverpine Forest · 47.1, 71.1",P,["Rogue solo görevi: Gemela ve Gefell'den yarım anahtarları pickpocket ile al; Twin Key ile ahırdaki sandığı aç. Rethilgore kapısı için Breaching Charge zincirini kontrol et.","Solo Rogue quest: pickpocket the two key halves from Gemela and Gefell; open the stable chest with Twin Key. Check the Breaching Charge chain for Rethilgore's door.","Schurken-Soloquest: Schlüsselhälften von Gemela und Gefell stehlen; Stalltruhe mit Twin Key öffnen. Breaching Charge für Rethilgores Tür prüfen."],["Pyrewood Signet Ring"],undefined,"Rogue"),
 q("The Test of Righteousness",A,20,"Jordan Stilwell","Dun Morogh · 52.4, 36.8",P,["Ahırlardaki Jordan's Smithing Hammer'ı al.","Collect Jordan's Smithing Hammer in the stables.","Jordan's Smithing Hammer im Stall holen."],["Verigan's Fist (chain reward)"],undefined,"Paladin"),
 q("Deathstalkers in Shadowfang",H,18,"High Executor Hadrec","Silverpine Forest · 43.4, 40.8",P,["Adamant'ı Rethilgore sonrası, Vincent'ı avluda bul.","Find Adamant beyond Rethilgore and Vincent in the courtyard.","Adamant hinter Rethilgore und Vincent im Hof finden."],["Ghostly Mantle","Tanned Shoulderpads","Bronzed Shoulderguards"]),
 q("The Book of Ur",H,16,"Keeper Bel'dugur","Undercity · 53.6, 54.0",P,["Fenrus'un odasındaki kitabı al; yeniden belirme süresini bekle.","Take the book in Fenrus's room; wait for its respawn if needed.","Buch in Fenrus' Raum holen; gegebenenfalls Respawn abwarten."],["Tattered Mittens","Grizzled Boots","Steel-clasped Bracers"]),
 q("Arugal Must Die",H,18,"Dalar Dawnweaver","Silverpine Forest · 44.2, 39.8",P,["Arugal'ı yen, kafasını getir.","Defeat Arugal and return his head.","Arugal besiegen und seinen Kopf abgeben."],["Seal of Sylvanas"])
 ],
 "scarlet-monastery":[
 q("Hearts of Zeal",H,30,"Master Apothecary Faranell","Undercity · 48.6, 69.4",P,["Dört kanattaki Scarlet düşmanlarından 20 Heart of Zeal topla.","Gather 20 Hearts of Zeal from Scarlet mobs in all four wings.","20 Hearts of Zeal von Scarlet-Gegnern aller vier Flügel sammeln."],[],"Going, Going, Guano!"),
 q("Vorrel's Revenge",H,25,"Vorrel Sengutz","Graveyard · Interrogator Vishas",I,["Alterac Mountains'ta Lordamere Lake'e bakan evde Nancy Vishas'tan yüzüğü al.","Recover the wedding ring from Nancy Vishas in the house overlooking Lordamere Lake.","Ehering von Nancy Vishas im Haus über dem Lordamere-See holen."],["Mantle of Woe","Grimsteel Cape","Vorrel's Boots"]),
 q("In the Name of the Light",A,34,"Raleigh the Devout","Hillsbrad Foothills · 51.4, 58.6",P,["Library, Armory ve Cathedral boss hedeflerini tamamla.","Complete boss objectives across Library, Armory and Cathedral.","Bossziele in Bibliothek, Waffenkammer und Kathedrale erfüllen."],["Sword of Serenity","Bonebiter","Black Menace","Orb of Lorica"]),
 q("Mythology of the Titans",A,28,"Librarian Mae Paledust","Ironforge · 74.6, 12.6",P,["Library'de Loksey sonrası koridordaki kitabı al.","Collect the book in the Library corridor beyond Loksey.","Buch im Bibliotheksgang hinter Loksey holen."],["Explorers' League Commendation"]),
 q("Past Due",A,30,"Magus Olvek","Alterac Mountains · 10.0, 63.8",P,["Doan'ın odasındaki The Lost Magic of the Runemasters kitabını al.","Collect The Lost Magic of the Runemasters in Doan's room.","The Lost Magic of the Runemasters in Doans Raum holen."],["Salve and Salvation","Knucklebound Thimble"]),
 q("Compendium of the Fallen",H,28,"Sage Truthseeker","Thunder Bluff · 34.8, 47.8",P,["Doan'a giden son koridordaki siyah kitabı al. Undead karakterler alamaz.","Collect the black book in the final corridor to Doan. Not available to Undead characters.","Schwarzes Buch im letzten Gang zu Doan holen. Für Untote nicht verfügbar."],["Vile Protector","Forcestone Buckler","Omega Orb"]),
 q("Into The Scarlet Monastery",H,34,"Varimathras","Undercity · 56.6, 92.6",P,["Library, Armory ve Cathedral boss hedeflerini tamamla.","Complete boss objectives across Library, Armory and Cathedral.","Bossziele in Bibliothek, Waffenkammer und Kathedrale erfüllen."],["Sword of Omen","Prophetic Cane","Dragon's Blood Necklace"]),
 q("Test of Lore",H,26,"Parqual Fintallas","Undercity · 58.0, 64.0",P,["Loksey sonrası ilk koridordaki The Beginnings of the Undead Threat kitabını al.","Retrieve The Beginnings of the Undead Threat after Loksey.","The Beginnings of the Undead Threat hinter Loksey holen."],["Windstorm Hammer (chain reward)","Dancing Flame (chain reward)"],"Test of Faith → quest chain")
 ],
 "sunken-temple":[
 q("The Temple of Atal'Hakkar",H,38,"Fel'zerul","Stonard · 47, 54",P,["Tapınaktaki görev nesnelerini topla; ön zinciri tamamla.","Collect the temple quest objects after the prerequisite chain.","Tempel-Questgegenstände nach der Vorkette sammeln."],[],"Pool of Tears → quest chain"),
 q("Into The Temple of Atal'Hakkar",A,38,"Brohann Caskbelly","Stormwind · 69.4, 40.6",P,["Tapınaktaki görev hedeflerini tamamla.","Complete the temple objectives.","Tempelziele abschließen."],[],"In Search of The Temple → quest chain"),
 q("Zapper Fuel",H,47,"Liv Rizzlefix","Ratchet · 62, 38",P,["Tapınak görev malzemelerini topla; ön zinciri tamamla.","Collect the required temple materials after the prerequisite chain.","Benötigte Tempelmaterialien nach der Vorkette sammeln."],[],"Larion and Muigin → quest chain"),
 q("Haze of Evil",A,47,"Gregan Brewspewer","Feralas · 45, 25",P,["Tapınak hedeflerini tamamla; ön zinciri tamamlamış ol.","Complete the temple objectives after the prerequisite chain.","Tempelziele nach der Vorkette abschließen."],[],"Muigin and Larion → quest chain"),
 q("Jammal'an the Prophet",B,38,"Atal'ai Exile","The Hinterlands · 33, 75",P,["Jammal'an'ı yen ve kafasını getir.","Defeat Jammal'an and bring his head.","Jammal'an besiegen und seinen Kopf abgeben."],["Rainstrider Leggings","Helm of Exile"]),
 q("Into the Depths",B,46,"Marvon Rivetseeker","Tanaris · 52, 45",P,["Pit of Refuse altındaki Altar of Hakkar ile etkileş.","Interact with the Altar of Hakkar at the bottom of the Pit of Refuse.","Mit dem Altar of Hakkar unten im Pit of Refuse interagieren."],[],"The Sunken Temple → The Stone Circle"),
 q("Secret of the Circle",B,46,"Marvon Rivetseeker","Tanaris · 52, 45",P,["Atal'alarion sonrası havuzdaki yılan heykeliyle etkileş.","Interact with the serpent statue after defeating Atal'alarion.","Nach Atal'alarion mit der Schlangenstatue interagieren."],["Hakkari Urn"],"The Sunken Temple → The Stone Circle"),
 q("The Essence of Eranikus",B,48,"Shade of Eranikus · Essence drop","Sunken Temple",I,["Essence ile görevi başlat; boss odasındaki fontta teslim et.","Start the quest with the essence; turn it in at the font in the boss room.","Quest mit der Essenz starten; am Gefäß im Bossraum abgeben."],["Chained Essence of Eranikus"]),
 q("The God Hakkar",B,40,"Yeh'kinya","Tanaris · 67, 22",P,["Görev nesnesiyle Avatar of Hakkar'ı çağır ve Essence of Hakkar al.","Use the quest item to summon Avatar of Hakkar and recover Essence of Hakkar.","Avatar of Hakkar mit Questgegenstand beschwören und Essence of Hakkar holen."],["Avenguard Helm","Lifeforce Dirk","Gemburst Circlet"],"Screecher Spirits → The Prophecy of Mosh'aru → quest chain")
 ],
 "lower-blackrock":[
 q("The Pack Mistress",H,55,"Galamav the Marksman","Kargath · 6, 47",P,["Halycon'u yen.","Defeat Halycon.","Halycon besiegen."]),
 q("Operative Bijou",H,55,"Lexlort","Kargath · 5, 47",P,["LBRS içinde Bijou'yu bul; Bijou's Belongings'i aç.","Find Bijou inside LBRS to unlock Bijou's Belongings.","Bijou in LBRS finden; Bijou's Belongings freischalten."]),
 q("Warlord's Command",H,55,"Warlord Goretooth","Kargath · 5, 47",P,["Omokk, Voone ve Wyrmthalak hedefleri ile Blackrock Documents'ı tamamla; Horde Onyxia zinciri.","Complete Omokk, Voone, Wyrmthalak and Blackrock Documents; Horde Onyxia chain.","Omokk, Voone, Wyrmthalak und Blackrock Documents abschließen; Horde-Onyxia-Kette."]),
 q("Put Her Down",A,55,"Helendis Riverhorn","Morgan's Vigil · Burning Steppes",P,["Halycon'u yen.","Defeat Halycon.","Halycon besiegen."]),
 q("General Drakkisath's Command",A,55,"Overlord Wyrmthalak · item drop","LBRS",I,["Belgeyi kullan ve Marshal Maxwell'e götür; UBRS devam görevini aç.","Use the dropped command and take it to Marshal Maxwell; unlock the UBRS follow-up.","Befehl benutzen und zu Marshal Maxwell bringen; UBRS-Folgequest öffnen."]),
 q("Bijou's Belongings",H,55,"Bijou","LBRS",I,["Bijou'nun eşyalarını bul.","Recover Bijou's belongings.","Bijous Sachen beschaffen."],[],"Operative Bijou"),
 q("En-Ay-Es-Tee-Why",B,55,"Kibler","Flame Crest · 65, 21",P,["Spider egg hedefini tamamla.","Complete the spider egg objective.","Spinnenei-Ziel abschließen."]),
 q("Kibler's Exotic Pets",B,55,"Kibler","Flame Crest · 65, 21",P,["Worg pup'ı yakala.","Capture a worg pup.","Worgwelpen einfangen."]),
 q("Mother's Milk",B,55,"Ragged John","Flame Crest · 65, 23",P,["Mother Smolderweb'in poison etkisiyle NPC'ye dön.","Return to the quest giver with Mother Smolderweb's poison.","Mit Mother Smolderwebs Gift zum Questgeber zurückkehren."]),
 q("Seal of Ascension",B,57,"Vaelan","LBRS",I,["Unadorned Seal ve üç gemstone'u topla, takip görevini tamamla.","Collect the Unadorned Seal and three gemstones, then complete the follow-up.","Unadorned Seal und drei Edelsteine sammeln, dann Folgequest abschließen."],["Seal of Ascension"]),
 q("Urok Doomhowl",B,55,"Warosh","LBRS · near entrance",I,["Urok'u çağırmak için gerekli görev nesnelerini hazırla ve etkinliği tamamla.","Prepare the quest items to summon Urok and finish the event.","Questgegenstände zum Beschwören von Urok vorbereiten und Ereignis abschließen."]),
 q("The Final Tablets",B,40,"Prospector Ironboot","Steamwheedle Port · 66, 24",P,["LBRS tabletlerini topla; önce uzun zinciri tamamla.","Collect the LBRS tablets after completing the prerequisite chain.","LBRS-Tafeln nach der Vorkette sammeln."],[],"Screecher Spirits → quest chain")
 ],
 "upper-blackrock":[
 q("The Darkstone Tablet",H,57,"Shadowmage Vivian Lagrave","Kargath · 3, 48",P,["UBRS'deki tablet hedefini tamamla.","Recover the UBRS tablet.","UBRS-Tafel beschaffen."]),
 q("For The Horde!",H,55,"Thrall","Orgrimmar · 31, 37",P,["Rend Blackhand hedefini tamamla.","Complete the Rend Blackhand objective.","Rend-Blackhand-Ziel abschließen."],[],"Warlord's Command → quest chain"),
 q("Blood of the Black Dragon Champion",H,55,"Rexxar","Desolace · patrol",P,["General Drakkisath'tan kanı al; Onyxia erişim zinciri.","Recover blood from General Drakkisath for Onyxia access.","Blut von General Drakkisath für Onyxia-Zugang holen."],["Drakefire Amulet"],"Warlord's Command → Onyxia chain"),
 q("Doomrigger's Clasp",A,57,"Mayara Brightwing","Morgan's Vigil · 84, 69",P,["UBRS'de Doomrigger's Clasp'ı bul.","Locate Doomrigger's Clasp in UBRS.","Doomrigger's Clasp in UBRS finden."]),
 q("General Drakkisath's Demise",A,55,"Marshal Maxwell","Morgan's Vigil · 84, 68",P,["General Drakkisath'ı yen.","Defeat General Drakkisath.","General Drakkisath besiegen."],[],"General Drakkisath's Command (LBRS)"),
 q("Drakefire Amulet",A,50,"Haleh","Winterspring · Mazthoril (54.5, 51.2)",P,["Drakkisath'tan kanı al; Onyxia zincirini tamamla.","Recover Drakkisath's blood and finish the Onyxia chain.","Drakkisaths Blut holen und Onyxia-Kette abschließen."],["Drakefire Amulet"],"Dragonkin Menace → Onyxia chain"),
 q("Blackhand's Command",B,55,"Scarshield Quartermaster · item drop","Blackrock Mountain",O,["Belgeyi kullan; Drakkisath'ın arkasındaki orb ile etkileşerek BWL attunement tamamla.","Use the command and touch the orb beyond Drakkisath for BWL attunement.","Befehl benutzen und Kugel hinter Drakkisath für BWL-Zugang berühren."]),
 q("The Matron Protectorate",B,57,"Awbee","UBRS · ledge beyond Rend",I,["Awbee ile konuşup devam görevini al.","Speak to Awbee for the follow-up.","Mit Awbee sprechen und Folgequest annehmen."]),
 q("Pip Quickwit, At Your Service!",B,57,"Pip Quickwit","UBRS · The Beast",I,["The Beast skinning sonrasında NPC ortaya çıkar; takip zincirini kontrol et.","NPC appears after skinning The Beast; check the follow-up chain.","NPC erscheint nach Häuten von The Beast; Folgequest prüfen."]),
 q("Egg Collection",B,57,"Tinkee Steamboil","Flame Crest · 65, 23",P,["Rookery yumurta hedeflerini tamamla.","Complete the Rookery egg objectives.","Rookery-Eierziele abschließen."],[],"Broodling Essence → Egg Freezing"),
 q("Eye of the Emberseer",B,55,"Duke Hydraxis","Azshara · 79, 73",P,["Pyroguard Emberseer'ın gözünü al.","Recover Pyroguard Emberseer's eye.","Auge von Pyroguard Emberseer holen."],[],"Stormers and Rumblers + Poisoned Water"),
 q("The Demon Forge",B,55,"Lorax","Winterspring · 63, 73",P,["Blacksmith görev zincirini tamamla.","Complete the Blacksmith quest chain.","Schmiedekette abschließen."],["Plans: Demon Forged Breastplate"],"Lorax's Tale","Blacksmith")
 ],
 "scholomance":[
 q("Barov Family Fortune",H,52,"Alexi Barov","The Bulwark · 83, 71",P,["Barov aile tapularını topla.","Collect the Barov family deeds.","Barov-Familienurkunden sammeln."]),
 q("Barov Family Fortune",A,52,"Weldon Barov","Chillwind Camp · 43, 83",P,["Barov aile tapularını topla.","Collect the Barov family deeds.","Barov-Familienurkunden sammeln."]),
 q("The Darkreaver Menace",H,58,"Sagorne Creststrider","Orgrimmar · 38, 35",P,["Shaman görev etkinliğini tamamla.","Complete the Shaman quest encounter.","Schamanen-Questereignis abschließen."],[],"Material Assistance","Shaman"),
 q("Plagued Hatchlings",B,55,"Betina Bigglezink","Light's Hope Chapel · 71.6, 50.0",P,["Plagued Hatchling hedeflerini tamamla.","Complete Plagued Hatchling objectives.","Plagued-Hatchling-Ziele abschließen."]),
 q("Healthy Dragon Scale",B,55,"Plagued Hatchling · scale drop","Scholomance",I,["Scale'i Argent Dawn itibarı için teslim et; tekrar edilebilir.","Turn in the scale for Argent Dawn reputation; repeatable.","Schuppe für Argent-Dawn-Ruf abgeben; wiederholbar."],[],"Plagued Hatchlings"),
 q("Doctor Theolen Krastinov, the Butcher",B,55,"Eva Sarkhoff","Caer Darrow · 70, 73",P,["Krastinov'u yen ve görev hedeflerini tamamla.","Defeat Krastinov and complete the remaining objectives.","Krastinov besiegen und restliche Ziele erfüllen."]),
 q("Krastinov's Bag of Horrors",B,55,"Eva Sarkhoff","Caer Darrow · 70, 73",P,["Jandice Barov'dan çantayı al.","Loot the bag from Jandice Barov.","Tasche von Jandice Barov holen."],[],"Doctor Theolen Krastinov, the Butcher"),
 q("Kirtonos the Herald",B,55,"Eva Sarkhoff","Caer Darrow · 70, 73",P,["Kirtonos'u çağırıp yen; Spectral Essence'i sakla.","Summon and defeat Kirtonos; keep Spectral Essence.","Kirtonos beschwören und besiegen; Spectral Essence behalten."],["Spectral Essence"],"Krastinov's Bag of Horrors"),
 q("Dawn's Gambit",B,57,"Betina Bigglezink","Light's Hope Chapel · 71.6, 50.0",P,["Uzun zincir sonrası Scholomance etkinliğini tamamla.","Complete the Scholomance event after the long chain.","Scholomance-Ereignis nach der langen Kette abschließen."],[],"Broodling Essence → quest chain"),
 q("The Lich, Ras Frostwhisper",B,57,"Magistrate Marduke","Caer Darrow · 70, 74",P,["Spectral Essence takarak NPC'yi gör; uzun zincir sonunda Ras Frostwhisper hedefini tamamla.","Equip Spectral Essence to see the NPC; complete Ras Frostwhisper objective at the end of the chain.","Spectral Essence ausrüsten, um NPC zu sehen; Ras Frostwhisper am Ende der Kette abschließen."],[],"Doctor Theolen Krastinov, the Butcher → quest chain")
 ],
 "wailing-caverns":[
 q("Deviate Hides",B,13,"Nalpak","The Barrens · 46.4, 33.7",P,["20 Deviate Hide topla; mağaranın üstündeki NPC'ye dön.","Gather 20 hides and return to the NPC above the cavern.","20 Häute sammeln und zum NPC oberhalb der Höhle zurückkehren."],["Deviate Hide Pack","Slick Deviate Leggings"]),
 q("Trouble at the Docks",B,14,"Crane Operator Bigglefuzz","Ratchet · 63.0, 37.6",P,["Dış tünellerde Mad Magglish'ten 99-Year-Old Port al.","Recover 99-Year-Old Port from Mad Magglish in the outer tunnels.","99-Year-Old Port von Mad Magglish in den äußeren Gängen holen."]),
 q("Smart Drinks",B,13,"Mebok Mizzyrix","Ratchet · 62.4, 37.6",P,["Devouring Ectoplasm'dan Wailing Essence topla.","Collect Wailing Essences from Devouring Ectoplasm.","Wailing Essences von Devouring Ectoplasm sammeln."],[],"Raptor Horns"),
 q("Deviate Eradication",B,15,"Ebru","The Barrens · 46.4, 33.7",P,["Ravager, Viper, Shambler ve Dreadfang türlerinden yedişer tane öldür.","Defeat seven each of Ravagers, Vipers, Shamblers and Dreadfangs.","Je sieben Ravager, Viper, Shambler und Dreadfang besiegen."],["Pattern: Deviate Scale Belt","Sizzle Stick","Dagmire Gauntlets"]),
 q("Glowing Shard",B,15,"Mutanus the Devourer","Wailing Caverns",I,["Shard'ı kullan, Falla Sagewind'e ve faction'ına ait teslim NPC'sine git.","Use the shard, visit Falla Sagewind, then your faction's turn-in NPC.","Splitter benutzen, Falla Sagewind und dann den Fraktions-NPC aufsuchen."],["Talbar Mantle","Quagmire Galoshes"]),
 q("Serpentbloom",H,14,"Apothecary Zamah","Thunder Bluff · 23.0, 21.0",P,["İç ve dış mağaralarda Serpentbloom topla.","Gather Serpentbloom inside and outside the instance.","Serpentbloom innerhalb und außerhalb der Instanz sammeln."],["Apothecary Gloves","Heat Resistant Mitts","Safety Boots"]),
 q("Leaders of the Fang",H,10,"Nara Wildmane","Thunder Bluff · 75.6, 31.2",P,["Dört Fang liderinin gem'lerini topla.","Collect the gems from the four Fang leaders.","Edelsteine der vier Fang-Anführer sammeln."],["Crescent Staff","Wingblade","Hammerbone"])
 ],
 "deadmines":[
 q("Destruction in Deadmines",A,9,"Alba Fairmoon","Westfall · 52.4, 53.0",P,["Gilnid'in odasındaki detonator hedefini tamamla.","Complete the detonator objective in Gilnid's room.","Detonator-Ziel in Gilnids Raum abschließen."],[],"Testing the Wells → quest chain",undefined,92753),
 q("The Defias Brotherhood",A,14,"Gryan Stoutmantle","Westfall · 56.2, 47.6",P,["Edwin VanCleef'in kafasını getir.","Return with Edwin VanCleef's head.","Edwin VanCleefs Kopf abgeben."],["Chausses of Westfall","Tunic of Westfall","Staff of Westfall"],"The Defias Brotherhood chain"),
 q("Underground Assault",A,15,"Shoni the Shilent","Stormwind · 62.6, 34.2",P,["Sneed's Shredder'dan Gnoam Sprecklesprocket al.","Loot Gnoam Sprecklesprocket from Sneed's Shredder.","Gnoam Sprecklesprocket von Sneed's Shredder erbeuten."],["Polar Gauntlets","Sable Wand","Bravo's Armbands","Dreamer's Leggings"]),
 q("The Unsent Letter",A,16,"Edwin VanCleef · An Unsent Letter","The Deadmines",I,["Mektubu Baros Alexston'a teslim et; Stockade zincirini açar.","Deliver the letter to Baros Alexston; starts the Stockade chain.","Brief bei Baros Alexston abgeben; startet Stockade-Kette."],["Seal of Wrynn (chain reward)"])
 ],
 "blackfathom-deeps":[
 q("The Orb of Soran'ruk",B,20,"Doan Karhan","The Barrens · 49.2, 57.2",P,["Twilight Acolyte'lardan Soran'ruk Fragment topla; Warlock zinciri.","Collect fragments from Twilight Acolytes as part of the Warlock chain.","Fragmente von Twilight Acolytes für die Hexenmeisterkette sammeln."],["Orb of Soran'ruk","Staff of Soran'ruk"],undefined,"Warlock"),
 q("Seeking the Kor Gem",A,20,"Thundris Windweaver","Darkshore · 37.4, 40.2",P,["Naga Witch'lerden Corrupted Kor Gem al.","Loot Corrupted Kor Gem from Naga Witches.","Corrupted Kor Gem von Naga-Hexen erbeuten."],["Verigan's Fist (chain reward)"],"The Test of Righteousness","Paladin"),
 q("Seeking the Kor Gem",H,20,"Ulric Frostveil","Ashenvale · 11.8, 34.4",P,["Naga Witch'lerden Corrupted Kor Gem al.","Loot Corrupted Kor Gem from Naga Witches.","Corrupted Kor Gem von Naga-Hexen erbeuten."],["Wolfsbane (chain reward)"],"A Moon-Kissed Blade","Paladin"),
 q("Knowledge in the Deeps",A,18,"Gerrig Bonegrip","Ironforge · 50.4, 6.0",P,["Ghamoo-ra yakınında su altındaki sandıktan Lorgalis Manuscript al. Minimum seviye 18 görünüyor; oyunda kontrol et.","Recover Lorgalis Manuscript from a submerged chest near Ghamoo-ra. Minimum level appears to be 18; check in game.","Lorgalis Manuscript aus einer Unterwassertruhe bei Ghamoo-ra holen. Mindeststufe vermutlich 18; im Spiel prüfen."],["Sustaining Ring"],undefined,undefined,971),
 q("In Search of Thaelrid",A,18,"Dawnwatcher Shaedlass","Darnassus · 55.4, 24.6",P,["Ghamoo-ra bölgesindeki su altı mağarasında Thaelrid'i bul. Villainy için zorunlu değil.","Find Thaelrid in the submerged cavern near Ghamoo-ra. Optional breadcrumb.","Thaelrid in der Unterwasserhöhle bei Ghamoo-ra finden. Optionale Vorquest."],[],undefined,undefined,1198),
 q("Blackfathom Villainy",A,18,"Argent Guard Thaelrid","Blackfathom Deeps · underwater cavern",I,["Twilight Lord Kelris'i yenip kafasını getir.","Defeat Twilight Lord Kelris and recover his head.","Twilight Lord Kelris besiegen und seinen Kopf holen."],["Gravestone Scepter","Arctic Buckler","Dark Ritual Leggings","Cultist's Armguards"],undefined,undefined,1200),
 q("Blackfathom Villainy",H,18,"Argent Guard Thaelrid","Blackfathom Deeps · underwater cavern",I,["Twilight Lord Kelris'i yenip kafasını getir.","Defeat Twilight Lord Kelris and recover his head.","Twilight Lord Kelris besiegen und seinen Kopf holen."],["Gravestone Scepter","Arctic Buckler","Dark Ritual Leggings","Cultist's Armguards"],undefined,undefined,6561),
 q("Researching the Corruption",A,18,"Gershala Nightwhisper","Darkshore · 38.4, 43.0",P,["Naga ve satyr'lerden Corrupted Brain Stem topla; dış tüneller de sayılır.","Gather Corrupted Brain Stems from naga and satyrs; outer tunnels also count.","Corrupted Brain Stems von Naga und Satyrn sammeln; Außengänge zählen ebenfalls."],["Beetle Clasps","Prelacy Cape","Staghide Armguards"],"The Corruption Abroad",undefined,1275),
 q("Twilight Falls",A,20,"Argent Guard Manados","Darnassus · 55.2, 23.6",P,["Twilight cultist'lerinden pendant topla.","Gather pendants from Twilight cultists.","Anhänger von Twilight-Kultisten sammeln."],["Nimbus Boots","Heartwood Girdle","Silvered Gauntlets"],undefined,undefined,1199),
 q("The Essence of Aku'Mai",H,17,"Je'neu Sancrea","Ashenvale · 11.6, 34.2",P,["Mağara içi ve dışındaki kristallerden 20 sapphire topla.","Gather 20 sapphires from crystals inside and outside the instance.","20 Saphire aus Kristallen innerhalb und außerhalb der Instanz sammeln."],[],undefined,undefined,6563),
 q("Allegiance to the Old Gods",H,17,"Je'neu Sancrea","Ashenvale · 11.6, 34.2",P,["Lorgus Jett'i yen; ön görev zincirini kontrol et.","Defeat Lorgus Jett; check the preceding quest step.","Lorgus Jett besiegen; vorherigen Questschritt prüfen."],["Band of the Fist","Chestnut Mantle"],undefined,undefined,6565),
 q("Amongst the Ruins",H,21,"Je'neu Sancrea","Ashenvale · 11.6, 34.2",P,["Su altında Fathom Core'u al; Baron Aquanis tetiklenir.","Loot the submerged Fathom Core to trigger Baron Aquanis.","Untergetauchten Fathom Core plündern; Baron Aquanis erscheint."],[],undefined,undefined,6921),
 q("Baron Aquanis",H,21,"Strange Water Globe","Blackfathom Deeps · Fathom Core",I,["Baron'dan düşen globe'u Je'neu'ya götür.","Take the globe dropped by the Baron to Je'neu.","Die Kugel des Barons zu Je'neu bringen."],["Outlaw Sabre","Witch's Finger","Dreamer's Chestguard"])
 ],
 "excavation-wetlands":[
 q("Seeking Caitlin",A,24,"Llana","Ashenvale · 35.0, 48.4",P,["Menethil Harbor'da Caitlin Grassman'ı bul; Lost in the Thicket Things zincirini aç.","Find Caitlin Grassman in Menethil Harbor to unlock Lost in the Thicket Things.","Caitlin Grassman in Menethil Harbor finden; öffnet Lost in the Thicket Things."],["Greater Healing Potion","Mana Potion","Swiftness Potion","Satchel of Potions"]),
 q("Lost in the Thicket Things",A,24,"Caitlin Grassman","Menethil Harbor",P,["Relic Guardian yakınındaki platformda Ardin Grassman'ı bul.","Find Ardin Grassman by the platform near Relic Guardian.","Ardin Grassman an der Plattform beim Relic Guardian finden."],[],"Seeking Caitlin"),
 q("Highland Hides",A,24,"James Halloran","Wetlands · 8.6, 55.6",P,["Thicket hayvanlarından deri topla.","Gather hides from Thicket beasts.","Häute von Thicket-Tieren sammeln."],[],"Young Crocolisk Skins"),
 q("Horrors in the Highland",A,24,"Rethiel the Greenwarden","Wetlands · 56.2, 40.4",P,["Shadetooth sonrasındaki kamp kulübesi yakınında Highland Horror'u yen.","Defeat Highland Horror near the hut beyond Shadetooth.","Highland Horror bei der Hütte nach Shadetooth besiegen."],["Ironwood Destroyer","Curl of Life","Hornbeam Heft"],"Tramping Paws → quest chain"),
 q("Dragonmaw Rumors",H,24,"Zaruk","Arathi Highlands · 74.4, 35.6",P,["Kazı alanındaki düşman hedeflerini tamamla; Open the Maw zincirini açar.","Complete the excavation kill objectives; unlocks Open the Maw.","Gegnerziele der Ausgrabung erfüllen; öffnet Open the Maw."],["Knife-Polishing Rag","Dirt-Heavy Bracers","Bloody Map"],undefined,undefined,95663)
 ],
 "gnomeregan":[
 q("A Fine Mess",B,20,"Kernobee","Gnomeregan · Dormitory",I,["Kernobee'yi girişe kadar koru; bot sayacı bitmeden portaldan çık.","Escort Kernobee to the entrance and exit before the bot countdown expires.","Kernobee zum Eingang eskortieren und vor Ablauf des Bot-Countdowns hinausgehen."],["Fairywing Mantle","Technician's Bracers","Fire-welded Bracers"]),
 q("The Sparklematic 5200!",B,25,"The Sparklematic 5200","Gnomeregan · Clean Zone",I,["Grime-Encrusted Object'i makinede temizle.","Clean a Grime-Encrusted Object at the machine.","Grime-Encrusted Object am Automaten reinigen."]),
 q("Grime-Encrusted Ring",B,28,"Dark Iron mobs · ring drop","Gnomeregan",I,["Yüzüğü makinede temizle; Return of the Ring için 30 silver, Silver Bar ve Moss Agate hazırla.","Clean the ring; prepare 30 silver, a Silver Bar and Moss Agate for Return of the Ring.","Ring reinigen; 30 Silber, Silver Bar und Moss Agate für Return of the Ring vorbereiten."],["Talvash's Gold Ring (Alliance follow-up)","Nogg's Gold Ring (Horde follow-up)"]),
 q("Data Rescue",A,25,"Master Mechanic Castpipe","Ironforge · 70.0, 47.4",P,["Dışarıdan White Punch Card al. 3005-A → B → C → D makineleriyle Prismatic Punch Card üret.","Obtain a White Punch Card outside, then use machines 3005-A → B → C → D to create a Prismatic Punch Card.","White Punch Card draußen holen; Maschinen 3005-A → B → C → D für die Prismatic Punch Card nutzen."],["Repairman's Cape","Mechanic's Pipehammer"]),
 q("Essential Artificials",A,24,"Klockmort Spannerspan","Ironforge · 69.0, 46.8",P,["Dungeon'daki kutulardan Essential Artificials topla.","Collect Essential Artificials from boxes inside.","Essential Artificials aus Kisten in der Instanz sammeln."]),
 q("Gnogaine",A,25,"Ozzie Togglevolt","Dun Morogh · 45.8, 49.2",P,["Irradiated trogg'lardan phial doldur.","Fill the phial using irradiated troggs.","Phiole bei verstrahlten Troggs füllen."]),
 q("The Only Cure is More Green Glow",A,20,"Ozzie Togglevolt","Dun Morogh · 45.8, 49.2",P,["Slime ve poison elemental'larından Heavy Leaden Collection Phial doldur; örnek iki saat dayanır.","Fill the heavy phial from slimes and poison elementals; sample lasts two hours.","Schwere Phiole bei Schleimen und Giftelementaren füllen; Probe hält zwei Stunden."],[],"Gnogaine"),
 q("Gyrodrillmatic Excavationators",A,20,"Shoni the Shilent","Stormwind · 62.6, 34.2",P,["Mekanik düşmanlardan Robo-mechanical Guts topla.","Gather Robo-mechanical Guts from dungeon mobs.","Robo-mechanical Guts von Instanzgegnern sammeln."],["Shilly Mitts","Operator's Gloves","Shoni's Disarming Tool"]),
 q("Save Techbot's Brain!",A,20,"Tinkmaster Overspark","Ironforge · 70.6, 50.4",P,["Instance dışındaki kuzey odasında Techbot'u yen.","Defeat Techbot in the northern room outside the instance.","Techbot im nördlichen Raum außerhalb der Instanz besiegen."]),
 q("The Grand Betrayal",A,25,"High Tinker Mekkatorque","Ironforge · 69.8, 49.2",P,["Mekgineer Thermaplugg'ı yen.","Defeat Mekgineer Thermaplugg.","Mekgineer Thermaplugg besiegen."],["Civinad Robes","Triprunner Dungarees","Dual Reinforced Leggings"]),
 q("Rig Wars",H,25,"Nogg","Orgrimmar · 75.8, 25.2",P,["Thermaplugg'dan safe combination ve odadaki sandıktan Rig Blueprints al.","Loot the safe combination from Thermaplugg and Rig Blueprints from the chest behind him.","Safe-Kombination von Thermaplugg und Rig Blueprints aus der Truhe hinter ihm holen."],["Civinad Robes","Triprunner Dungarees","Dual Reinforced Leggings"])
 ],
 "uldaman":[
 q("Power Stones",B,30,"Rigglefuzz","Badlands · 42.6, 53.0",O,["Dış tünellerde Shadowforge cücelerinden Power Stones topla.","Gather Power Stones from Shadowforge dwarves outside the instance.","Power Stones von Shadowforge-Zwergen außerhalb der Instanz sammeln."],["Energized Stone Circle","Duracin Bracers","Everlast Boots","Charged Leather Bracers"]),
 q("Solution to Doom",B,30,"Theldurin the Lost","Badlands · 51.6, 76.6",O,["Dış mağaradaki Ancient Chest'ten Tablet of Ryun'eh al.","Retrieve Tablet of Ryun'eh from the Ancient Chest in the outer cave.","Tablet of Ryun'eh aus der Ancient Chest in der Außenhöhle holen."],["Doomsayer's Robe","Doomcaller's Pants","Fists of Impending Doom"]),
 q("The Platinum Discs",B,40,"Discs of Norgannon","Uldaman · Archaedas vault",I,["Archaedas sonrasında disklerle konuş; Ironforge/Thunder Bluff teslim zincirine devam et.","Interact with the discs after Archaedas; continue to Ironforge or Thunder Bluff.","Nach Archaedas mit den Scheiben interagieren; in Eisenschmiede oder Donnerfels fortsetzen."],["Thawpelt Sack"]),
 q("A Sign of Hope",A,35,"Prospector Ryedol","Badlands · 53.4, 43.2",P,["Dış tünellerde Hammertoe Grez'i bul (37.9, 10.6).","Find Hammertoe Grez in the outer tunnels (37.9, 10.6).","Hammertoe Grez in den Außengängen finden (37.9, 10.6)."]),
 q("Agmond's Fate",A,30,"Prospector Ironband","Loch Modan · 65.8, 65.6",P,["Trogg'lardan Carved Stone Urns topla.","Collect Carved Stone Urns from troggs.","Carved Stone Urns von Troggs sammeln."],["Prospector Gloves","Restorer's Fine Gloves","Excavator Gauntlets"],"Ironband Wants You! → Murdaloc"),
 q("The Shattered Necklace",A,37,"Shattered Necklace · random drop","Uldaman",I,["Kolye ile Talvash'a dön, 5 Silver Bar ile tamir et. Paladin cesedi, üç gem (Galgann odası, Lost Vikings odası, Grimlok); Phial ile teslimden sonra Archaedas power source al.","Return the necklace to Talvash with five Silver Bars. Follow the corpse and three-gem chain (Galgann, Lost Vikings, Grimlok); turn in via the phial before Archaedas's power source.","Halskette mit fünf Silver Bars zu Talvash bringen. Leiche und drei Edelsteine (Galgann, Lost Vikings, Grimlok); vor Archaedas per Phiole abgeben."],["Talvash's Enhancing Necklace"]),
 q("Reclaimed Treasures",A,33,"Krom Stoutarm","Ironforge · 74.2, 9.6",O,["Dış alandaki sandığı bul (35.7, 23.5).","Find the chest in the outer area (35.7, 23.5).","Truhe im Außenbereich finden (35.7, 23.5)."]),
 q("The Lost Dwarves",A,35,"Prospector Stormpike","Ironforge · 74.2, 12.0",P,["Baelog'u bul; The Hidden Chamber'da Ironaya'yı çağırıp yen.","Find Baelog, then summon and defeat Ironaya in The Hidden Chamber.","Baelog finden; in The Hidden Chamber Ironaya beschwören und besiegen."],["Dwarven Charge","Explorer's League Lodestar","Guardian Staff"]),
 q("The Lost Tablets of Will",A,35,"Advisor Belgrum","Ironforge · 77.2, 10.0",P,["Galgann Firehammer arkasındaki Tablet of Will'i al.","Recover the Tablet of Will behind Galgann Firehammer.","Tablet of Will hinter Galgann Firehammer holen."],["Medal of Courage","Medal of Valor"],"A Sign of Hope → An Ambassador of Evil"),
 q("Uldaman Reagent Run",A,38,"Ghak Healtouch","Loch Modan · 37.0, 49.2",O,["Dış tünellerden Magenta Fungus Caps topla.","Collect Magenta Fungus Caps in the outer tunnels.","Magenta Fungus Caps in den Außengängen sammeln."],[],"Badlands Reagent Run"),
 q("Necklace Recovery",H,37,"Dran Droffers","Orgrimmar · 59.4, 36.8",P,["Kolye → Take 2 → üç gem ve Archaedas power source zinciri; Galgann, Lost Vikings ve Grimlok odalarını kontrol et.","Necklace → Take 2 → three gems and Archaedas power source; check Galgann, Lost Vikings and Grimlok.","Halskette → Take 2 → drei Edelsteine und Archaedas' Energiequelle; Galgann, Lost Vikings und Grimlok prüfen."],["Jarkal's Enhancing Necklace"]),
 q("Reclaimed Treasures",H,33,"Patrick Garrett","Undercity · 62.6, 48.4",O,["Dış mağaradaki sandığı bul (34.2, 18.4).","Find the chest in the outer cave (34.2, 18.4).","Truhe in der Außenhöhle finden (34.2, 18.4)."]),
 q("Uldaman Reagent Run",H,38,"Jarkal Mossmeld","Badlands · 2.6, 46.0",O,["Dış tünellerden Magenta Fungus Caps topla.","Gather Magenta Fungus Caps in outer tunnels.","Magenta Fungus Caps in Außengängen sammeln."],[],"Badlands Reagent Run")
 ],
 "zulfarrak":[
 q("Divino-matic Rod",B,40,"Chief Engineer Bilgewhizzle","Tanaris · 52.4, 28.4",P,["Piramit etkinliğinden sonra Sergeant Bly'dan rod al.","Recover the rod from Sergeant Bly after the pyramid event.","Stab nach dem Pyramidenereignis von Sergeant Bly holen."],["Masons Fraternity Ring","Engineer's Guild Headpiece","Magister Cowl"]),
 q("Gahz'rilla",B,40,"Wizzle Brassbolts","Thousand Needles · 78.0, 77.0",P,["Mallet ile boss'u çağır ve Electrified Scale al.","Summon the boss with the mallet and recover its Electrified Scale.","Boss mit dem Hammer beschwören und Electrified Scale holen."],["Carrot on a Stick"]),
 q("Scarab Shells",B,40,"Tran'rek","Tanaris · 51.6, 26.8",P,["Scarab'lardan Uncracked Scarab Shells topla.","Gather Uncracked Scarab Shells from scarabs.","Uncracked Scarab Shells von Skarabäen sammeln."]),
 q("Tiara of the Deep",B,40,"Tabetha","Dustwallow Marsh · 46.0, 57.0",P,["Hydromancer Velratha'dan tiara al.","Loot the tiara from Hydromancer Velratha.","Tiara von Hydromancer Velratha erbeuten."],["Gemshale Pauldrons","Dank Shoulderpads","Spellshifter Rod"]),
 q("The Prophecy of Mosh'aru",B,40,"Yeh'kinya","Tanaris · 67.0, 22.4",P,["Theka the Martyr ve Hydromancer Velratha'dan tabletleri al; Sunken Temple zinciri açılır.","Loot tablets from Theka and Velratha; continues into Sunken Temple.","Tafeln von Theka und Velratha holen; Kette führt zum Versunkenen Tempel."],[],"Screecher Spirits"),
 q("Troll Temper",B,40,"Trenton Lighthammer","Tanaris · 51.4, 28.6",P,["Troll düşmanlarından Troll Temper topla.","Gather Troll Temper from trolls.","Troll Temper von Trollen sammeln."]),
 q("Nekrum's Medallion",A,40,"Thadius Grimshade","Blasted Lands · 67.0, 19.4",P,["Piramit dalgalarındaki Nekrum Gutchewer'dan madalyonu al.","Loot the medallion from Nekrum Gutchewer during the pyramid waves.","Medaillon von Nekrum Gutchewer während der Pyramidenwellen holen."],[],"Witherbark Cages → Thadius Grimshade"),
 q("The Witch Doctor's Head",A,39,"Archmage Lan'dalock","Alterac Mountains · 15.4, 73.8",P,["Witch Doctor Zum'rah'nın kafasını al.","Recover Witch Doctor Zum'rah's head.","Kopf von Witch Doctor Zum'rah holen."]),
 q("The Spider God",H,40,"Master Gadrin","Durotar · 56.0, 74.6",P,["Theka the Martyr odasındaki tableti oku.","Read the tablet in Theka the Martyr's room.","Tafel im Raum von Theka the Martyr lesen."],[],"Venom Bottles → Consult Master Gadrin"),
 q("Zum'rah's Head",H,42,"Mazu'kon","Mulgore · 32.4, 20.6",P,["Witch Doctor Zum'rah'nın kafasını al.","Recover Witch Doctor Zum'rah's head.","Kopf von Witch Doctor Zum'rah holen."])
 ],
 "maraudon":[
 q("Legends of Maraudon",B,41,"Cavindra","Desolace · 32.1, 63.6",I,["Mor kanatta Lord Vyletongue'dan diamond, turuncu kanatta Noxxion'dan rod al; Celebras'ı yen ve ruhuyla konuş.","Collect the diamond from Vyletongue in Purple and rod from Noxxion in Orange; defeat Celebras and speak to his spirit.","Diamant von Vyletongue in Violett und Stab von Noxxion in Orange holen; Celebras besiegen und mit seinem Geist sprechen."]),
 q("Rot and Regret",B,35,"Woodwyrd","Shen'dralas · 69.4, 71.8",P,["Rotgrip'in yüzdüğü sudan Vial of Earth Song Water al; Agamaggan zinciriyle bağlantılı.","Collect Vial of Earth Song Water near Rotgrip; connects to Agamaggan's chain.","Vial of Earth Song Water bei Rotgrip holen; mit Agamaggan-Kette verbunden."],["Overgrown Cuffs","Thornplated Cord"],undefined,undefined,93404),
 q("Seed of Life",B,39,"Zaetar's Spirit","Maraudon · Princess Theradras",I,["Princess sonrası ruhla konuş; Keeper Remulos'a Moonglade'de teslim et.","Speak to the spirit after Princess; turn in to Keeper Remulos in Moonglade.","Nach Princess mit dem Geist sprechen; bei Keeper Remulos in Moonglade abgeben."],[],undefined,undefined,7066),
 q("The Pariah's Instructions",B,39,"Centaur Pariah","Desolace · 50.4, 86.6",P,["Nameless Prophet'ten Amulet of Spirits al; dış ve iç iki kanattaki beş Kahn'ın gem'lerini birleştir.","Use the Prophet's amulet to materialize five Khans across both wings and outer tunnels; combine their gems.","Amulett des Propheten für fünf Khane in beiden Flügeln und Außengängen nutzen; Edelsteine vereinen."],["Mark of the Chosen"]),
 q("Twisted Evils",B,41,"Willow","Desolace · 62.2, 39.6",P,["Her iki kanattaki düşmanlardan Theradric Crystal Carvings topla.","Gather Theradric Crystal Carvings in either wing.","Theradric Crystal Carvings in beiden Flügeln sammeln."],["Acumen Robes","Sprightring Helm","Relentless Chain","Hulkstone Pauldrons"]),
 q("Corruption of Earth and Seed",A,45,"Keeper Marandis","Desolace · 63.8, 10.6",P,["Princess Theradras'ı yen.","Defeat Princess Theradras.","Princess Theradras besiegen."],["Thrash Blade","Resurgence Rod","Verdant Keeper's Aim"]),
 q("Corruption of Earth and Seed",H,45,"Selendra","Desolace · 26.8, 77.6",P,["Princess Theradras'ı yen.","Defeat Princess Theradras.","Princess Theradras besiegen."],["Thrash Blade","Resurgence Rod","Verdant Keeper's Aim"]),
 q("Shadowshard Fragments",A,39,"Archmage Tervosh","Dustwallow Marsh · Theramore (66.4, 49.3)",O,["Mor girişin önündeki Shadowshard Rumbler ve Shadowshard Smasher'lardan 10 Shadowshard Fragment topla, Theramore'daki Archmage Tervosh'a götür.","Collect 10 Shadowshard Fragments from the Shadowshard Rumblers and Smashers outside the purple entrance and return them to Archmage Tervosh in Theramore.","10 Shadowshard Fragments von Shadowshard Rumblers und Smashers vor dem violetten Eingang sammeln und Archmage Tervosh in Theramore bringen."],["Zealous Shadowshard Pendant","Prodigious Shadowshard Pendant"]),
 q("Shadowshard Fragments",H,39,"Uthel'nay","Orgrimmar · 39.0, 86.1",O,["Mor girişin önündeki Shadowshard Rumbler ve Shadowshard Smasher'lardan 10 Shadowshard Fragment topla, Orgrimmar'daki Uthel'nay'a götür.","Collect 10 Shadowshard Fragments from the Shadowshard Rumblers and Smashers outside the purple entrance and return them to Uthel'nay in Orgrimmar.","10 Shadowshard Fragments von Shadowshard Rumblers und Smashers vor dem violetten Eingang sammeln und Uthel'nay in Orgrimmar bringen."],["Zealous Shadowshard Pendant","Prodigious Shadowshard Pendant"]),
 q("Vyletongue Corruption",A,41,"Talendria","Desolace · 68.4, 8.8",P,["Turuncu kanat önündeki havuzda vial doldur; içerde bitkilere kullanıp sekiz Noxxious Scion yen.","Fill the vial at the pool before Orange; use on plants inside and defeat eight Noxxious Scions.","Phiole am Becken vor Orange füllen; innen an Pflanzen nutzen und acht Noxxious Scions besiegen."],["Woodseed Hoop","Sagebrush Girdle","Branchclaw Gauntlets"]),
 q("Vyletongue Corruption",H,41,"Vark Battlescar","Desolace · 23.2, 70.2",P,["Turuncu kanat önündeki havuzda vial doldur; içerde bitkilere kullanıp sekiz Noxxious Scion yen.","Fill the vial at the pool before Orange; use on plants inside and defeat eight Noxxious Scions.","Phiole am Becken vor Orange füllen; innen an Pflanzen nutzen und acht Noxxious Scions besiegen."],["Woodseed Hoop","Sagebrush Girdle","Branchclaw Gauntlets"]),
 q("An'she's Radiance",H,43,"Olana Brighthoof","Mulgore · 32.6, 24.0",P,["Landslide arkasındaki kristali al.","Collect the crystal behind Landslide.","Kristall hinter Landslide holen."])
 ],
 "blackrock-depths":[
 q("A Taste of Flame",B,52,"Cyrus Therepentous","Burning Steppes · 94.8, 31.6",P,["Bael'Gar'ı yen; Black Dragonflight Molt zincirini tamamla.","Defeat Bael'Gar after the Black Dragonflight Molt chain.","Bael'Gar nach der Black Dragonflight Molt-Kette besiegen."],["Shaleskin Cape","Wyrmhide Spaulders","Valconian Sash"],"Divine Retribution → Trinkets..."),
 q("Dark Iron Legacy",B,48,"Franclorn Forgewright (ghost)","Blackrock Mountain",P,["Ölü halde NPC ile konuş. Fineous Darkvire'dan Ironfel al ve anıta götür.","Speak to the ghost while dead; recover Ironfel from Fineous and take it to the monument.","Als Geist mit dem NPC sprechen; Ironfel von Fineous zum Denkmal bringen."],["Shadowforge Key"]),
 q("Ribbly Screwspigot",B,48,"Yuka Screwspigot","Burning Steppes · 66.0, 22.0",P,["Grim Guzzler'da Ribbly'nin kafasını al.","Recover Ribbly's Head in the Grim Guzzler.","Ribblys Kopf im Grim Guzzler holen."],["Rancor Boots","Penance Spaulders","Splintsteel Armor"]),
 q("The Heart of the Mountain",B,50,"Maxwort Uberglint","Burning Steppes · 65.2, 23.8",P,["Watchman Doomgrip sonrası vault'taki kalbi al.","Loot the heart in the vault after Watchman Doomgrip.","Herz im Gewölbe nach Watchman Doomgrip holen."]),
 q("The Love Potion",B,50,"Mistress Nagmara","BRD · Grim Guzzler",I,["Gromsblood, Giant Silver Vein ve Golakka Hot Springs suyuyla vial hazırla.","Collect Gromsblood, Giant Silver Vein and fill the vial at Golakka Hot Springs.","Gromsblood, Giant Silver Vein und Wasser aus Golakka Hot Springs sammeln."],["Manacle Cuffs","Nagmara's Whipping Belt","Boots of Requite","Private Rocknot's Spare Bracers"]),
 q("Marshal Windsor",A,48,"Marshal Maxwell","Burning Steppes · 84.6, 68.8",P,["Hapiste Windsor'u bul; Abandoned Hope'a devam et. Onyxia zinciri için birden fazla koşu gerekir.","Locate Windsor in prison and continue Abandoned Hope; Onyxia chain takes multiple runs.","Windsor im Gefängnis finden; Abandoned Hope fortsetzen. Onyxia-Kette benötigt mehrere Durchläufe."],["Conservator Helm","Shieldplate Sabatons","Windshear Leggings","Cindercloth Gown"],"Dragonkin Menace → The True Masters"),
 q("A Crumpled Up Note",A,48,"Dark Iron mobs · note drop","Blackrock Depths",I,["Windsor'a notu götür; Argelmach ve Angerforge bilgilerini al, Jail Break escort'u tamamla.","Take the note to Windsor; recover information from Argelmach and Angerforge, then complete Jail Break.","Notiz zu Windsor bringen; Informationen von Argelmach und Angerforge holen, dann Jail Break eskortieren."],["Drakefire Amulet (chain reward)"],"Abandoned Hope"),
 q("Hurley Blackbreath",A,50,"Ragnar Thunderbrew","Dun Morogh · 46.8, 52.4",P,["Barın deposundaki fıçıları kırarak Hurley'yi çağır; tarifi al.","Break kegs in the bar storage to spawn Hurley; recover the recipe.","Fässer im Barlager zerstören, Hurley beschwören und Rezept holen."],["Swiftstrike Cudgel","Limb Cleaver","Ragnar's Favorite Hat"]),
 q("Incendius!",A,48,"Jalinda Sprig","Burning Steppes · 85.4, 70.0",P,["Lord Incendius'u yen.","Defeat Lord Incendius.","Lord Incendius besiegen."],["Sunborne Cape","Nightfall Gloves","Crypt Demon Bracers","Stalwart Clutch"],"Overmaster Pyron"),
 q("Kharan Mighthammer",A,50,"King Magni Bronzebeard","Ironforge · 39.4, 55.8",P,["Kharan'ı hapiste bul; The Bearer of Bad News sonrası The Fate of the Kingdom için geri dön. Moira canlı kalmalı.","Locate Kharan in prison; return after The Bearer of Bad News for The Fate of the Kingdom. Keep Moira alive.","Kharan im Gefängnis finden; nach The Bearer of Bad News für The Fate of the Kingdom zurückkehren. Moira am Leben lassen."],["Magni's Will (chain reward)","Songstone of Ironforge (chain reward)"],"The Smoldering Ruins of Thaurissan"),
 q("The Good Stuff",A,50,"Oralius","Burning Steppes · 84.6, 68.6",P,["Dark Iron Fanny Pack topla.","Gather Dark Iron Fanny Packs.","Dark Iron Fanny Packs sammeln."]),
 q("Disharmony of Fire",H,48,"Thunderheart","Badlands · 3.4, 48.2",P,["Lord Incendius'u yen.","Defeat Lord Incendius.","Lord Incendius besiegen."],["Sunborne Cape","Nightfall Gloves","Crypt Demon Bracers","Stalwart Clutch"],"Disharmony of Flame"),
 q("Commander Gor'shak",H,48,"Galamav the Marksman","Badlands · 5.8, 47.6",P,["Gor'shak'ı hapiste bul, dalgalara karşı koru. Kharan ve Thrall adımlarından sonra Royal Rescue için dön; Moira'yı öldürme.","Find and defend Gor'shak in prison. After Kharan and Thrall steps, return for Royal Rescue; keep Moira alive.","Gor'shak finden und verteidigen. Nach Kharan und Thrall für Royal Rescue zurückkehren; Moira nicht töten."],["Thrall's Resolve (chain reward)","Eye of Orgrimmar (chain reward)"],"Disharmony of Fire"),
 q("Fragment of the Firelands",H,46,"Alaana Stormwalker","Mulgore · 33.4, 22.4",P,["Magmus'tan fragment al.","Loot the fragment from Magmus.","Fragment von Magmus erbeuten."]),
 q("KILL ON SIGHT: Dark Iron Dwarves",H,48,"WANTED Poster","Badlands · 3.9, 47.4",P,["BRD alt bölümündeki hedefleri yen.","Defeat targets in lower BRD.","Ziele im unteren BRD besiegen."]),
 q("KILL ON SIGHT: High Ranking Dark Iron Officials",H,50,"WANTED Poster","Badlands · 3.9, 47.4",P,["Shadowforge Key sonrası üst bölüm hedeflerini yen.","Defeat targets in upper BRD beyond the Shadowforge doors.","Ziele im oberen BRD hinter den Shadowforge-Toren besiegen."],[],"KILL ON SIGHT: Dark Iron Dwarves"),
 q("Operation: Death to Angerforge",H,52,"Warlord Goretooth","Badlands · 5.8, 47.4",P,["General Angerforge'u yen.","Defeat General Angerforge.","General Angerforge besiegen."],["Conqueror's Medallion","Conqueror's Pendant"],"Precarious Predicament"),
 q("Lost Thunderbrew Recipe",H,50,"Shadowmage Vivian Lagrave","Badlands · 3.0, 47.6",P,["Bar deposundaki fıçıları kır; Hurley'den tarifi al.","Break the bar's storage kegs and loot the recipe from Hurley.","Fässer im Barlager zerstören; Rezept von Hurley holen."],["Swiftstrike Cudgel","Limb Cleaver","Ragnar's Favorite Hat"]),
 q("The Last Element",H,48,"Shadowmage Vivian Lagrave","Badlands · 3.0, 47.6",P,["Elemental düşmanlardan Essence of the Elements topla.","Gather Essence of the Elements from elementals.","Essence of the Elements von Elementaren sammeln."],["Lagrave's Seal","Dark Iron Signet"]),
 q("The Rise of the Machines",H,52,"Lotwil Veriatus","Badlands · 25.8, 45.0",P,["Argelmach'ın kafasını ve golem'lerden 10 Intact Elemental Core al.","Recover Argelmach's head and ten Intact Elemental Cores from golems.","Argelmachs Kopf und zehn Intact Elemental Cores von Golems holen."],["Azure Moon Amice","Raincaster Drape","Basaltscale Armor","Lavaplate Gauntlets"],"The Rise of the Machines (preceding steps)")
 ],
 "stratholme":[
 q("Houses of the Holy",B,55,"Leonid Barthalomew the Revered","Light's Hope Chapel · 71.8, 48.4",P,["Sandıklardan Stratholme Holy Water topla; bazıları fare içerir.","Gather holy water from crates; some contain rats.","Weihwasser aus Kisten sammeln; manche enthalten Ratten."],["Crown of the Penitent","Band of the Penitent"]),
 q("The Flesh Does Not Lie",B,55,"Betina Bigglezink","Light's Hope Chapel · 71.6, 50.0",P,["20 Plagued Flesh Sample topla.","Collect 20 Plagued Flesh Samples.","20 Plagued Flesh Samples sammeln."]),
 q("The Active Agent",B,55,"Betina Bigglezink","Light's Hope Chapel · 71.6, 50.0",P,["Ziggurat'lardan birindeki metal kaptan Scourge Data al.","Find Scourge Data in a metal container in a ziggurat.","Scourge Data in einem Metallbehälter in einem Ziggurat finden."],["Seal of the Dawn","Rune of the Dawn"]),
 q("Aurius' Reckoning",B,55,"Aurius","Stratholme · Alonsus Chapel",I,["Medallion of Faith'i teslim et; Baron Rivendare'ı yen.","Turn in the Medallion of Faith and defeat Baron Rivendare.","Medallion of Faith abgeben und Baron Rivendare besiegen."],["Will of the Martyr","Blood of the Martyr"],"The Medallion of Faith"),
 q("Above and Beyond",B,55,"Duke Nicholas Zverenhoff","Light's Hope Chapel · 71.6, 50.0",P,["Baron Rivendare'ın kafasını al.","Recover Baron Rivendare's head.","Baron Rivendares Kopf holen."],[],"The Truth Comes Crashing Down"),
 q("Menethil's Gift",B,57,"Leonid Barthalomew the Revered","Light's Hope Chapel · 71.8, 48.4",P,["Baron'un yakınındaki sembolde Keepsake of Remembrance kullan.","Use Keepsake of Remembrance at the symbol near Baron.","Keepsake of Remembrance am Symbol beim Baron verwenden."],[],"Eva Sarkhoff · Scholomance chain")
 ]
};
const classRewards:Record<string,string[]>={
 Druid:["Forest's Embrace","Grizzled Pelt","Moonshadow Stave"],Hunter:["Devilsaur Eye","Devilsaur Tooth","Hunting Spear"],Mage:["Glacial Spike","Fire Ruby","Arcane Crystal Pendant"],Paladin:["Chivalrous Signet","Lightforged Blade","Sanctified Orb"],Priest:["Blessed Prayer Beads","Circle of Hope","Woestave"],Rogue:["Duskbat Drape","Ebon Mask","Whisperwalk Boots"],Shaman:["Azurite Fists","Enamored Water Spirit","Wildstaff"],Warlock:["Abyss Shard","Robes of Servitude","Soul Harvester"],Warrior:["Diamond Flask","Fury Visor","Razorsteel Shoulders"]
};
export const templeClassChains=Object.entries(classRewards).map(([className,rewards])=>({className,rewards,minLevel:50,source:"https://www.icy-veins.com/wow-forever/sunken-temple-class-quest-guide/"}));
// Independent ID/minimum-level cross-checks. Keep original quest objectives and reward details.
type Meta=Partial<Q>;
const metadata:Record<string,Record<string,Meta>>={
 "ragefire-chasm":{
 "Testing an Enemy's Strength":{id:5723,phase:P},
 "Hidden Enemies":{id:5728,phase:P,prerequisite:"Hidden Enemies · Lieutenant's Insignia"},
 "Searching for the Lost Satchel":{id:5722,phase:P},
 "Returning the Lost Satchel":{id:5724,phase:I,prerequisite:"Searching for the Lost Satchel",rewards:["Featherbead Bracers","Savannah Bracers","Garrison Cuffs"]},
 "Slaying the Beast":{id:5761,phase:P},
 "The Power to Destroy...":{id:5725,phase:P,rewards:["Ghastly Trousers","Dredgemire Leggings","Gargoyle Leggings"]}
 },
 "hall-of-thanes":{
 "An Ancient Grudge":{id:96395,minLevel:10,phase:I},
 "Important Heirlooms":{id:96403,minLevel:10,phase:P,where:"Ironforge · 32.6, 44.6"},
 "The Restless Dead":{id:96394,minLevel:10,phase:P,where:"Ironforge · 34.0, 48.8",goal:["15 Enraged Apparition ve 10 Tormented Soul yen.","Defeat 15 Enraged Apparitions and 10 Tormented Souls.","15 Enraged Apparitions und 10 Tormented Souls besiegen."]},
 "Old Ironforge Incursion":{id:96393,minLevel:9,phase:P,prerequisite:"Underground Map"},
 "The Treaty of Understanding":{minLevel:9,phase:I,faction:A}
 },
 "ruins-of-lordaeron":{
 "Abominable Creatures":{id:95250,faction:A,phase:I,npc:"Captain Truman",rewards:["Grave Shroud","Slain Baron's Signet","Monstrous Cleaver"]},
 "Unending Torment · 1":{id:97288,phase:I},
 "Unending Torment · 2":{id:97289,phase:P},
 "A Frightened Request":{id:92401,phase:P},
 "Bloodied Insignia":{id:95195,phase:I,rewards:["Duty Bound Leggings","Remembrance Armor"]},
 "Crest of Lordaeron · Alliance":{id:95189,phase:I,rewards:["Small Sack of Gems"]},
 "Crest of Lordaeron · Horde":{id:95204,phase:I,rewards:["Small Sack of Gems"]},
 "Light's Justice":{id:92421,phase:P},
 "Remember That I Love You":{id:92415,phase:I,npc:"Blood-Stained Letter",where:"Lordaeron Graveyard",rewards:["Tarnished Locket"]},
 "The New Plague":{id:95216,phase:P,prerequisite:"A Recipe For Death"},
 "The Wrath of Rath'mael":{id:92422,phase:P,prerequisite:"Rear Guard Patrol → quest chain"}
 },
 "stockade":{
 "What Comes Around...":{id:386,phase:P,where:"Redridge Mountains · 21.3, 46.7",rewards:["Lucine Longsword","Hardened Root Staff","Ursine Hammer"]},
 "Crime and Punishment":{id:377,phase:P,rewards:["Ambassador's Boots","Darkshire Mail Leggings","Town Clerk's Mittens"]},
 "Quell the Uprising":{id:387,phase:P},
 "The Color of Blood":{id:388,phase:P,where:"Stormwind · Old Town (74.2, 60.6)"},
 "The Fury Runs Deep":{id:378,phase:P,prerequisite:"The Dark Iron War",rewards:["Belt of Vindication","Headbasher","Magistrate's Pantaloons"]},
 "The Stockade Riots":{id:391,phase:P,prerequisite:"The Unsent Letter → quest chain",rewards:["Seal of Wrynn (chain reward)"]}
 },
 "drowned-city":{
 "Magics of the Drowned City":{phase:P,prerequisite:"The Second Rebellion / Bad Medicine → Troll Witchery"},
 "Take Two With Water":{phase:P,prerequisite:"The Second Rebellion / Bad Medicine → Troll Witchery"},
 "Ancient Gurubashi Secrets":{phase:P},"Ancient Gurubashi Idol":{phase:P},"The Drowned City":{phase:P,prerequisite:"The Vile Reef"},
 "The Only Good Brinescale...":{phase:P,prerequisite:"The Vile Reef → Enemies in the Water"},
 "Shady Saltseers":{phase:P},"The Saltseer Captain":{phase:P}
 },
 "kroldok-stronghold":{
 "Vengeance of the Highborne":{phase:P,npc:"Ranath Nightstride"},
 "Twilight Mementos":{id:94983,phase:P,prerequisite:"Curious Trinkets → Scraps of Knowledge → Saving Sunnyglade"},
 "Lingering Essence":{id:94997,phase:P,prerequisite:"Twilight Mementos"},
 "Curios of Curiosity":{id:94998,phase:P,prerequisite:"Twilight Mementos chain"},
 "Tome of Twilight|Alliance":{phase:P,prerequisite:"Curious Trinkets → Scraps of Knowledge → Saving Sunnyglade"},
 "Eye of Mugg|Alliance":{phase:P,prerequisite:"Curious Trinkets → Scraps of Knowledge → Saving Sunnyglade"},
 "A Token of Vengeance":{phase:P,prerequisite:"The Wayward Warrior chain"},
 "Tome of Twilight|Horde":{phase:P,prerequisite:"The Wayward Warrior chain"},
 "Eye of Mugg|Horde":{phase:P,prerequisite:"The Wayward Warrior chain"},
 "Krol'dok Moulding":{phase:I},"Key Ingredients":{phase:P,prerequisite:"Krol'dok Moulding"}
 },
 "alcaz-prison":{
 "The Dragon's Journal":{phase:P},"A Bit of Wet Work":{phase:P,prerequisite:"Our Man in Theramore"},"The Secret Prison":{id:95262,phase:P,prerequisite:"Our Man in Theramore"},
 "A Little Payback":{phase:P,npc:"Sergeant Ulka",where:"Alcaz Island",prerequisite:"The Missing Kor'kron"},
 "Blood Red Bandanas":{phase:P,npc:"Sergeant Ulka",where:"Alcaz Island",prerequisite:"The Missing Kor'kron",rewards:["Bloodsplattered Bandana"]},
 "No Orc Left Behind":{id:95309,phase:P,npc:"Sergeant Ulka",where:"Alcaz Island",prerequisite:"The Missing Kor'kron"},
 "The Man in the Iron Chains":{phase:I},"More Valuable Than Gold":{phase:I,prerequisite:"The Man in the Iron Chains"},
 "Somber News":{id:95263,phase:P,prerequisite:"A Bit of Wet Work chain"},"Shaw Needs To Know":{id:95264,phase:P,rewards:["Fatebound Buckler","Courier's Clasp","Dustwallow Dirk"]}
 },
 "blackmaw-hold":{
 "Get to the Roots of It|Alliance":{id:92344,phase:P,prerequisite:"Beneath Nordrassil"},
 "Get to the Roots of It|Horde":{id:92343,phase:P,prerequisite:"Beneath Nordrassil"},
 "Blackmaw Magic|Alliance":{id:97173,phase:P},"Blackmaw Magic|Horde":{id:97198,phase:P},
 "Claws that Rend, Tusks that Gore":{id:92069,phase:P},"Blackmaw Pouches":{id:97327,phase:P},
 "A Lost Memento":{id:92070,phase:I},"The Twin Bears":{id:92066,phase:P},"Blackmaw Reclamation":{id:92065,phase:P,prerequisite:"The Legashi Threat → Report to Rageroar; Timbermaw Neutral"}
 },
 "shapers-terrace":{
 "Panic at the Digsite":{phase:P,where:"Ironforge · 72.8, 16.8",rewards:["Diemetradon Scale Spaulders"]},
 "Mapping the Way Forward":{phase:P,where:"Ironforge · 72.8, 16.8",prerequisite:"Panic at the Digsite",rewards:["Beastslayer's Trident"]},
 "Digestible Research":{phase:I,rewards:["Expeditionary Legplates"]},
 "Crystalline Elements":{phase:P,rewards:["Crystalline Pauldrons"]},
 "Essence of Seeping Slimes":{phase:P,rewards:["Reinforced Muck Protectors"]}
 }
};
const specificSources:Record<string,string>={
 "drowned-city":"https://www.wowhead.com/forever/guide/the-drowned-city-dungeon-overview-location-rewards",
 "kroldok-stronghold":"https://www.wowhead.com/forever/guide/kroldok-stronghold-dungeon-overview-location-rewards",
 "alcaz-prison":"https://www.wowhead.com/forever/guide/alcaz-prison-dungeon-overview-location-rewards",
 "blackmaw-hold":"https://www.wowhead.com/forever/guide/blackmaw-hold-dungeon-overview-location-rewards",
 "shapers-terrace":"https://www.wowhead.com/forever/guide/the-shapers-terrace-dungeon-overview-location-rewards"
};
export function auditedQuests(id:string,existing:Q[]):Q[]{
 const key=id.startsWith("sm-")?"scarlet-monastery":id;
 const updates=questImprovements[key]??[];
 const patches=metadata[key];
 if(!updates.length&&!patches)return existing;
 // Match by name and side. Replace stale Unknown/Both when a faction-specific version is established.
 const normalize=(name:string)=>name.toLowerCase().replace(/^the /,"").replace(/lickter/g,"thicket").replace(/^butcher$/,"doctor theolen krastinov, the butcher");
 const names=new Set(updates.map(v=>normalize(v.name)));
 const untouched=existing.filter(v=>!names.has(normalize(v.name)));
 const source=specificSources[key]??(key==="sunken-temple"?"https://www.wowhead.com/forever/guide/the-temple-of-atalhakkar-dungeon-overview-location-rewards":questAudit[key]?.guide??(key==="stratholme"?"https://mobalytics.gg/wow-forever/dungeons/stratholme-undead-dungeon-guide":undefined));
 return [...updates,...untouched].map(v=>{
  const patch=patches?.[v.name+"|"+v.faction]??patches?.[v.name];
  if(!updates.includes(v)&&!patch)return v;
  const merged={...v,...patch};
  return {...merged,source:merged.id?"https://www.wowhead.com/forever/quest="+merged.id:merged.source??source};
 });
}
