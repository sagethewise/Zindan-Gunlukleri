// Editorial starter catalog; recommended levels, not minimum entry requirements.
// New dungeon announcement and community reference, checked 2026-12-05.
// Wings are separate entries where the reference lists them separately.
export type DungeonEntry={id:string;name:string;min:number;max:number;zone:string;faction:string;kind:"new"|"classic";group:number;story?:readonly string[];access?:readonly string[];bosses?:readonly string[];questRewards?:readonly string[]};
export const dungeonSources={official:"https://worldofwarcraft.blizzard.com/en-us/news/24301455/",mirror:"https://www.wowhead.com/forever/blue-tracker/news/us/explore-the-new-dungeons-of-world-of-warcraft-forever-world-of-warcraft-blizzard-24301455",overview:"https://www.wowhead.com/forever/guide/dungeons-overview-locations-details",quests:"https://www.wowhead.com/forever/guide/dungeons/every-dungeon-quest-location",client:"https://senseos.gg/guides/wow-forever/dungeons-and-raids/"} as const;
export const dungeons:DungeonEntry[]=[
  {
    "id": "hall-of-thanes",
    "name": "Hall of Thanes",
    "min": 13,
    "max": 20,
    "zone": "Ironforge",
    "faction": "Alliance",
    "kind": "new",
    "group": 5,
    "story": [
      "Ironforge'un altındaki eski kraliyet mezarları.",
      "Royal burial halls beneath Ironforge.",
      "Königliche Grabkammern unter Ironforge."
    ],
    "access": [
      "Blizzard önerisi 13–18, istemci 13–20. Taht odasının solundan Old Ironforge'a in. Koordinat yuvarlanmıştır. İkinci boss istemcide Infurnus, oyuncu rehberlerinde Magmatus. Son odada Fear nedeniyle çevredeki Dark Iron paketlerini önceden temizle.",
      "Blizzard recommends 13–18; client 13–20. Descend into Old Ironforge from the left of the throne room. Coordinates are rounded. Second boss: Infurnus in client, Magmatus in player guides. Clear Dark Iron packs before the final fear encounter.",
      "Blizzard empfiehlt 13–18, Client 13–20. Links vom Thronsaal nach Old Ironforge hinabgehen. Koordinaten gerundet. Zweiter Boss: Infurnus im Client, Magmatus in Spielerguides. Dark-Iron-Gruppen vor dem Endkampf räumen."
    ],
    "bosses": [
      "Faldrim Anvilmar",
      "Infurnus (Magmatus)",
      "Plunder",
      "Durgen Dirgehammer"
    ],
    "questRewards": [
      "Ironforge Greathammer",
      "Deepblaze",
      "Dwarven Tome",
      "Catacomb Cloak"
    ]
  },
  {
    "id": "ragefire-chasm",
    "name": "Ragefire Chasm",
    "min": 13,
    "max": 18,
    "zone": "Orgrimmar",
    "faction": "Horde",
    "kind": "classic",
    "group": 5,
    "access": [
      "Cleft of Shadow'daki girişe git. Horde için şehir içi erişim kolay; Alliance için düşman başkenti riski var. Trogg ve Searing Blade caster paketlerini ayrı çek, mana molası ver.",
      "Enter in the Cleft of Shadow. Horde have easy city access; Alliance must cross hostile territory. Separate trogg and cultist caster packs and stop for mana.",
      "Eingang in der Cleft of Shadow. Horde hat einfachen Zugang, Allianz muss feindliches Gebiet durchqueren. Trogg- und Kultisten-Zauberer getrennt ziehen; Manapausen einlegen."
    ],
    "bosses": [
      "Oggleflint",
      "Taragaman the Hungerer",
      "Jergosh the Invoker",
      "Bazzalan"
    ]
  },
  {
    "id": "ruins-of-lordaeron",
    "name": "Ruins of Lordaeron",
    "min": 15,
    "max": 22,
    "zone": "Tirisfal Glades",
    "faction": "Horde",
    "kind": "new",
    "group": 5,
    "story": [
      "Lordaeron kalıntılarında Scourge ve necromancer tehdidi.",
      "Scourge and necromancer threats in the ruins of Lordaeron.",
      "Geißel und Nekromanten in den Ruinen Lordaerons."
    ],
    "access": [
      "Blizzard 15–20; istemci 15–22. Undercity üzerindeki avluya gir, sol taraftaki portalı bul. Alliance düşman bölgesinde dikkatli ilerlesin. 2 Kasım notlarına göre dungeon görevleri minimum 15; 6 Kasım Unending Torment düzeltmesi de bunu destekliyor. Captain nadir karşılaşmadır, Viktor isteğe bağlı dalga etkinliğidir.",
      "Blizzard 15–20; client 15–22. Find the portal on the left of the ruined courtyard above Undercity. Alliance should plan for hostile territory. Nov 2 notes set dungeon quests to minimum 15; Nov 6 fixes Unending Torment. Captain is a rare encounter; Viktor is an optional wave event.",
      "Blizzard 15–20; Client 15–22. Portal links im Hof oberhalb Undercity. Allianz sollte feindliches Gebiet einplanen. Laut 2. Nov. Quests ab Stufe 15, Unending Torment am 6. Nov. korrigiert. Captain selten, Viktor optionales Wellenereignis."
    ],
    "bosses": [
      "Witherfang",
      "The Baron (The Butcher)",
      "Lordaeron Captain",
      "Viktor the Vile",
      "The Abandoned",
      "Bjork",
      "Rath'mael"
    ],
    "questRewards": [
      "The Stitcher",
      "Gnarled Necromancer’s Staff",
      "Tarnished Locket",
      "Slain Baron’s Signet"
    ]
  },
  {
    "id": "wailing-caverns",
    "name": "Wailing Caverns",
    "min": 17,
    "max": 24,
    "zone": "The Barrens",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Dört Lord of the Fang öldükten sonra girişte Disciple of Naralex ile konuşarak final escort'unu başlat. Sleep ve Healing Touch öncelikli interrupt.",
      "Kill the four Fang leaders before starting the Disciple of Naralex escort at the entrance. Interrupt Sleep then Healing Touch.",
      "Vier Fang-Anführer töten, dann Eskorte am Eingang starten. Sleep vor Healing Touch unterbrechen."
    ],
    "bosses": [
      "Lady Anacondra",
      "Lord Cobrahn",
      "Kresh",
      "Lord Pythas",
      "Lord Serpentis",
      "Skum",
      "Verdan the Everliving",
      "Mutanus the Devourer",
      "Deviate Faerie Dragon (Rare)"
    ]
  },
  {
    "id": "deadmines",
    "name": "The Deadmines",
    "min": 18,
    "max": 23,
    "zone": "Westfall",
    "faction": "Alliance",
    "kind": "classic",
    "group": 5,
    "access": [
      "Moonbrook · /way 42.4 70.4",
      "Moonbrook · /way 42.4 70.4",
      "Moonbrook · /way 42.4 70.4"
    ]
  },
  {
    "id": "shadowfang-keep",
    "name": "Shadowfang Keep",
    "min": 20,
    "max": 30,
    "zone": "Silverpine Forest",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "bosses": [
      "Rethilgore",
      "Razorclaw the Butcher",
      "Baron Silverlaine",
      "Commander Springvale",
      "Odo the Blindwatcher",
      "Fenrus the Devourer",
      "Wolf Master Nandos",
      "Archmage Arugal"
    ]
  },
  {
    "id": "blackfathom-deeps",
    "name": "Blackfathom Deeps",
    "min": 24,
    "max": 32,
    "zone": "Ashenvale",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "bosses": [
      "Ghamoo-ra",
      "Lady Sarevess",
      "Geilhast",
      "Lorgus Jett",
      "Old Serra'kis",
      "Twilight Lord Kelris",
      "Aku'mai"
    ]
  },
  {
    "id": "stockade",
    "name": "The Stockade",
    "min": 24,
    "max": 32,
    "zone": "Stormwind City",
    "faction": "Alliance",
    "kind": "classic",
    "group": 5,
    "access": [
      "Mage Quarter yakınındaki kanal girişine git; alternatif harita koordinatı Elwynn Forest 19.8, 35.5. Alliance görevlerini önceden topla. Hücreleri tek tek çek, kaçan Defias ve Fear nedeniyle zincir pull yapma. Kaynağın eski beta level cap uyarısı güncel erişim bilgisi olarak kullanılmadı.",
      "Enter near the Mage Quarter canal; alternate map coordinates Elwynn Forest 19.8, 35.5. Collect Alliance quests first. Pull cells individually and prevent runner/fear chain pulls. Old beta-cap warning is not treated as current access status.",
      "Eingang am Kanal nahe Mage Quarter; alternative Kartenkoordinaten Elwynn Forest 19.8, 35.5. Allianz-Quests vorher sammeln. Zellen einzeln ziehen und Kettenpulls durch Flucht/Fear vermeiden. Alte Beta-Levelgrenze nicht als aktuell übernommen."
    ],
    "bosses": [
      "Targorr the Dread",
      "Kam Deepfury",
      "Hamhock",
      "Dextren Ward",
      "Bazil Thredd"
    ]
  },
  {
    "id": "excavation-wetlands",
    "name": "Excavation Site: Wetlands",
    "min": 26,
    "max": 33,
    "zone": "Wetlands / Whelgar’s Excavation",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Titan yapıları ve doğal tehlikelerle dolu kazı alanı.",
      "An excavation with titan constructs and natural hazards.",
      "Eine Ausgrabung mit Titanenkonstrukten und natürlichen Gefahren."
    ],
    "access": [
      "Blizzard: 24–29; grup bulucu: 26–33. Dun Algaz çıkışından batıya dön, meeting stone yakınındaki yokuşu takip et. Koordinat kaynakta tahmini olarak işaretlenmiş.",
      "Blizzard: 24–29; group finder: 26–33. From Dun Algaz turn west and follow the uphill path near the meeting stone. The source marks the entrance coordinates as speculative.",
      "Blizzard: 24–29; Gruppensuche: 26–33. Ab Dun Algaz nach Westen und nahe dem Versammlungsstein bergauf gehen. Die Quelle kennzeichnet die Koordinaten als vorläufig."
    ],
    "bosses": [
      "Saltspine",
      "Shadetooth",
      "Highland Horror",
      "Relic Guardian"
    ]
  },
  {
    "id": "city-of-dalaran",
    "name": "City of Dalaran",
    "min": 28,
    "max": 35,
    "zone": "Alterac Mountains / Silverpine Forest",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Kontrolden çıkan büyüler ve birden fazla rota.",
      "Unstable arcane magic and multiple paths.",
      "Instabile arkane Magie und mehrere Wege."
    ],
    "access": [
      "Attunement gerekli. Alliance: Southshore, Emissary Jacques — An Alarming Request. Horde: Tarren Mill, Magus Wordeen Voidglare — Key to the City / Prison Break-In. Giriş kanalizasyondan.",
      "Attunement required. Alliance: Emissary Jacques in Southshore, An Alarming Request. Horde: Magus Wordeen Voidglare in Tarren Mill, Key to the City / Prison Break-In. Sewer entrance.",
      "Zugangskette erforderlich. Allianz: Emissary Jacques in Southshore, An Alarming Request. Horde: Magus Wordeen Voidglare in Tarren Mill, Key to the City / Prison Break-In. Eingang durch die Kanalisation."
    ]
  },
  {
    "id": "sm-graveyard",
    "name": "Scarlet Monastery: Graveyard",
    "min": 28,
    "max": 38,
    "zone": "Tirisfal Glades",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "gnomeregan",
    "name": "Gnomeregan",
    "min": 29,
    "max": 38,
    "zone": "Dun Morogh",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "razorfen-kraul",
    "name": "Razorfen Kraul",
    "min": 29,
    "max": 38,
    "zone": "The Barrens",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "bosses": [
      "Roogug",
      "Aggem Thorncurse",
      "Death Speaker Jargba",
      "Overlord Ramtusk",
      "Agathelos the Raging",
      "Charlga Razorflank"
    ]
  },
  {
    "id": "sm-library",
    "name": "Scarlet Monastery: Library",
    "min": 29,
    "max": 39,
    "zone": "Tirisfal Glades",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "sm-armory",
    "name": "Scarlet Monastery: Armory",
    "min": 32,
    "max": 42,
    "zone": "Tirisfal Glades",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "sm-cathedral",
    "name": "Scarlet Monastery: Cathedral",
    "min": 35,
    "max": 45,
    "zone": "Tirisfal Glades",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "drowned-city",
    "name": "The Drowned City",
    "min": 35,
    "max": 40,
    "zone": "Stranglethorn Vale",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Denizden yükselen troll kalıntıları ve naga.",
      "Raised troll ruins inhabited by naga.",
      "Aufgetauchte Trollruinen mit Naga."
    ],
    "access": [
      "Vile Reef açıklarındaki girişten ulaşılır. Su altı yan odasını ve nadir Gill'i kontrol et; final iki tam can barı içerir.",
      "Enter off Vile Reef. Check the submerged side chamber and rare Gill; the finale has two full health bars.",
      "Eingang vor Vile Reef. Unterwasserkammer und seltenen Gill prüfen; Finale mit zwei vollen Lebensleisten."
    ],
    "bosses": [
      "Zul'Alai",
      "Var'Taka",
      "Primeval Elemental",
      "Gill (Rare)",
      "Captain Dreadrise",
      "Deathless Marrow",
      "Min'loth the Serpent"
    ]
  },
  {
    "id": "kroldok-stronghold",
    "name": "Krol’dok Stronghold",
    "min": 40,
    "max": 45,
    "zone": "Riverglades",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Ogre kalesi, atölyeler ve korunan geçitler.",
      "Ogre fortress with workshops and defended passages.",
      "Ogerfestung mit Werkstätten und bewachten Durchgängen."
    ],
    "access": [
      "Altı bosslu uzun bir rota. Ashka sonrasında Tunk'u bul; sonraki girişleri kolaylaştıran Compound Key zincirini kaçırma.",
      "Six bosses and a long route. Find Tunk after Ashka for the shortcut key chain.",
      "Sechs Bosse auf langer Route. Tunk nach Ashka für die Schlüsselquest finden."
    ],
    "bosses": [
      "Slavecrusher Grox",
      "Twilight Commander Zarmok",
      "War Handler Ashka",
      "Nar'gurk",
      "Bossman Toof",
      "Overlord Mugg"
    ]
  },
  {
    "id": "razorfen-downs",
    "name": "Razorfen Downs",
    "min": 40,
    "max": 50,
    "zone": "The Barrens",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "uldaman",
    "name": "Uldaman",
    "min": 42,
    "max": 52,
    "zone": "Badlands",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "zulfarrak",
    "name": "Zul’Farrak",
    "min": 44,
    "max": 54,
    "zone": "Tanaris",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "maraudon-foulspore",
    "name": "Maraudon: Foulspore Cavern",
    "min": 45,
    "max": 53,
    "zone": "Desolace",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "maraudon-wicked",
    "name": "Maraudon: Wicked Grotto",
    "min": 45,
    "max": 53,
    "zone": "Desolace",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "alcaz-prison",
    "name": "Alcaz Prison",
    "min": 48,
    "max": 53,
    "zone": "Dustwallow Marsh",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Defias ile naga arasındaki çatışmanın yaşandığı hapishane.",
      "A prison contested by Defias and naga.",
      "Ein Gefängnis im Konflikt zwischen Defias und Naga."
    ],
    "access": [
      "Alcaz Island girişinden ilerle. ÖNEMLİ: Mason Connery zinciri hedefleniyorsa The Questioner'ı final sonrasına bırak.",
      "Enter on Alcaz Island. IMPORTANT: leave The Questioner alive until after the finale if doing Mason Connery's chain.",
      "Eingang auf Alcaz Island. WICHTIG: The Questioner für Mason Connerys Quest bis nach dem Finale am Leben lassen."
    ],
    "bosses": [
      "Tidemistress Ca'zass",
      "Overseer Wrex",
      "The Questioner",
      "Katerina the Cleaner",
      "Blazeroar"
    ]
  },
  {
    "id": "maraudon-earth",
    "name": "Maraudon: Earth Song Falls",
    "min": 48,
    "max": 57,
    "zone": "Desolace",
    "faction": "",
    "kind": "classic",
    "group": 5
  },
  {
    "id": "sunken-temple",
    "name": "Temple of Atal’Hakkar",
    "min": 50,
    "max": 60,
    "zone": "Swamp of Sorrows",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Swamp of Sorrows · /way 69.6 53.2",
      "Swamp of Sorrows · /way 69.6 53.2",
      "Swamp of Sorrows · /way 69.6 53.2"
    ]
  },
  {
    "id": "blackrock-depths",
    "name": "Blackrock Depths",
    "min": 52,
    "max": 60,
    "zone": "Blackrock Mountain",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Searing Gorge · /way 35.2 84.2. Shadowforge Key bazı kestirmeler içindir.",
      "Searing Gorge · /way 35.2 84.2. Shadowforge Key opens shortcuts.",
      "Searing Gorge · /way 35.2 84.2. Shadowforge Key öffnet Abkürzungen."
    ]
  },
  {
    "id": "blackmaw-hold",
    "name": "Blackmaw Hold",
    "min": 55,
    "max": 60,
    "zone": "Azshara",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Furbolg şehri, mağara geçitleri ve birden fazla rota.",
      "A furbolg city with winding tunnels and multiple routes.",
      "Eine Furbolg-Stadt mit Tunneln und mehreren Wegen."
    ],
    "access": [
      "Timbermaw Neutral gerektiren görevleri önceden aç. Yollar ayrılıyor; ritualist ve NPC savunma karşılaşmalarında acele etme.",
      "Unlock quests requiring Timbermaw Neutral first. Branching paths include ritualists and an NPC defense encounter.",
      "Quests mit Timbermaw Neutral zuerst freischalten. Verzweigte Wege mit Ritualisten und NPC-Verteidigung."
    ],
    "questRewards": [
      "Ouroboros Ring",
      "Malefactor’s End"
    ],
    "bosses": [
      "Impaan the Imprisoner",
      "Bonesnout the Unbroken",
      "Withermaw",
      "Unbound Spirit",
      "Elder Shaman Bloodmane",
      "Blackmaw Behemoth",
      "Varrox Bleakhoof"
    ]
  },
  {
    "id": "lower-blackrock",
    "name": "Lower Blackrock Spire",
    "min": 55,
    "max": 60,
    "zone": "Blackrock Mountain",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Searing Gorge · /way 35.2 84.2",
      "Searing Gorge · /way 35.2 84.2",
      "Searing Gorge · /way 35.2 84.2"
    ]
  },
  {
    "id": "dire-maul",
    "name": "Dire Maul",
    "min": 58,
    "max": 60,
    "zone": "Feralas",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Feralas · /way 58.9 41.5. North/West için Crescent Key.",
      "Feralas · /way 58.9 41.5. Crescent Key for North/West.",
      "Feralas · /way 58.9 41.5. Crescent Key für Nord/West."
    ]
  },
  {
    "id": "scholomance",
    "name": "Scholomance",
    "min": 58,
    "max": 60,
    "zone": "Western Plaguelands",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Caer Darrow · /way 69.8 76.0",
      "Caer Darrow · /way 69.8 76.0",
      "Caer Darrow · /way 69.8 76.0"
    ]
  },
  {
    "id": "shapers-terrace",
    "name": "Shaper’s Terrace",
    "min": 58,
    "max": 60,
    "zone": "Un'Goro Crater",
    "faction": "",
    "kind": "new",
    "group": 5,
    "story": [
      "Kristallerle etkileşim kurulabilen eski titan tesisi.",
      "A titan facility with crystal-powered interactions.",
      "Eine Titanenanlage mit Kristallinteraktionen."
    ],
    "access": [
      "Dört elemental raptor için renk başına 15 Power Crystal (toplam 60) hazırla; ardından Nanaya konsolu açılır.",
      "Prepare 15 Power Crystals per color (60 total) for the four raptors, then unlock Nanaya.",
      "15 Power Crystals je Farbe (60 insgesamt) für vier Raptoren sammeln; dann Nanaya freischalten."
    ],
    "bosses": [
      "Titanosaur",
      "Venomridge",
      "Thunderhoof",
      "Direhorn Matriarch",
      "Izha'Rel and Tor'Rel",
      "Cinder",
      "Bolt",
      "Snowtalon",
      "Vitrix",
      "Nanaya"
    ]
  },
  {
    "id": "stratholme",
    "name": "Stratholme",
    "min": 58,
    "max": 60,
    "zone": "Eastern Plaguelands",
    "faction": "",
    "kind": "classic",
    "group": 5,
    "access": [
      "Living /way 30.9 15.2 · Undead /way 48.3 21.8. Undead kapısı için Key to the City.",
      "Living /way 30.9 15.2 · Undead /way 48.3 21.8. Key to the City for the Undead gate.",
      "Living /way 30.9 15.2 · Undead /way 48.3 21.8. Key to the City für das Untotentor."
    ]
  },
  {
    "id": "upper-blackrock",
    "name": "Upper Blackrock Spire",
    "min": 58,
    "max": 60,
    "zone": "Blackrock Mountain",
    "faction": "",
    "kind": "classic",
    "group": 10,
    "access": [
      "Searing Gorge · /way 35.2 84.2. Grupta en az bir Seal of Ascension gerekli.",
      "Searing Gorge · /way 35.2 84.2. At least one group member needs Seal of Ascension.",
      "Searing Gorge · /way 35.2 84.2. Mindestens ein Gruppenmitglied benötigt Seal of Ascension."
    ]
  }
];
