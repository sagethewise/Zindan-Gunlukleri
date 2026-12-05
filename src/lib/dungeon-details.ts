// Selected factual records from indexed ForeverDB pages and its dungeon overview, checked 2026-12-05.
// Counts and samples belong to the retrieved snapshots, not live synchronization.
// Strategy notes are explicitly Classic reference or editorial preparation advice.
export type LocalText=readonly [string,string,string];
export type DungeonDetail={id:string;name:string;source:string;alternate?:string;min:number;max:number;entry:number|null;zone:string;coords:string;flight:string;clear:string|null;totalQuests:number;classic:boolean;note:LocalText;bosses:{name:string;wing:string;tip:LocalText|null;abilities?:string}[];loot:{name:string;boss:string;sample:string;type:string;slot?:string;itemType?:string;requiredLevel?:number}[];quests:{name:string;level:number;faction:string;npc:string;where:string;goal:LocalText;minLevel?:number;turnIn?:string}[];extra:string[];strategySources?:[string,string][]};
export const dungeonDetails:DungeonDetail[]=[
  {
    "id": "razorfen-kraul",
    "name": "Razorfen Kraul",
    "source": "https://foreverdb.net/dungeon/47-razorfen-kraul",
    "min": 29,
    "max": 38,
    "entry": 25,
    "zone": "The Barrens",
    "coords": "42.3, 89.9",
    "flight": "Camp Taurajo (Horde)",
    "clear": "50 min · n=7",
    "totalQuests": 6,
    "classic": true,
    "note": [
      "Quilboar tünellerinde küçük pull'lar ve ek düşman kontrolü önemli. Roogug yakınındaki kazana düşme sorununa dikkat et; güncel hotfix durumunu kontrol et.",
      "Manage small pulls and adds in the quilboar tunnels. Check the status of the reported cauldron issue near Roogug.",
      "Kleine Pulls und Adds in den Quilboar-Tunneln kontrollieren. Den gemeldeten Kessel-Bug bei Roogug prüfen."
    ],
    "bosses": [
      {
        "name": "Roogug",
        "wing": "",
        "tip": [
          "Tank bossu ve çevredeki düşmanları ayrı tutsun. Healer yıldırım hasarına hazırlıklı olsun; kazan çevresinde pozisyon alma.",
          "Separate the boss from nearby mobs; heal through lightning damage. Avoid positioning by the cauldron.",
          "Boss von nahen Gegnern trennen; Blitzschaden heilen. Nicht am Kessel positionieren."
        ],
        "abilities": "Lightning"
      },
      {
        "name": "Aggem Thorncurse",
        "wing": "",
        "tip": [
          "Çağırılan yaban domuzunu öncelikle öldür, sonra boss'a dön. Tank ikisini de kontrol altında tutsun.",
          "Kill the summoned boar first, then return to Aggem. Tank both enemies until the add dies.",
          "Beschworenen Eber zuerst töten, dann Aggem angreifen. Tank hält beide Gegner."
        ],
        "abilities": "Summon Boar Spirit"
      },
      {
        "name": "Death Speaker Jargba",
        "wing": "",
        "tip": [
          "İki caster add'i kontrol et veya önce öldür. Dominate Mind büyüsünü kesmeye öncelik ver; kontrol edilen takım arkadaşına zarar verme.",
          "Control or kill the two casters first. Prioritize interrupting Dominate Mind and avoid damaging controlled allies.",
          "Beide Zauberer kontrollieren oder zuerst töten. Dominate Mind unterbrechen; kontrollierte Verbündete nicht angreifen."
        ],
        "abilities": "Dominate Mind"
      },
      {
        "name": "Overlord Ramtusk",
        "wing": "",
        "tip": [
          "Spearhide muhafızlarını kontrol altında tut. Tank ani melee hasarına savunma yeteneği saklasın; ranged oyuncular yakın dövüş alanına girmesin.",
          "Control the Spearhide guards. Save tank defensives for heavy melee damage; ranged players stay clear of melee range.",
          "Spearhide-Wachen kontrollieren. Tank-CDs für starke Nahkampftreffer sparen; Fernkämpfer Abstand halten."
        ],
        "abilities": "Thunderclap"
      },
      {
        "name": "Agathelos the Raging",
        "wing": "",
        "tip": [
          "Charge sonrasındaki güçlü melee vuruşu için tankı yüksek canda tut. DPS threat'i aşmasın, healer önceden hazırlansın.",
          "Keep the tank healthy for the empowered hit after Charge. DPS watch threat; healer prepare ahead.",
          "Tank vor dem verstärkten Treffer nach Charge hochheilen. DPS auf Bedrohung achten."
        ],
        "abilities": "Rushing Charge"
      },
      {
        "name": "Charlga Razorflank",
        "wing": "",
        "tip": [
          "Zincir yıldırımın sıçramasını azaltmak için dağıl. Purity sırasında hasar cooldown'larını beklet, Renew varsa uygun dispel kullan.",
          "Spread to limit lightning jumps. Hold damage cooldowns during Purity and dispel Renew if possible.",
          "Gegen Blitzsprünge verteilen. Schadens-CDs bei Purity zurückhalten; Renew wenn möglich bannen."
        ],
        "abilities": "Chain Bolt · Purity · Renew"
      }
    ],
    "loot": [
      {
        "name": "Batwing Mantle",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Stygian Bone Amulet",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Roogug's Severed Head",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Quilrager Throwing Axe",
        "boss": "Agathelos the Raging",
        "sample": "7/15",
        "type": "seen"
      },
      {
        "name": "Razorflank's Heart",
        "boss": "Charlga Razorflank",
        "sample": "6/15",
        "type": "seen"
      },
      {
        "name": "Small Scroll",
        "boss": "Charlga Razorflank",
        "sample": "6/15",
        "type": "seen"
      },
      {
        "name": "Kraul Guano",
        "boss": "Roogug",
        "sample": "3/13",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Blueleaf Tubers",
        "level": 26,
        "faction": "Both",
        "npc": "Mebok Mizzyrix",
        "where": "Ratchet · 62.4, 37.6",
        "goal": [
          "Gopher ile 6 Blueleaf Tubers topla; crate ve command stick ile teslim et.",
          "Use the gopher to gather six Blueleaf Tubers; return with crate and command stick.",
          "Mit dem Gopher sechs Blueleaf Tubers sammeln; Kiste und Command Stick abgeben."
        ]
      }
    ],
    "extra": [
      "Small Scroll → quest 6522 · client clue (unconfirmed)"
    ],
    "strategySources": [
      [
        "Icy Veins · Forever boss guide",
        "https://www.icy-veins.com/wow-forever/razorfen-kraul-guide"
      ],
      [
        "Wowhead · Classic strategies",
        "https://www.wowhead.com/classic/guide/razorfen-kraul-dungeon-strategy-wow-classic"
      ]
    ]
  },
  {
    "id": "scarlet-monastery",
    "name": "Scarlet Monastery",
    "source": "https://foreverdb.net/dungeon/189-scarlet-monastery",
    "min": 30,
    "max": 38,
    "entry": 20,
    "zone": "Tirisfal Glades",
    "coords": "85.1, 31.4",
    "flight": "Undercity (Horde)",
    "clear": "69 min · n=3",
    "totalQuests": 8,
    "classic": true,
    "note": [
      "Dört kanat ortak giriş kullanır. Classic referansında Armory ve Cathedral için Scarlet Key gerekir; Forever'da kapı gerekliliğini kontrol et. Kanat seviyeleri Classic referansıdır.",
      "Four wings share the entrance. Classic Armory and Cathedral require the Scarlet Key; check Forever's current door requirements. Wing level ranges are Classic references.",
      "Vier Flügel mit gemeinsamem Eingang. In Classic benötigen Armory und Cathedral den Scarlet Key; Zugang in Forever prüfen. Flügelstufen sind Classic-Referenzen."
    ],
    "bosses": [
      {
        "name": "Interrogator Vishas",
        "wing": "Graveyard",
        "tip": [
          "Önce çevredeki Scarlet düşmanlarını temizle. Shadow Word: Pain etkisini mümkünse kaldır; kaçan düşmanların yeni grup çekmesine izin verme.",
          "Clear surrounding Scarlet mobs first. Remove Shadow Word: Pain when possible; stop fleeing mobs from bringing extra packs.",
          "Umstehende Scarlet-Gegner zuerst beseitigen. Shadow Word: Pain bannen und fliehende Gegner stoppen."
        ],
        "abilities": "Shadow Word: Pain"
      },
      {
        "name": "Bloodmage Thalnos",
        "wing": "Graveyard",
        "tip": [
          "Ateş alanından çık, kesilebilir cast'leri durdur. Magic dispel ile Flame Shock'u temizle; ranged ve healer mesafe korusun.",
          "Leave fire effects and interrupt casts when possible. Dispel Flame Shock; ranged and healer keep distance.",
          "Feuerflächen verlassen und Zauber unterbrechen. Flame Shock bannen; Fernkämpfer und Heiler halten Abstand."
        ],
        "abilities": "Flame Spike · Flame Shock · Fire Nova"
      },
      {
        "name": "Houndmaster Loksey",
        "wing": "Library",
        "tip": [
          "Tank Loksey ve üç köpeğini toplasın. Köpekleri önce öldür veya kontrol et; hasar tek hedefte yoğunlaşsın.",
          "Tank Loksey and his three hounds. Kill or control the hounds first and focus damage.",
          "Loksey und seine drei Hunde tanken. Hunde zuerst töten oder kontrollieren; Schaden bündeln."
        ],
        "abilities": "Scarlet Tracking Hounds"
      },
      {
        "name": "Arcanist Doan",
        "wing": "Library",
        "tip": [
          "Kalkan açılıp Detonation hazırlığı başladığında hızla uzaklaş veya sütun arkasına geç. Patlamadan sonra yeniden yaklaş; healer mesafe korusun.",
          "When the shield and Detonation cast appear, move away or break line of sight. Return after the blast; healer stays at range.",
          "Bei Schild und Detonation Abstand gewinnen oder Sichtlinie brechen. Nach der Explosion zurückkehren; Heiler auf Abstand."
        ],
        "abilities": "Silence · Arcane Explosion · Detonation"
      },
      {
        "name": "Herod",
        "wing": "Armory",
        "tip": [
          "Whirlwind sırasında melee uzaklaşsın, tank canını kontrol etsin. Enrage için savunma hazırla; ölümünden sonra gelen Scarlet Trainee dalgasını gruplayıp AoE ile temizle.",
          "Melee retreat during Whirlwind. Prepare defensives for Enrage; group up and AoE the trainee wave after his death.",
          "Bei Whirlwind zurückweichen. CDs für Enrage bereithalten; nach dem Tod die Trainee-Welle sammeln und mit AoE beseitigen."
        ],
        "abilities": "Whirlwind · Enrage"
      },
      {
        "name": "High Inquisitor Fairbanks",
        "wing": "Cathedral",
        "tip": [
          "İsteğe bağlı yan oda karşılaşması. Çevreyi temizle, Fear ile ek grup çekilmesini önle ve iyileştirme büyülerini mümkünse kes.",
          "Optional side-room encounter. Clear the area, prevent fear pulls, interrupt healing if possible.",
          "Optionaler Kampf im Nebenraum. Umgebung säubern, Fear-Pulls vermeiden und Heilzauber unterbrechen."
        ],
        "abilities": "Curse · Fear · healing"
      },
      {
        "name": "High Inquisitor Whitemane",
        "wing": "Cathedral",
        "tip": [
          "Önce Mograine'i yen; Whitemane geldiğinde ona odaklan. Deep Sleep ve Mograine'in dirilmesinden sonra tank ikisini kontrol etsin. Whitemane'in iyileştirmelerini kesip önce onu indir.",
          "Defeat Mograine first, then focus Whitemane. After Deep Sleep and Mograine's resurrection, tank both. Interrupt her heals and finish her first.",
          "Zuerst Mograine besiegen, dann Whitemane fokussieren. Nach Deep Sleep und Wiederbelebung beide tanken. Heilzauber unterbrechen und Whitemane zuerst töten."
        ],
        "abilities": "Deep Sleep · Scarlet Resurrection · Heal"
      }
    ],
    "loot": [
      {
        "name": "Torturing Poker",
        "boss": "Interrogator Vishas",
        "sample": "18/37",
        "type": "seen"
      },
      {
        "name": "Sliverblade",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Ironspine's Ribcage",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Morbid Dawn",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Embalmed Shroud",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Necrotic Wand",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Scarlet Belt",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Scarlet Gauntlets",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Scarlet Wristguards",
        "boss": "",
        "sample": "",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Hearts of Zeal",
        "level": 33,
        "faction": "Horde",
        "npc": "Master Apothecary Faranell",
        "where": "Undercity · 48.7, 69.5",
        "goal": [
          "20 Hearts of Zeal topla.",
          "Collect 20 Hearts of Zeal.",
          "20 Hearts of Zeal sammeln."
        ]
      },
      {
        "name": "Vorrel's Revenge",
        "level": 33,
        "faction": "Horde",
        "npc": "Vorrel Sengutz",
        "where": "Monastery",
        "goal": [
          "Yüzüğü Monika Sengutz'a götür.",
          "Return the ring to Monika Sengutz.",
          "Ring bei Monika Sengutz abgeben."
        ]
      },
      {
        "name": "Test of Lore",
        "level": 36,
        "faction": "Horde",
        "npc": "Parqual Fintallas",
        "where": "Undercity · 57.8, 65.2",
        "goal": [
          "The Beginnings of the Undead Threat kitabını bul.",
          "Retrieve The Beginnings of the Undead Threat.",
          "The Beginnings of the Undead Threat beschaffen."
        ]
      },
      {
        "name": "Compendium of the Fallen",
        "level": 38,
        "faction": "Horde",
        "npc": "Sage Truthseeker",
        "where": "Thunder Bluff · 34.6, 47.3",
        "goal": [
          "Compendium of the Fallen kitabını getir.",
          "Recover Compendium of the Fallen.",
          "Compendium of the Fallen beschaffen."
        ]
      },
      {
        "name": "Mythology of the Titans",
        "level": 38,
        "faction": "Alliance",
        "npc": "Librarian Mae Paledust",
        "where": "Ironforge · 74.8, 12.4",
        "goal": [
          "Mythology of the Titans kitabını getir.",
          "Retrieve Mythology of the Titans.",
          "Mythology of the Titans beschaffen."
        ]
      },
      {
        "name": "Past Due",
        "level": 38,
        "faction": "Alliance",
        "npc": "Magus Olvek",
        "where": "Alterac Mountains · 9.7, 62.6",
        "goal": [
          "The Lost Magic of the Runemasters kitabını bul.",
          "Retrieve The Lost Magic of the Runemasters.",
          "The Lost Magic of the Runemasters beschaffen."
        ]
      },
      {
        "name": "In the Name of the Light",
        "level": 40,
        "faction": "Alliance",
        "npc": "Raleigh the Devout",
        "where": "Hillsbrad Foothills · 51.4, 58.4",
        "goal": [
          "Whitemane, Mograine, Herod, Scarlet Champion ve Loksey hedeflerini tamamla.",
          "Complete the Whitemane, Mograine, Herod, Scarlet Champion and Loksey objectives.",
          "Ziele Whitemane, Mograine, Herod, Scarlet Champion und Loksey erfüllen."
        ]
      },
      {
        "name": "Into The Scarlet Monastery",
        "level": 42,
        "faction": "Horde",
        "npc": "Varimathras",
        "where": "Undercity · 56.3, 92.6",
        "goal": [
          "Whitemane, Mograine, Herod, Scarlet Champion ve Loksey hedeflerini tamamla.",
          "Complete the Whitemane, Mograine, Herod, Scarlet Champion and Loksey objectives.",
          "Ziele Whitemane, Mograine, Herod, Scarlet Champion und Loksey erfüllen."
        ]
      }
    ],
    "extra": [
      "Scarlet Commander Mograine · quest objective; not a separate entry in the seven-entry client list."
    ],
    "strategySources": [
      [
        "Wowhead · Classic strategies",
        "https://www.wowhead.com/classic/guide/scarlet-monastery-dungeon-strategy-wow-classic"
      ],
      [
        "WoWCalc · Forever route and tactics",
        "https://wowcalc.net/en/forever/guides/dungeons/scarlet-monastery"
      ]
    ]
  },
  {
    "id": "excavation-wetlands",
    "name": "Excavation Site: Wetlands",
    "source": "https://foreverdb.net/dungeon/2998-excavation-site-wetlands",
    "min": 26,
    "max": 33,
    "entry": null,
    "zone": "Wetlands",
    "coords": "24.5, 73.4",
    "flight": "Menethil Harbor (Alliance)",
    "clear": "32 min · n=10",
    "totalQuests": 14,
    "classic": false,
    "note": [
      "Blizzard: 24–29; grup bulucu: 26–33. Dun Algaz çıkışından batıya dön, meeting stone yakınındaki yokuşu takip et. Koordinat kaynakta tahmini olarak işaretlenmiş.",
      "Blizzard: 24–29; group finder: 26–33. From Dun Algaz turn west and follow the uphill path near the meeting stone. The source marks the entrance coordinates as speculative.",
      "Blizzard: 24–29; Gruppensuche: 26–33. Ab Dun Algaz nach Westen und nahe dem Versammlungsstein bergauf gehen. Die Quelle kennzeichnet die Koordinaten als vorläufig."
    ],
    "bosses": [
      {
        "name": "Saltspine",
        "wing": "",
        "tip": [
          "Tank sahilde açık bir alan seçsin; ranged Dust Storm'un melee alanından uzakta kalsın. Tendon Rip yavaşlatırken tankın hareketine güvenme.",
          "Fight on cleared shore. Ranged stay beyond Dust Storm's melee area; account for the tank's Tendon Rip slow.",
          "Am freien Ufer kämpfen. Fernkämpfer außerhalb von Dust Storm; Tendon Rip verlangsamt den Tank."
        ],
        "abilities": "Dust Storm · Tendon Rip"
      },
      {
        "name": "Shadetooth",
        "wing": "",
        "tip": [
          "Çalılardaki gizli raptorları temizle. İki Thicket Hunter'ı CC ile ayır veya önce öldür; Infected Wound etkisini kaldır. Fear ile ek grup çekmemek için açık alanda dövüş, %30 can civarında stun sakla.",
          "Clear hidden raptors. Crowd-control or kill both Thicket Hunters first; remove Infected Wound. Fight in cleared space to avoid fear pulls and save stuns for the 30% enrage.",
          "Versteckte Raptoren beseitigen. Beide Thicket Hunter kontrollieren oder zuerst töten; Infected Wound entfernen. Auf freier Fläche kämpfen, Stuns für Enrage bei 30% sparen."
        ],
        "abilities": "AoE Fear · Rend · Enrage · Infected Wound"
      },
      {
        "name": "Highland Horror",
        "wing": "",
        "tip": [
          "Alliance'ın Horrors in the Highland görevi için Horrible Rootcore gerekir. Çevredeki slime'ları ayır, tank boss'u temiz alanda tutsun. Özel yetenek adları henüz yeterince doğrulanmadı.",
          "Alliance quest Horrors in the Highland requires Horrible Rootcore. Clear nearby slimes and tank in open space. Specific ability names remain unverified.",
          "Für die Allianz-Quest Horrors in the Highland wird Horrible Rootcore benötigt. Schleime in der Nähe beseitigen und frei tanken. Einzelne Fähigkeiten noch nicht bestätigt."
        ],
        "abilities": "Optional quest encounter"
      },
      {
        "name": "Relic Guardian",
        "wing": "",
        "tip": [
          "Odanın sağındaki panel ile boss'u etkinleştir. Tank geri savrulmaya karşı duvar yakınında dursun; ranged Thunderclap menziline girmesin. Stun ve CC ile tank üzerindeki baskıyı azalt.",
          "Activate the encounter at the panel to its right. Position tank to limit knockback; ranged avoid Thunderclap. Use available stuns and control to relieve tank pressure.",
          "Boss am Panel rechts aktivieren. Tank gegen Rückstoß positionieren; Fernkämpfer meiden Thunderclap. Betäubungen und Kontrolle entlasten den Tank."
        ],
        "abilities": "Archival Panel · knockback · stun · Thunderclap"
      }
    ],
    "loot": [
      {
        "name": "Supple Bellyskin Leggings",
        "boss": "Saltspine",
        "sample": "6/12",
        "type": "seen"
      },
      {
        "name": "Glinteye Slippers",
        "boss": "Saltspine",
        "sample": "6/12",
        "type": "seen"
      },
      {
        "name": "Lambent Scale Breastplate",
        "boss": "Saltspine",
        "sample": "1/12",
        "type": "seen"
      },
      {
        "name": "Raptorclaw Greaves",
        "boss": "Shadetooth",
        "sample": "7/12",
        "type": "seen"
      },
      {
        "name": "Reliquary Mantle",
        "boss": "Relic Guardian",
        "sample": "5/12",
        "type": "seen"
      },
      {
        "name": "Golemsight Long Gun",
        "boss": "Relic Guardian",
        "sample": "4/12",
        "type": "seen"
      },
      {
        "name": "Ring of Power Regulation",
        "boss": "Relic Guardian",
        "sample": "3/12",
        "type": "seen"
      },
      {
        "name": "Blueprint: Rock Garden",
        "boss": "Relic Guardian",
        "sample": "1/12",
        "type": "seen"
      },
      {
        "name": "Raptor's Gaze",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Dervish Bracers",
        "boss": "",
        "sample": "8×",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Highland Hides",
        "level": 28,
        "faction": "Alliance",
        "npc": "James Halloran",
        "where": "Menethil Harbor · 8.5, 55.8",
        "goal": [
          "4 Thicket Raptor Hides getir.",
          "Collect four Thicket Raptor Hides.",
          "Vier Thicket Raptor Hides sammeln."
        ]
      },
      {
        "name": "Changing Tastes",
        "level": 31,
        "faction": "Horde",
        "npc": "—",
        "where": "—",
        "goal": [
          "Thicket Raptor Meat topla; adet ve NPC doğrulanmalı.",
          "Collect Thicket Raptor Meat; verify count and NPC.",
          "Thicket Raptor Meat sammeln; Anzahl und NPC prüfen."
        ]
      }
    ],
    "extra": [
      "Titan Relic → quest 95810 / 95664 · client clues (unconfirmed)"
    ],
    "strategySources": [
      [
        "Icy Veins · Forever boss strategy",
        "https://www.icy-veins.com/wow-forever/excavation-site-wetlands-guide"
      ],
      [
        "WoW Forever Addon · dungeon guide",
        "https://www.wowforeveraddon.com/dungeons/excavation-site/"
      ],
      [
        "Warcraft Tavern · Forever quests",
        "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands-quests/"
      ]
    ]
  },
  {
    "id": "shadowfang-keep",
    "name": "Shadowfang Keep",
    "source": "https://foreverdb.net/dungeon/33-shadowfang-keep",
    "alternate": "https://foreverdb.net/zh/dungeon/33-shadowfang-keep",
    "min": 20,
    "max": 30,
    "entry": 11,
    "zone": "Silverpine Forest",
    "coords": "44.7, 67.8",
    "flight": "The Sepulcher (Horde)",
    "clear": "45 min · n=15",
    "totalQuests": 4,
    "classic": true,
    "note": [
      "Avludaki grupları ayrı çek; healer mana durumunu boss öncesi kontrol et. Arugal'ın odasındaki Black Tome Dalaran gizli boss rotası için de önemlidir (Dalaran rehberine bak).",
      "Separate courtyard pulls and check healer mana before bosses. The Black Tome in Arugal's room also matters for Dalaran's secret boss route (see Dalaran guide).",
      "Gruppen im Hof einzeln ziehen und Heiler-Mana vor Bossen prüfen. Black Tome in Arugals Raum ist auch für Dalarans geheimen Boss relevant (siehe Dalaran-Guide)."
    ],
    "bosses": [
      {
        "name": "Rethilgore",
        "wing": "",
        "tip": [
          "Kurtları ve yakınındaki düşmanları ayrı çek. Boss tanktayken can emişine karşı iyileştirmeyi sürdür; sonra hücredeki faction NPC'siyle konuş.",
          "Separate nearby wolves and adds. Heal through the boss's drain, then speak to your faction's prisoner to continue.",
          "Nahe Wölfe und Adds getrennt ziehen. Lebensentzug heilen, danach mit dem Gefangenen der eigenen Fraktion sprechen."
        ],
        "abilities": "Soul Drain · nearby adds"
      },
      {
        "name": "Razorclaw the Butcher",
        "wing": "",
        "tip": [
          "Mutfak ve devriyeleri temizle. Boss'un kaynak tüketen saldırısı nedeniyle healer mana durumunu izlesin.",
          "Clear the kitchen and patrols. Monitor healer mana during the resource-draining attack.",
          "Küche und Patrouillen säubern. Bei der ressourcenentziehenden Attacke Heiler-Mana beobachten."
        ],
        "abilities": "Butcher Drain"
      },
      {
        "name": "Baron Silverlaine",
        "wing": "",
        "tip": [
          "Tank üzerindeki iyileştirme azaltıcı curse etkisini mümkünse kaldır; kaldırılamıyorsa savunma yeteneği ve önceden iyileştirme kullan.",
          "Remove the healing-reduction curse if possible; otherwise use tank defensives and proactive healing.",
          "Heilungsreduzierenden Fluch wenn möglich entfernen; sonst Tank-CDs und vorausschauende Heilung einsetzen."
        ],
        "abilities": "Veil of Shadow"
      },
      {
        "name": "Commander Springvale",
        "wing": "",
        "tip": [
          "Wailing Guardsman'ı önce sustur veya öldür; sessizlikten kaçın. Haunted Servitor'u kontrol et, boss'un iyileştirmesini kesmeye çalış; kalkan sırasında cooldown beklet.",
          "Control or kill the Wailing Guardsman first to limit silence. Manage the Haunted Servitor, interrupt heals and save cooldowns during the shield.",
          "Wailing Guardsman zuerst kontrollieren oder töten. Haunted Servitor kontrollieren, Heilzauber unterbrechen und CDs während des Schilds sparen."
        ],
        "abilities": "Holy Light · Divine Shield · adds"
      },
      {
        "name": "Odo the Blindwatcher",
        "wing": "",
        "tip": [
          "İki yarasayı önce temizle. Uzayan dövüşte boss'un artan hasarı için tankı destekle ve DPS'i boss'a yoğunlaştır.",
          "Kill the two bats first. Support the tank as the boss's damage ramps up, then focus Odo.",
          "Zuerst beide Fledermäuse töten. Tank bei steigendem Schaden unterstützen und Odo fokussieren."
        ],
        "abilities": "Howling Rage · Vile Bats"
      },
      {
        "name": "Fenrus the Devourer",
        "wing": "",
        "tip": [
          "Zehri temizleyebilen oyuncu tankı izlesin. Fenrus sonrası çıkan Voidwalker grubuna hazır ol.",
          "Cleanse poison on the tank when possible. Be ready for the Voidwalkers after Fenrus dies.",
          "Gift am Tank entfernen, wenn möglich. Auf die Voidwalker nach Fenrus vorbereitet sein."
        ],
        "abilities": "Toxic Saliva · poison"
      },
      {
        "name": "Wolf Master Nandos",
        "wing": "",
        "tip": [
          "Kurtları kontrollü öldür; Nandos savaşa katıldığında tank yeni hedefi hemen alsın. Ek kurtlar çıktığında önceliklendir.",
          "Kill the wolves under control; tank Nandos immediately when he joins. Prioritize additional wolves.",
          "Wölfe kontrolliert töten; Nandos beim Eintritt sofort tanken. Weitere Wölfe priorisieren."
        ],
        "abilities": "Wolf adds"
      },
      {
        "name": "Archmage Arugal",
        "wing": "",
        "tip": [
          "Ranged oyuncular görüş hattını açık tutsun. Teleport sonrası tank boss'u yeniden yakalasın; Void Bolt'u kesebildiğinde kes ve lanetlenen oyuncuya kontrol uygula, öldürme.",
          "Maintain line of sight. Reacquire Arugal after teleports; interrupt Void Bolt if possible and control cursed allies without killing them.",
          "Sichtlinie halten. Arugal nach Teleport erneut aufnehmen; Void Bolt unterbrechen und verfluchte Verbündete kontrollieren, nicht töten."
        ],
        "abilities": "Void Bolt · teleport · Arugal’s Curse"
      }
    ],
    "loot": [
      {
        "name": "Sorcerer Collar",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Worgenbane Talisman",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Feet of the Lynx",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Baron's Scepter",
        "boss": "Baron Silverlaine",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Arugal's Head",
        "boss": "Archmage Arugal",
        "sample": "9/27",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Deathstalkers in Shadowfang",
        "level": 25,
        "faction": "Horde",
        "npc": "High Executor Hadrec",
        "where": "Silverpine Forest · 43.4, 40.9",
        "goal": [
          "Adamant ve Vincent'ı bul.",
          "Locate Adamant and Vincent.",
          "Adamant und Vincent finden."
        ]
      },
      {
        "name": "The Orb of Soran'ruk",
        "level": 25,
        "faction": "Both",
        "npc": "Doan Karhan",
        "where": "The Barrens · 49.3, 57.2",
        "goal": [
          "3 Soran'ruk Fragments ve 1 Large Soran'ruk Fragment getir.",
          "Collect three Soran'ruk Fragments and one Large Soran'ruk Fragment.",
          "Drei Soran'ruk Fragments und ein Large Soran'ruk Fragment sammeln."
        ]
      },
      {
        "name": "The Book of Ur",
        "level": 26,
        "faction": "Horde",
        "npc": "Keeper Bel'dugur",
        "where": "Undercity · 53.9, 54.5",
        "goal": [
          "Book of Ur'u getir.",
          "Recover the Book of Ur.",
          "Book of Ur beschaffen."
        ]
      },
      {
        "name": "Arugal Must Die",
        "level": 27,
        "faction": "Horde",
        "npc": "Dalar Dawnweaver",
        "where": "Silverpine Forest · 44.2, 39.9",
        "goal": [
          "Arugal'ın başını teslim et.",
          "Return Arugal's head.",
          "Arugals Kopf abgeben."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Warcraft Forever Wiki · boss tactics",
        "https://wowfwiki.com/wiki/Shadowfang_Keep"
      ],
      [
        "Warcraft Tavern · Classic guide",
        "https://www.warcrafttavern.com/wow-classic/guides/shadowfang-keep"
      ]
    ]
  },
  {
    "id": "blackfathom-deeps",
    "name": "Blackfathom Deeps",
    "source": "https://foreverdb.net/dungeon/48-blackfathom-deeps",
    "alternate": "https://foreverdb.net/zh/dungeon/48-blackfathom-deeps",
    "min": 24,
    "max": 32,
    "entry": 15,
    "zone": "Ashenvale",
    "coords": "16.5, 11.0",
    "flight": "Astranaar (Alliance) · Zoram'gar Outpost (Horde)",
    "clear": null,
    "totalQuests": 11,
    "classic": true,
    "note": [
      "Su altı tapınağına girerken grubun birlikte kalması önemli. Naga ve caster gruplarını kontrollü çek. Boss konumları için Classic harita referansını Forever'da teyit et.",
      "Stay together when entering the submerged temple. Control naga and caster pulls. Verify Classic map positions in Forever.",
      "Beim Zugang zum versunkenen Tempel zusammenbleiben. Naga- und Zauberergruppen kontrollieren. Classic-Kartenpositionen in Forever prüfen."
    ],
    "bosses": [
      {
        "name": "Ghamoo-ra",
        "wing": "",
        "tip": [
          "Yüksek zırhı nedeniyle fiziksel hasar yavaş kalabilir. Tank sabit tutsun; spell hasarı olan oyuncular boss'a odaklansın.",
          "High armor reduces physical damage. Tank steadily and make use of spell damage.",
          "Hohe Rüstung reduziert physischen Schaden. Ruhig tanken und Zauberschaden nutzen."
        ],
        "abilities": "High armor"
      },
      {
        "name": "Lady Sarevess",
        "wing": "",
        "tip": [
          "İki naga muhafızını önce kontrol et veya öldür. Zincir büyülerine karşı aralıklı dur; boss'u temiz alana çek.",
          "Control or kill the two naga guards first. Spread against chained spells and pull into cleared space.",
          "Beide Naga-Wachen zuerst kontrollieren oder töten. Gegen Kettenzauber verteilen und in freien Bereich ziehen."
        ],
        "abilities": "Slow · Chain Lightning · two adds"
      },
      {
        "name": "Geilhast",
        "wing": "",
        "tip": [
          "Odayı tamamen temizledikten sonra boss'u çek. Tank ağla sabitlenirse diğerleri yeni düşman çekmeden pozisyonunu korusun. Oyun kaynaklarında Gelihast yazımı da kullanılır.",
          "Clear the room before pulling. If the tank is rooted by Net, maintain positions without pulling extras. Also spelled Gelihast in guides.",
          "Raum vor dem Pull räumen. Bei Net keine weiteren Gegner ziehen. In Guides auch als Gelihast geführt."
        ],
        "abilities": "Net"
      },
      {
        "name": "Lorgus Jett",
        "wing": "",
        "tip": [
          "Horde görevi için miniboss'u bul. Çevredeki cultist'leri temizle; büyüleri kes, varsa çağrılan destek hedeflerine öncelik ver.",
          "Locate this miniboss for the Horde quest. Clear cultists, interrupt casts and prioritize any support summons.",
          "Miniboss für die Horde-Quest finden. Kultisten beseitigen, Zauber unterbrechen und beschworene Helfer priorisieren."
        ],
        "abilities": "Lightning · quest miniboss"
      },
      {
        "name": "Old Serra'kis",
        "wing": "",
        "tip": [
          "İsteğe bağlı su altı karşılaşması. Nefes göstergesini kontrol et; tank boss'u sabit tutsun, kendi iyileştirmesi nedeniyle hasarı kesintisiz sürdür.",
          "Optional underwater fight. Monitor breath, keep the boss stable and sustain damage through its self-healing.",
          "Optionaler Unterwasserkampf. Atemleiste beachten, Boss stabil halten und trotz Selbstheilung Schaden aufrechterhalten."
        ],
        "abilities": "Underwater · self-healing"
      },
      {
        "name": "Twilight Lord Kelris",
        "wing": "",
        "tip": [
          "Sleep sonrası tank threat'i yeniden kursun; Mind Blast gibi cast'leri kes. Boss ölünce dört ateş kabını tek tek etkinleştir, her dalgayı bitirmeden diğerini yakma.",
          "Recover threat after Sleep and interrupt Mind Blast. After the kill, activate the four braziers one at a time, clearing each wave first.",
          "Nach Sleep Bedrohung wiederherstellen und Mind Blast unterbrechen. Danach die vier Feuerbecken einzeln aktivieren und jede Welle zuerst beseitigen."
        ],
        "abilities": "Sleep · Mind Blast · Fire of Aku'mai"
      },
      {
        "name": "Aku'mai",
        "wing": "",
        "tip": [
          "Poison Cloud alanından uzaklaş; zehir temizleme hazır olsun. Düşük canda artan tank hasarı için savunma yeteneklerini sakla.",
          "Avoid Poison Cloud and prepare poison cleansing. Save defensives for increased tank damage at low health.",
          "Poison Cloud meiden, Giftreinigung bereithalten. Tank-CDs für höheren Schaden bei wenig Boss-Leben sparen."
        ],
        "abilities": "Poison Cloud · Frenzy"
      }
    ],
    "loot": [
      {
        "name": "Ghamoo-ra's Bind",
        "boss": "Ghamoo-ra",
        "sample": "14/52",
        "type": "seen"
      },
      {
        "name": "Evocator's Blade",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Naga Battle Gloves",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Glowing Thresher Cape",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Staff of the Blessed Seer",
        "boss": "",
        "sample": "",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Allegiance to the Old Gods",
        "level": 22,
        "faction": "Horde",
        "npc": "—",
        "where": "Ashenvale",
        "goal": [
          "Damp Note'u Je'neu Sancrea'ya götür.",
          "Deliver Damp Note to Je'neu Sancrea.",
          "Damp Note zu Je'neu Sancrea bringen."
        ]
      },
      {
        "name": "The Essence of Aku'Mai",
        "level": 22,
        "faction": "Horde",
        "npc": "Je'neu Sancrea",
        "where": "Ashenvale · 11.6, 34.3",
        "goal": [
          "20 Sapphires of Aku'Mai topla.",
          "Collect 20 Sapphires of Aku'Mai.",
          "20 Sapphires of Aku'Mai sammeln."
        ]
      },
      {
        "name": "Trouble in the Deeps",
        "level": 22,
        "faction": "Horde",
        "npc": "Tsunaman",
        "where": "Stonetalon Mountains · 47.3, 64.3",
        "goal": [
          "Je'neu Sancrea ile konuş.",
          "Speak to Je'neu Sancrea.",
          "Mit Je'neu Sancrea sprechen."
        ]
      },
      {
        "name": "Knowledge in the Deeps",
        "level": 23,
        "faction": "Alliance",
        "npc": "Gerrig Bonegrip",
        "where": "Ironforge · 50.5, 6.0",
        "goal": [
          "Lorgalis Manuscript'i bul.",
          "Retrieve the Lorgalis Manuscript.",
          "Lorgalis Manuscript beschaffen."
        ]
      },
      {
        "name": "In Search of Thaelrid",
        "level": 24,
        "faction": "Alliance",
        "npc": "Dawnwatcher Shaedlass",
        "where": "Darnassus · 55.5, 24.7",
        "goal": [
          "Argent Guard Thaelrid'i bul.",
          "Find Argent Guard Thaelrid.",
          "Argent Guard Thaelrid finden."
        ]
      },
      {
        "name": "Researching the Corruption",
        "level": 24,
        "faction": "Alliance",
        "npc": "—",
        "where": "—",
        "goal": [
          "İndekslenmiş görev hedefi tutarsız; oyun içi görev metnini kontrol et.",
          "Indexed objective is inconsistent; check the in-game quest text.",
          "Indexiertes Ziel ist widersprüchlich; Questtext im Spiel prüfen."
        ]
      }
    ],
    "extra": [
      "Strange Water Globe · quest-start item; quest identity not verified here."
    ],
    "strategySources": [
      [
        "Warcraft Tavern · Forever boss guide",
        "https://www.warcrafttavern.com/forever/guides/blackfathom-deeps/"
      ],
      [
        "Wowhead · Classic strategies",
        "https://www.wowhead.com/classic/guide/blackfathom-deeps-dungeon-strategy-wow-classic"
      ]
    ]
  },
  {
    "id": "ragefire-chasm",
    "name": "Ragefire Chasm",
    "source": "https://foreverdb.net/dungeon/389-ragefire-chasm",
    "min": 13,
    "max": 18,
    "entry": 10,
    "zone": "Orgrimmar",
    "coords": "53.0, 48.9",
    "flight": "Orgrimmar (Horde)",
    "clear": "32 min · n=8",
    "totalQuests": 6,
    "classic": true,
    "note": [
      "Cleft of Shadow'daki girişe git. Horde için şehir içi erişim kolay; Alliance için düşman başkenti riski var. Trogg ve Searing Blade caster paketlerini ayrı çek, mana molası ver.",
      "Enter in the Cleft of Shadow. Horde have easy city access; Alliance must cross hostile territory. Separate trogg and cultist caster packs and stop for mana.",
      "Eingang in der Cleft of Shadow. Horde hat einfachen Zugang, Allianz muss feindliches Gebiet durchqueren. Trogg- und Kultisten-Zauberer getrennt ziehen; Manapausen einlegen."
    ],
    "bosses": [
      {
        "name": "Oggleflint",
        "wing": "",
        "abilities": "Cleave · Ragefire Shaman · Ragefire Trogg",
        "tip": [
          "Tank üç hedefi birlikte kontrol edip Cleave'i gruptan uzağa çevirsin. DPS önce Shaman, sonra Trogg; healer ekler ölünceye kadar tankı yüksek canda tutsun.",
          "Tank all three facing away. DPS kill the shaman then trogg; healer keeps tank healthy until adds die.",
          "Alle drei Gegner tanken, Cleave wegdrehen. Erst Schamane, dann Trogg; Tank bis dahin hochheilen."
        ]
      },
      {
        "name": "Taragaman the Hungerer",
        "wing": "",
        "abilities": "Fire Nova · knockback",
        "tip": [
          "Ranged ve healer Nova menzilinden çıksın. Tank geri savrulmayı temiz alana yöneltsin; melee hasarına hazırlıklı olun.",
          "Ranged and healer stay outside Nova range. Tank with cleared space behind; prepare for melee and fire damage.",
          "Fernkämpfer und Heiler außerhalb der Nova. Tank mit freiem Raum im Rücken; Nahkampf- und Feuerschaden einplanen."
        ]
      },
      {
        "name": "Jergosh the Invoker",
        "wing": "",
        "abilities": "Immolate · Curse of Weakness · 2 cultists",
        "tip": [
          "Tank iki cultist'i toplasın. DPS ekleri önce öldürsün veya CC uygulasın; healer Immolate hasarını izlesin, varsa curse dispel kullanılsın.",
          "Pick up both cultists, control or kill them first. Heal Immolate damage; remove the curse if available.",
          "Beide Kultisten aufnehmen, kontrollieren oder zuerst töten. Immolate heilen; Fluch wenn möglich entfernen."
        ]
      },
      {
        "name": "Bazzalan",
        "wing": "",
        "abilities": "Sinister Strike",
        "tip": [
          "Önce odayı temizle. Tank ani melee hasarına karşı savunma saklasın; DPS tek hedefe odaklansın, healer tankın canını korusun.",
          "Clear the room first. Save tank defensives for melee spikes; focus the boss and keep the tank healthy.",
          "Raum zuerst räumen. Tank-CDs für Schadensspitzen; Boss fokussieren und Tank hochheilen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Bone Knuckles",
        "boss": "Oggleflint",
        "sample": "10/24",
        "type": "seen",
        "slot": "Main Hand",
        "itemType": "Fist Weapon",
        "requiredLevel": 13
      },
      {
        "name": "Trogg Scepter",
        "boss": "Oggleflint",
        "sample": "7/24",
        "type": "seen",
        "slot": "Main Hand",
        "itemType": "Mace",
        "requiredLevel": 13
      },
      {
        "name": "Barbaric Crossbow",
        "boss": "Oggleflint",
        "sample": "7/24",
        "type": "seen",
        "slot": "Ranged",
        "itemType": "Crossbow",
        "requiredLevel": 13
      },
      {
        "name": "Pattern: Totemic Leather Armor",
        "boss": "Oggleflint",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Malachite",
        "boss": "Oggleflint",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Tigerseye",
        "boss": "Oggleflint",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Shadowgem",
        "boss": "Oggleflint",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Prospector's Cuffs",
        "boss": "Oggleflint",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Bloodspattered Loincloth",
        "boss": "Oggleflint",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Hunter's Muzzle Loader",
        "boss": "Oggleflint",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Tribal Pants",
        "boss": "Oggleflint",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Barbaric Cloth Boots",
        "boss": "Oggleflint",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Cursed Felblade",
        "boss": "Taragaman the Hungerer",
        "sample": "12/24",
        "type": "seen"
      },
      {
        "name": "Crystalline Cuffs",
        "boss": "Taragaman the Hungerer",
        "sample": "9/24",
        "type": "seen"
      },
      {
        "name": "Subterranean Cape",
        "boss": "Taragaman the Hungerer",
        "sample": "3/24",
        "type": "seen"
      },
      {
        "name": "Plans: Crusader's Chain Shirt",
        "boss": "Taragaman the Hungerer",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Malachite",
        "boss": "Taragaman the Hungerer",
        "sample": "3/24",
        "type": "seen"
      },
      {
        "name": "Tigerseye",
        "boss": "Taragaman the Hungerer",
        "sample": "3/24",
        "type": "seen"
      },
      {
        "name": "Dwarven Hatchet",
        "boss": "Taragaman the Hungerer",
        "sample": "3/24",
        "type": "seen"
      },
      {
        "name": "Shadow Wand",
        "boss": "Taragaman the Hungerer",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Bloodspattered Gloves",
        "boss": "Taragaman the Hungerer",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Bloodspattered Shield",
        "boss": "Taragaman the Hungerer",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Bloodspattered Wristbands",
        "boss": "Taragaman the Hungerer",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Curved Dagger",
        "boss": "Taragaman the Hungerer",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Robe of Evocation",
        "boss": "Jergosh the Invoker",
        "sample": "9/24",
        "type": "seen"
      },
      {
        "name": "Chanting Blade",
        "boss": "Jergosh the Invoker",
        "sample": "9/24",
        "type": "seen"
      },
      {
        "name": "Cavedweller Bracers",
        "boss": "Jergosh the Invoker",
        "sample": "6/24",
        "type": "seen"
      },
      {
        "name": "Pattern: Filigreed Flame Gown",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Plans: Crusader's Chain Shirt",
        "boss": "Jergosh the Invoker",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Pattern: Trapper's Leather Armor",
        "boss": "Jergosh the Invoker",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Shadowgem",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Dwarven Hatchet",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Plans: Runed Copper Breastplate",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Ceremonial Leather Loincloth",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Brackwater Shield",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Native Pants",
        "boss": "Jergosh the Invoker",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Satyrskin Cloak",
        "boss": "Bazzalan",
        "sample": "11/24",
        "type": "seen",
        "slot": "Back",
        "itemType": "Cloth",
        "requiredLevel": 13
      },
      {
        "name": "Searing Dagger",
        "boss": "Bazzalan",
        "sample": "8/24",
        "type": "seen",
        "slot": "Main Hand",
        "itemType": "Dagger",
        "requiredLevel": 13
      },
      {
        "name": "Chasm Walkers",
        "boss": "Bazzalan",
        "sample": "5/24",
        "type": "seen",
        "slot": "Feet",
        "itemType": "Leather",
        "requiredLevel": 13
      },
      {
        "name": "Chanting Blade",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Plans: Acolyte's Chain Shirt",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Plans: Veteran's Gloves",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Pattern: Filigreed Shadow Gown",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Battle Chain Tunic",
        "boss": "Bazzalan",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Waylaid Crate: Apprentice Parts",
        "boss": "Bazzalan",
        "sample": "2/24",
        "type": "seen"
      },
      {
        "name": "Shadowgem",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Brackwater Boots",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Compact Shotgun",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Mystic's Cape",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Bloodspattered Gloves",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Linen Cloth",
        "boss": "Bazzalan",
        "sample": "6/24",
        "type": "seen"
      },
      {
        "name": "Ice Cold Milk",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Haunch of Meat",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Incantations from the Nether",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Calico Shoes",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Calico Gloves",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Worn Mail Bracers",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Laced Mail Gloves",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Canvas Vest",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Patched Leather Pants",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Canvas Belt",
        "boss": "Bazzalan",
        "sample": "1/24",
        "type": "seen"
      },
      {
        "name": "Pattern: Filigreed Shining Gown",
        "boss": "Bazzalan",
        "sample": "4×",
        "type": "seen"
      },
      {
        "name": "Birchwood Maul",
        "boss": "Bazzalan",
        "sample": "1×",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Testing an Enemy's Strength",
        "level": 15,
        "faction": "Horde",
        "npc": "Rahauro",
        "where": "Thunder Bluff · 70.7, 31.5",
        "goal": [
          "8 Ragefire Trogg ve 8 Ragefire Shaman öldür.",
          "Defeat 8 Ragefire Troggs and 8 Ragefire Shamans.",
          "8 Ragefire Troggs und 8 Ragefire Shamans besiegen."
        ],
        "minLevel": 9,
        "turnIn": "Rahauro"
      },
      {
        "name": "Hidden Enemies",
        "level": 16,
        "faction": "Horde",
        "npc": "Thrall",
        "where": "Orgrimmar · 32.0, 37.8",
        "goal": [
          "Bazzalan ve Jergosh'u öldür; önceki Hidden Enemies adımını tamamla.",
          "Kill Bazzalan and Jergosh; complete the prerequisite Hidden Enemies step.",
          "Bazzalan und Jergosh besiegen; vorherigen Hidden-Enemies-Schritt abschließen."
        ],
        "minLevel": 9,
        "turnIn": "Thrall"
      },
      {
        "name": "Searching for the Lost Satchel",
        "level": 16,
        "faction": "Horde",
        "npc": "Rahauro",
        "where": "Thunder Bluff · 70.7, 31.5",
        "goal": [
          "Maur Grimtotem'in cesedini bul ve çantayı ara.",
          "Find Maur Grimtotem's body and search for the satchel.",
          "Maur Grimtotems Leichnam finden und die Tasche suchen."
        ],
        "minLevel": 9,
        "turnIn": "Maur Grimtotem · Ragefire Chasm"
      },
      {
        "name": "Returning the Lost Satchel",
        "level": 16,
        "faction": "Horde",
        "npc": "Maur Grimtotem",
        "where": "Ragefire Chasm",
        "goal": [
          "Grimtotem Satchel'ı Rahauro'ya götür.",
          "Bring the Grimtotem Satchel to Rahauro.",
          "Grimtotem Satchel zu Rahauro bringen."
        ],
        "minLevel": 9,
        "turnIn": "Rahauro · Thunder Bluff"
      },
      {
        "name": "Slaying the Beast",
        "level": 16,
        "faction": "Horde",
        "npc": "Neeru Fireblade",
        "where": "Orgrimmar · 49.6, 50.5",
        "goal": [
          "Taragaman'ın kalbini getir.",
          "Return Taragaman's heart.",
          "Taragamans Herz abgeben."
        ],
        "minLevel": 9,
        "turnIn": "Neeru Fireblade"
      },
      {
        "name": "The Power to Destroy...",
        "level": 16,
        "faction": "Horde",
        "npc": "Varimathras",
        "where": "Undercity · 56.3, 92.5",
        "goal": [
          "Spells of Shadow ve Incantations from the Nether kitaplarını getir.",
          "Recover both spellbooks: Spells of Shadow and Incantations from the Nether.",
          "Beide Zauberbücher Spells of Shadow und Incantations from the Nether beschaffen."
        ],
        "minLevel": 9,
        "turnIn": "Varimathras"
      }
    ],
    "extra": [
      "The Power to Destroy... — Ghastly Trousers / Dredgemire Leggings / Gargoyle Leggings"
    ]
  },
  {
    "id": "hall-of-thanes",
    "name": "The Hall of Thanes",
    "source": "https://foreverdb.net/dungeon/3065-the-hall-of-thanes",
    "min": 13,
    "max": 20,
    "entry": null,
    "zone": "Ironforge",
    "coords": "77, 51",
    "flight": "Ironforge (Alliance)",
    "clear": "34 min · n=9",
    "totalQuests": 4,
    "classic": false,
    "note": [
      "Blizzard önerisi 13–18, istemci 13–20. Taht odasının solundan Old Ironforge'a in. Koordinat yuvarlanmıştır. İkinci boss istemcide Infurnus, oyuncu rehberlerinde Magmatus. Son odada Fear nedeniyle çevredeki Dark Iron paketlerini önceden temizle.",
      "Blizzard recommends 13–18; client 13–20. Descend into Old Ironforge from the left of the throne room. Coordinates are rounded. Second boss: Infurnus in client, Magmatus in player guides. Clear Dark Iron packs before the final fear encounter.",
      "Blizzard empfiehlt 13–18, Client 13–20. Links vom Thronsaal nach Old Ironforge hinabgehen. Koordinaten gerundet. Zweiter Boss: Infurnus im Client, Magmatus in Spielerguides. Dark-Iron-Gruppen vor dem Endkampf räumen."
    ],
    "bosses": [
      {
        "name": "Faldrim Anvilmar",
        "wing": "",
        "abilities": "Mind Blast · Anvilmar's Curse",
        "tip": [
          "Devriye rotasında güvenli alan aç. Mind Blast'ı kes; tankın saldırı hızını azaltan curse etkisini mümkünse kaldır.",
          "Clear a safe area along the patrol. Interrupt Mind Blast; remove the tank's attack-speed curse if available.",
          "Sicheren Bereich entlang der Patrouille räumen. Mind Blast unterbrechen, Angriffstempo-Fluch möglichst entfernen."
        ]
      },
      {
        "name": "Infurnus (Magmatus)",
        "wing": "",
        "abilities": "Fire Nova · Combustion · Dark Iron Summoner",
        "tip": [
          "Summoner'ı önce indir. Tank elementi gruptan uzağa çeksin; DPS Nova menzilinden kaçınsın, healer Combustion hedefini takip etsin.",
          "Kill the summoner first. Tank the elemental away from the party; avoid Nova and heal the Combustion target.",
          "Beschwörer zuerst töten. Elementar von Gruppe wegziehen; Nova meiden und Combustion-Ziel heilen."
        ]
      },
      {
        "name": "Plunder",
        "wing": "",
        "abilities": "Knockback",
        "tip": [
          "Önce devriye yolunu temizle. Tank duvara veya boş alana sırtını versin; gerekirse bir önceki odaya çek.",
          "Clear the patrol path. Tank with a wall or cleared space behind; pull back into the previous room if needed.",
          "Patrouillenweg räumen. Tank mit Wand oder freiem Raum im Rücken; bei Bedarf in den vorherigen Raum ziehen."
        ]
      },
      {
        "name": "Durgen Dirgehammer",
        "wing": "",
        "abilities": "AoE Fear · Rend · Lesser Stone Golems",
        "tip": [
          "Odanın kenarlarını temizle, iki golemi önce indir. Fear sonrası yeni pull riskini önle; tank Rend hasarına hazırlansın.",
          "Clear the edges and kill the two golems first. Prevent fear-related extra pulls and heal Rend.",
          "Randbereich räumen und beide Golems zuerst töten. Fear-Pulls vermeiden und Rend heilen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Aetherwisp Bracers",
        "boss": "Faldrim Anvilmar",
        "sample": "5/11",
        "type": "seen",
        "slot": "Wrist",
        "itemType": "Cloth",
        "requiredLevel": 13
      },
      {
        "name": "Ephemeral Choker",
        "boss": "Faldrim Anvilmar",
        "sample": "3/11",
        "type": "seen",
        "slot": "Neck",
        "itemType": "Accessory",
        "requiredLevel": 13
      },
      {
        "name": "Spiritwraith Drape",
        "boss": "Faldrim Anvilmar",
        "sample": "3/11",
        "type": "seen",
        "slot": "Back",
        "itemType": "Cloth",
        "requiredLevel": 13
      },
      {
        "name": "Tigerseye",
        "boss": "Faldrim Anvilmar",
        "sample": "2/11",
        "type": "seen"
      },
      {
        "name": "Curved Dagger",
        "boss": "Faldrim Anvilmar",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Shadow Wand",
        "boss": "Faldrim Anvilmar",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Willow Bracers",
        "boss": "Faldrim Anvilmar",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Bard's Trousers",
        "boss": "Faldrim Anvilmar",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Bard's Gloves",
        "boss": "Faldrim Anvilmar",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Cadet Vest",
        "boss": "Faldrim Anvilmar",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Fang of Magmatus",
        "boss": "Infurnus (Magmatus)",
        "sample": "5/11",
        "type": "seen",
        "slot": "Main Hand",
        "itemType": "Dagger",
        "requiredLevel": 13
      },
      {
        "name": "Kindlegem Girdle",
        "boss": "Infurnus (Magmatus)",
        "sample": "4/11",
        "type": "seen",
        "slot": "Waist",
        "itemType": "Mail",
        "requiredLevel": 13
      },
      {
        "name": "Flamefist Grips",
        "boss": "Infurnus (Magmatus)",
        "sample": "2/11",
        "type": "seen",
        "slot": "Hands",
        "itemType": "Leather",
        "requiredLevel": 13
      },
      {
        "name": "Staunch Hammer",
        "boss": "Infurnus (Magmatus)",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Willow Bracers",
        "boss": "Infurnus (Magmatus)",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Golemguard Chest",
        "boss": "Plunder",
        "sample": "8/11",
        "type": "seen",
        "slot": "Chest",
        "itemType": "Mail",
        "requiredLevel": 13
      },
      {
        "name": "Golemheart Stave",
        "boss": "Plunder",
        "sample": "1/11",
        "type": "seen",
        "slot": "Two-Hand",
        "itemType": "Staff",
        "requiredLevel": 13
      },
      {
        "name": "Treads of the Protector Golem",
        "boss": "Plunder",
        "sample": "2/11",
        "type": "seen",
        "slot": "Feet",
        "itemType": "Mail",
        "requiredLevel": 13
      },
      {
        "name": "Tigerseye",
        "boss": "Plunder",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Curved Dagger",
        "boss": "Plunder",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Pioneer Tunic",
        "boss": "Plunder",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Soldier's Wristguards",
        "boss": "Plunder",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Cadet Shield",
        "boss": "Plunder",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Direhammer Leggings",
        "boss": "Durgen Dirgehammer",
        "sample": "5/11",
        "type": "seen",
        "slot": "Legs",
        "itemType": "Leather",
        "requiredLevel": 13
      },
      {
        "name": "Robes of the Disgraced Thane",
        "boss": "Durgen Dirgehammer",
        "sample": "5/11",
        "type": "seen",
        "slot": "Chest",
        "itemType": "Cloth",
        "requiredLevel": 13
      },
      {
        "name": "Curved Dagger",
        "boss": "Durgen Dirgehammer",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Willow Gloves",
        "boss": "Durgen Dirgehammer",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Soldier's Gauntlets",
        "boss": "Durgen Dirgehammer",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Simple Robe",
        "boss": "Durgen Dirgehammer",
        "sample": "1/11",
        "type": "seen"
      },
      {
        "name": "Hunting Tunic",
        "boss": "",
        "sample": "3×",
        "type": "seen"
      },
      {
        "name": "Veteran Gloves",
        "boss": "",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Simple Branch",
        "boss": "",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Spellbinder Gloves",
        "boss": "",
        "sample": "1×",
        "type": "seen"
      },
      {
        "name": "Veteran Boots",
        "boss": "",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Recipe: Minor Magic Resistance Potion",
        "boss": "",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Durgen Dirgehammer's Head",
        "boss": "",
        "sample": "66×",
        "type": "seen"
      },
      {
        "name": "Dwarven Heirloom",
        "boss": "",
        "sample": "230×",
        "type": "seen"
      },
      {
        "name": "Short Stout",
        "boss": "",
        "sample": "10×",
        "type": "seen"
      },
      {
        "name": "Searing Gourd",
        "boss": "",
        "sample": "77×",
        "type": "seen"
      },
      {
        "name": "Dwarven Skull",
        "boss": "",
        "sample": "4×",
        "type": "seen"
      },
      {
        "name": "Ghastly Cloth",
        "boss": "",
        "sample": "4×",
        "type": "seen"
      },
      {
        "name": "Fading Echo",
        "boss": "",
        "sample": "11×",
        "type": "seen"
      },
      {
        "name": "Infantry Tunic",
        "boss": "Dark Enforcer (trash)",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Formula: Enchant Bracer - Minor Strength",
        "boss": "Tunnel Rat Digger (trash)",
        "sample": "4×",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "An Ancient Grudge",
        "level": 15,
        "faction": "Both",
        "npc": "Ghostly Attendant",
        "where": "Hall of Thanes",
        "goal": [
          "Faldrim Anvilmar'ı yen ve Ghostly Attendant'a dön.",
          "Defeat Faldrim Anvilmar and return to the Ghostly Attendant.",
          "Faldrim Anvilmar besiegen und zum Ghostly Attendant zurückkehren."
        ],
        "turnIn": "Ghostly Attendant"
      },
      {
        "name": "Important Heirlooms",
        "level": 15,
        "faction": "Both",
        "npc": "Thom Filch",
        "where": "Ironforge · 32.5, 44.7",
        "goal": [
          "8 Dwarven Heirloom topla.",
          "Collect 8 Dwarven Heirlooms.",
          "8 Dwarven Heirlooms sammeln."
        ],
        "turnIn": "Thom Filch"
      },
      {
        "name": "The Restless Dead",
        "level": 15,
        "faction": "Alliance",
        "npc": "Afadra Dunwall",
        "where": "Ironforge · 33.3, 47.9",
        "goal": [
          "15 Enraged Apparition, 10 Tormented Soul ve Anvilmar'ı yen.",
          "Defeat 15 Enraged Apparitions, 10 Tormented Souls and Anvilmar.",
          "15 Enraged Apparitions, 10 Tormented Souls und Anvilmar besiegen."
        ],
        "turnIn": "Afadra Dunwall"
      },
      {
        "name": "Old Ironforge Incursion",
        "level": 16,
        "faction": "Alliance",
        "npc": "Earthseer Farsen",
        "where": "Dun Morogh · 64.8, 58.4",
        "goal": [
          "Durgen'in başını King Magni'ye teslim et.",
          "Deliver Durgen's head to King Magni.",
          "Durgens Kopf bei König Magni abgeben."
        ],
        "turnIn": "King Magni Bronzebeard · Ironforge 39.3, 55.9"
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Icy Veins · Forever strategies",
        "https://www.icy-veins.com/wow-forever/hall-of-thanes-guide/"
      ],
      [
        "Method · Forever guide",
        "https://www.method.gg/wow-forever/dungeons/hall-of-thanes"
      ]
    ]
  },
  {
    "id": "ruins-of-lordaeron",
    "name": "Ruins of Lordaeron",
    "source": "https://foreverdb.net/dungeon/2999-ruins-of-lordaeron",
    "min": 15,
    "max": 22,
    "entry": null,
    "zone": "Tirisfal Glades",
    "coords": "63.3, 67.5",
    "flight": "Undercity (Horde)",
    "clear": "44 min · n=24",
    "totalQuests": 13,
    "classic": false,
    "note": [
      "Blizzard 15–20; istemci 15–22. Undercity üzerindeki avluya gir, sol taraftaki portalı bul. Alliance düşman bölgesinde dikkatli ilerlesin. 2 Kasım notlarına göre dungeon görevleri minimum 15; 6 Kasım Unending Torment düzeltmesi de bunu destekliyor. Captain nadir karşılaşmadır, Viktor isteğe bağlı dalga etkinliğidir.",
      "Blizzard 15–20; client 15–22. Find the portal on the left of the ruined courtyard above Undercity. Alliance should plan for hostile territory. Nov 2 notes set dungeon quests to minimum 15; Nov 6 fixes Unending Torment. Captain is a rare encounter; Viktor is an optional wave event.",
      "Blizzard 15–20; Client 15–22. Portal links im Hof oberhalb Undercity. Allianz sollte feindliches Gebiet einplanen. Laut 2. Nov. Quests ab Stufe 15, Unending Torment am 6. Nov. korrigiert. Captain selten, Viktor optionales Wellenereignis."
    ],
    "bosses": [
      {
        "name": "Witherfang",
        "wing": "",
        "abilities": "Leech Poison · spider adds",
        "tip": [
          "Devriye ile gelen örümcekleri önce temizle. Tank üzerindeki can emen zehri kaldır; mümkünse zehir temizleme görevi belirle.",
          "Kill accompanying spiders first. Remove the life-draining poison from the tank where possible.",
          "Begleitspinnen zuerst töten. Lebensentziehendes Gift am Tank möglichst entfernen."
        ]
      },
      {
        "name": "The Baron (The Butcher)",
        "wing": "",
        "abilities": "Skeleton guards · heavy melee",
        "tip": [
          "Muhafızları ayır veya önce öldür. Tankın canını yüksek tut; uygun stun ile baskıyı azalt. Horde için Abominable Head'i kontrol et.",
          "Control or kill the guards. Keep tank health high and use available stuns. Horde check for Abominable Head.",
          "Wachen kontrollieren oder töten. Tank hochheilen, Betäubungen nutzen. Horde auf Abominable Head achten."
        ]
      },
      {
        "name": "Lordaeron Captain",
        "wing": "",
        "abilities": "Rare encounter · community reports",
        "tip": [
          "Nadir karşılaşma; her koşuda bulunması garanti değil. Çevreyi temizle, tank hedefi sabit tutsun; özel yetenek dizisi doğrulanmadı.",
          "Rare encounter, not guaranteed each run. Clear nearby enemies and tank steadily; specific abilities are unverified.",
          "Seltener Gegner, nicht garantiert. Umgebung räumen und stabil tanken; Fähigkeiten nicht bestätigt."
        ]
      },
      {
        "name": "Viktor the Vile",
        "wing": "",
        "abilities": "Optional wave event",
        "tip": [
          "Lordamere Overlook yakınındaki etkileşimle başlayan dalgalardan önce can ve mana doldur. Ekleri kontrol et; son dalgada Viktor'a odaklan.",
          "Rest before triggering the event near Lordamere Overlook. Control waves; focus Viktor when he appears.",
          "Vor dem Ereignis nahe Lordamere Overlook regenerieren. Wellen kontrollieren, Viktor beim Erscheinen fokussieren."
        ]
      },
      {
        "name": "The Abandoned",
        "wing": "",
        "abilities": "Wave encounter",
        "tip": [
          "Market Street çevresini temizle. Dalga başlamadan mana doldur; yeni ekleri tankta topla ve kontrollü AoE kullan.",
          "Clear the Market Street area. Rest before waves; gather new adds on the tank and use controlled AoE.",
          "Market Street räumen. Vor Wellen regenerieren, Adds am Tank sammeln und kontrollierte AoE nutzen."
        ]
      },
      {
        "name": "Bjork",
        "wing": "",
        "abilities": "Mighty Blow · Anti-Magic Shield",
        "tip": [
          "Tank geri savrulmaya karşı duvara yakın dursun. Büyü DPS'i 3 saniyelik bağışıklıkta cooldown harcamasın; healer tank vuruşlarına hazırlansın.",
          "Tank against knockback; casters save cooldowns during the three-second immunity. Heal tank spikes.",
          "Tank gegen Rückstoß positionieren; Zauber-CDs während drei Sekunden Immunität sparen. Tankspitzen heilen."
        ]
      },
      {
        "name": "Rath'mael",
        "wing": "",
        "abilities": "Flamestrike · Fire Shield · ghouls",
        "tip": [
          "Flamestrike alanından çık, ek ghoulları önceliklendir. Tank Fire Shield hasarını takip etsin, healer grup hasarına hazırlansın.",
          "Leave Flamestrike, prioritize ghoul adds. Account for Fire Shield and heal party damage.",
          "Flamestrike meiden, Ghul-Adds priorisieren. Fire Shield beachten und Gruppenschaden heilen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Witherbite Bracers",
        "boss": "Witherfang",
        "sample": "12/27",
        "type": "seen"
      },
      {
        "name": "Segmented Spider Leg",
        "boss": "Witherfang",
        "sample": "8/27",
        "type": "seen"
      },
      {
        "name": "Atrophic Girdle",
        "boss": "Witherfang",
        "sample": "6/27",
        "type": "seen"
      },
      {
        "name": "Rotmender's Garb",
        "boss": "Witherfang",
        "sample": "2/27",
        "type": "seen"
      },
      {
        "name": "Rotmender's Gloves",
        "boss": "Witherfang",
        "sample": "2/27",
        "type": "seen"
      },
      {
        "name": "Rotmender's Sash",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Shadowgem",
        "boss": "Witherfang",
        "sample": "4/27",
        "type": "seen"
      },
      {
        "name": "Birchwood Maul",
        "boss": "Witherfang",
        "sample": "3/27",
        "type": "seen"
      },
      {
        "name": "Heavy Shortbow",
        "boss": "Witherfang",
        "sample": "2/27",
        "type": "seen"
      },
      {
        "name": "Willow Belt",
        "boss": "Witherfang",
        "sample": "2/27",
        "type": "seen"
      },
      {
        "name": "Malachite",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Tigerseye",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Dwarven Hatchet",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Curved Dagger",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Spellbinder Pants",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Hunting Pants",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Veteran Leggings",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Seer's Cuffs",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Merc Sword",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Staunch Hammer",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Willow Gloves",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Willow Cape",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Willow Bracers",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bard's Bracers",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bard's Boots",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Simple Britches",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Simple Blouse",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bandit Cloak",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Raider's Gauntlets",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Twin-bladed Axe",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Spellbinder Orb",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Simple Branch",
        "boss": "Witherfang",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bonerust Leggings",
        "boss": "Bjork",
        "sample": "11/27",
        "type": "seen"
      },
      {
        "name": "Tuskwrap Belt",
        "boss": "Bjork",
        "sample": "9/27",
        "type": "seen"
      },
      {
        "name": "Coldspire Staff",
        "boss": "Rath'mael",
        "sample": "10/28",
        "type": "seen"
      },
      {
        "name": "Hunting Gloves",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Seer's Boots",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Hunting Buckler",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Pattern: Hillman's Belt",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Pattern: Phoenix Pants",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Formula: Enchant Bracer - Minor Strength",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Formula: Enchant Weapon - Minor Beastslayer",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Formula: Enchant Bracer - Lesser Spirit",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Soldier's Leggings",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Bard's Gloves",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Bard's Buckler",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Raider's Cloak",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Scroll of Intellect",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Spellbinder Boots",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Spellbinder Bracers",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Red-speckled Mushroom",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Green Leather Bag",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Head of the Baron",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Bloodied Insignia",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Crest of Lordaeron",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Intact Limbs",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Highly Toxic Strain",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Abominable Head",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Calico Shoes",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Warped Leather Bracers",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Worn Mail Boots",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Simple Buckler",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Death Bindings",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Sergeant's Warhammer",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Corpse Chopper",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Rotmender's Treads",
        "boss": "",
        "sample": "",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "Abominable Creatures",
        "level": 21,
        "faction": "Unknown",
        "npc": "—",
        "where": "Ruins of Lordaeron",
        "goal": [
          "Head of the Baron'ı Captain Truman'a götür.",
          "Deliver Head of the Baron to Captain Truman.",
          "Head of the Baron zu Captain Truman bringen."
        ],
        "minLevel": 15,
        "turnIn": "Captain Truman"
      },
      {
        "name": "Unending Torment · 1",
        "level": 21,
        "faction": "Horde",
        "npc": "Abominable Head",
        "where": "The Baron drop",
        "goal": [
          "Başını Faranell'e götür.",
          "Deliver the Abominable Head to Faranell.",
          "Abominable Head zu Faranell bringen."
        ],
        "minLevel": 15,
        "turnIn": "Master Apothecary Faranell"
      },
      {
        "name": "Unending Torment · 2",
        "level": 21,
        "faction": "Horde",
        "npc": "Master Apothecary Faranell",
        "where": "Undercity · 48.7, 69.4",
        "goal": [
          "Başı Othmar'ın bedenine götür.",
          "Bring the head to Othmar's body.",
          "Kopf zu Othmars Körper bringen."
        ],
        "minLevel": 15,
        "turnIn": "Othmar"
      },
      {
        "name": "Unending Torment · 3",
        "level": 21,
        "faction": "Horde",
        "npc": "Master Apothecary Faranell",
        "where": "Undercity · 48.7, 69.4",
        "goal": [
          "Toxic Skullcap, Blisterweed ve Essence of Agony topla.",
          "Gather Toxic Skullcap, Blisterweed and Essence of Agony.",
          "Toxic Skullcap, Blisterweed und Essence of Agony sammeln."
        ],
        "minLevel": 15,
        "turnIn": "Master Apothecary Faranell"
      },
      {
        "name": "Unending Torment · 4",
        "level": 21,
        "faction": "Horde",
        "npc": "Master Apothecary Faranell",
        "where": "Undercity · 48.7, 69.4",
        "goal": [
          "Hissing Serum'u Othmar'ın üzerindeki düzeneğe uygula.",
          "Use the Hissing Serum in the apparatus above Othmar.",
          "Hissing Serum im Apparat über Othmar verwenden."
        ],
        "minLevel": 15,
        "turnIn": "Master Apothecary Faranell"
      },
      {
        "name": "A Frightened Request",
        "level": 22,
        "faction": "Horde",
        "npc": "Tabitha Heartweaver",
        "where": "Silverpine Forest · 44.5, 42.9",
        "goal": [
          "Edward Heartweaver'ın kayboluşunu araştır.",
          "Investigate Edward Heartweaver's disappearance.",
          "Edward Heartweavers Verschwinden untersuchen."
        ],
        "minLevel": 15
      },
      {
        "name": "Bloodied Insignia",
        "level": 22,
        "faction": "Alliance",
        "npc": "Bloodied Insignia",
        "where": "Item-start",
        "goal": [
          "10 Bloodied Insignia'yı General Marcus Jonathan'a götür.",
          "Deliver 10 Bloodied Insignias to General Marcus Jonathan.",
          "10 Bloodied Insignias zu General Marcus Jonathan bringen."
        ],
        "minLevel": 15,
        "turnIn": "General Marcus Jonathan · Stormwind"
      },
      {
        "name": "Crest of Lordaeron · Alliance",
        "level": 22,
        "faction": "Alliance",
        "npc": "Crest of Lordaeron",
        "where": "Item-start",
        "goal": [
          "Crest'i Lady Dena Kennedy'ye götür.",
          "Deliver the crest to Lady Dena Kennedy.",
          "Wappen zu Lady Dena Kennedy bringen."
        ],
        "minLevel": 15,
        "turnIn": "Lady Dena Kennedy · Stormwind"
      },
      {
        "name": "Crest of Lordaeron · Horde",
        "level": 22,
        "faction": "Horde",
        "npc": "Crest of Lordaeron",
        "where": "Item-start",
        "goal": [
          "Crest'i Oran Snakewrithe'a götür.",
          "Deliver the crest to Oran Snakewrithe.",
          "Wappen zu Oran Snakewrithe bringen."
        ],
        "minLevel": 15,
        "turnIn": "Oran Snakewrithe · Undercity"
      },
      {
        "name": "Light's Justice",
        "level": 22,
        "faction": "Horde",
        "npc": "Morbin Lightbane",
        "where": "Undercity · 57.9, 89.6",
        "goal": [
          "25 Intact Limbs topla.",
          "Collect 25 Intact Limbs.",
          "25 Intact Limbs sammeln."
        ],
        "minLevel": 15,
        "turnIn": "Morbin Lightbane"
      },
      {
        "name": "Remember That I Love You",
        "level": 22,
        "faction": "Alliance",
        "npc": "—",
        "where": "Item-start location unverified",
        "goal": [
          "Blood-Stained Letter'ı Nightingale'e götür.",
          "Deliver Blood-Stained Letter to Nightingale.",
          "Blood-Stained Letter zu Nightingale bringen."
        ],
        "minLevel": 15,
        "turnIn": "Orphan Matron Nightingale · Stormwind"
      },
      {
        "name": "The New Plague",
        "level": 22,
        "faction": "Unknown",
        "npc": "Theodore Griffs",
        "where": "Undercity · 46.6, 71.7",
        "goal": [
          "Witherfang'dan Highly Toxic Strain al.",
          "Obtain Highly Toxic Strain from Witherfang.",
          "Highly Toxic Strain von Witherfang beschaffen."
        ],
        "minLevel": 15,
        "turnIn": "Theodore Griffs"
      },
      {
        "name": "The Wrath of Rath'mael",
        "level": 22,
        "faction": "Horde",
        "npc": "Deathguard Kristof",
        "where": "Tirisfal Glades · 65.3, 60.2",
        "goal": [
          "Rath'mael'i yen.",
          "Defeat Rath'mael.",
          "Rath'mael besiegen."
        ],
        "minLevel": 15,
        "turnIn": "Deathguard Kristof"
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Icy Veins · Forever strategies",
        "https://www.icy-veins.com/wow-forever/ruins-of-lordaeron-guide/"
      ],
      [
        "Mobalytics · Forever route",
        "https://mobalytics.gg/wow-forever/dungeons/ruins-of-lordaeron-dungeon-guide"
      ],
      [
        "Warcraft Forever Wiki · encounter names",
        "https://wowfwiki.com/wiki/Ruins_of_Lordaeron"
      ]
    ]
  },
  {
    "id": "stockade",
    "name": "Stormwind Stockade",
    "source": "https://foreverdb.net/dungeon/34-stormwind-stockade",
    "min": 24,
    "max": 32,
    "entry": 15,
    "zone": "Stormwind City",
    "coords": "50.4, 66.2",
    "flight": "Stormwind (Alliance)",
    "clear": "31 min · n=9",
    "totalQuests": 6,
    "classic": true,
    "note": [
      "Mage Quarter yakınındaki kanal girişine git; alternatif harita koordinatı Elwynn Forest 19.8, 35.5. Alliance görevlerini önceden topla. Hücreleri tek tek çek, kaçan Defias ve Fear nedeniyle zincir pull yapma. Kaynağın eski beta level cap uyarısı güncel erişim bilgisi olarak kullanılmadı.",
      "Enter near the Mage Quarter canal; alternate map coordinates Elwynn Forest 19.8, 35.5. Collect Alliance quests first. Pull cells individually and prevent runner/fear chain pulls. Old beta-cap warning is not treated as current access status.",
      "Eingang am Kanal nahe Mage Quarter; alternative Kartenkoordinaten Elwynn Forest 19.8, 35.5. Allianz-Quests vorher sammeln. Zellen einzeln ziehen und Kettenpulls durch Flucht/Fear vermeiden. Alte Beta-Levelgrenze nicht als aktuell übernommen."
    ],
    "bosses": [
      {
        "name": "Targorr the Dread",
        "wing": "",
        "abilities": "Dual Wield · Enrage",
        "tip": [
          "Önce hücre çevresini temizle. %30 altında Enrage için tank savunması ve healer mana rezervi hazır olsun.",
          "Clear the cell first. Prepare tank defensives and healing for Enrage below 30%.",
          "Zelle räumen. Tank-CDs und Heilung für Enrage unter 30% bereithalten."
        ]
      },
      {
        "name": "Kam Deepfury",
        "wing": "",
        "abilities": "Heavy melee · nearby inmates",
        "tip": [
          "Tank Kam'ı temiz koridora çekip sabit tutsun; ek mahkûmların katılmasını önle. Yakın dövüş hasarına karşı tankı destekle.",
          "Pull Kam into a cleared corridor, prevent extra inmates joining, and heal through melee damage.",
          "Kam in geräumten Korridor ziehen, weitere Insassen vermeiden und Nahkampfschaden heilen."
        ]
      },
      {
        "name": "Hamhock",
        "wing": "",
        "abilities": "Chain Lightning · Bloodlust",
        "tip": [
          "Chain Lightning'i kes, birbirinden aralıklı dur. Bloodlust sırasında tankın hasarı artar; boss'a odaklan.",
          "Interrupt Chain Lightning and spread. Focus Hamhock; tank takes heavier damage during Bloodlust.",
          "Chain Lightning unterbrechen und verteilen. Hamhock fokussieren; mehr Tankschaden bei Bloodlust."
        ]
      },
      {
        "name": "Dextren Ward",
        "wing": "",
        "abilities": "Intimidating Shout · Strike",
        "tip": [
          "Boss'u boş alana çek, Fear ile ek pull olmasın. Fear Ward veya Tremor Totem varsa kullan; ranged hasarı sürdürsün.",
          "Fight in cleared space to avoid fear pulls. Use Fear Ward or Tremor Totem where available; ranged keep attacking.",
          "Im geräumten Bereich kämpfen. Fear Ward oder Tremor Totem nutzen; Fernkämpfer weiter angreifen."
        ]
      },
      {
        "name": "Bazil Thredd",
        "wing": "",
        "abilities": "Melee · close-range control",
        "tip": [
          "Oda ve bitişik hücreleri temizle. Tank boss'u gruptan ayrı tutup kontrol etkisi sonrası threat'i yeniden kursun; DPS kontrollü hasar versin.",
          "Clear nearby cells. Tank away from the group and recover threat after control effects; keep damage focused.",
          "Nachbarzellen räumen. Boss getrennt tanken, nach Kontrolleffekten Bedrohung sichern; Schaden bündeln."
        ]
      }
    ],
    "loot": [
      {
        "name": "Blackrock Harness",
        "boss": "Targorr the Dread",
        "sample": "10/20",
        "type": "seen",
        "slot": "Chest",
        "itemType": "Leather",
        "requiredLevel": 21
      },
      {
        "name": "Executioner Mantle",
        "boss": "Targorr the Dread",
        "sample": "5/20",
        "type": "seen",
        "slot": "Shoulder",
        "itemType": "Leather",
        "requiredLevel": 21
      },
      {
        "name": "Dark Horde Band",
        "boss": "Targorr the Dread",
        "sample": "5/20",
        "type": "seen",
        "slot": "Finger",
        "itemType": "Accessory",
        "requiredLevel": 21
      },
      {
        "name": "Defias Renegade Ring",
        "boss": "Targorr the Dread",
        "sample": "4/20",
        "type": "seen",
        "slot": "Finger",
        "itemType": "Accessory",
        "requiredLevel": 21
      },
      {
        "name": "Plans: Guard's Chain Leggings",
        "boss": "Targorr the Dread",
        "sample": "2/20",
        "type": "seen"
      },
      {
        "name": "Plans: Crusader's Chain Leggings",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Pattern: Defender's Leather Pants",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Sealed Journeyman's Writ",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Azora's Will",
        "boss": "Targorr the Dread",
        "sample": "2/20",
        "type": "seen"
      },
      {
        "name": "Battering Hammer",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Plans: Mighty Iron Hammer",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Shimmering Trousers",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Shimmering Sash",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Fortified Boots",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Fortified Bracers",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Demon Band",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Red Wool Bandana",
        "boss": "Targorr the Dread",
        "sample": "5/20",
        "type": "seen"
      },
      {
        "name": "Head of Targorr",
        "boss": "Targorr the Dread",
        "sample": "5/20",
        "type": "seen"
      },
      {
        "name": "Wool Cloth",
        "boss": "Targorr the Dread",
        "sample": "4/20",
        "type": "seen"
      },
      {
        "name": "Linen Cloth",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Silk Cloth",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Warped Blade",
        "boss": "Targorr the Dread",
        "sample": "2/20",
        "type": "seen"
      },
      {
        "name": "Brocade Shoes",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Cedar Walking Stick",
        "boss": "Targorr the Dread",
        "sample": "1/20",
        "type": "seen"
      },
      {
        "name": "Bridgebreaker Bindings",
        "boss": "Kam Deepfury",
        "sample": "9/17",
        "type": "seen",
        "slot": "Wrist",
        "itemType": "Cloth",
        "requiredLevel": 24
      },
      {
        "name": "Kam's Walking Stick",
        "boss": "Kam Deepfury",
        "sample": "5/17",
        "type": "seen",
        "slot": "Two-Hand",
        "itemType": "Staff",
        "requiredLevel": 24
      },
      {
        "name": "Demolition Girdle",
        "boss": "Kam Deepfury",
        "sample": "3/17",
        "type": "seen",
        "slot": "Waist",
        "itemType": "Leather",
        "requiredLevel": 24
      },
      {
        "name": "Pattern: Filigreed Flame Circlet",
        "boss": "Kam Deepfury",
        "sample": "2/17",
        "type": "seen"
      },
      {
        "name": "Sharpened Cutlery",
        "boss": "Kam Deepfury",
        "sample": "1/17",
        "type": "seen"
      },
      {
        "name": "Silver-thread Cloak",
        "boss": "Kam Deepfury",
        "sample": "2/17",
        "type": "seen"
      },
      {
        "name": "Waylaid Crate: Journeyman Parts",
        "boss": "Kam Deepfury",
        "sample": "2/17",
        "type": "seen"
      },
      {
        "name": "Moss Agate",
        "boss": "Kam Deepfury",
        "sample": "1/17",
        "type": "seen"
      },
      {
        "name": "Repurposed Rack",
        "boss": "Hamhock",
        "sample": "15/28",
        "type": "seen"
      },
      {
        "name": "Hamhock's Cleaver",
        "boss": "Hamhock",
        "sample": "8/28",
        "type": "seen"
      },
      {
        "name": "Ogre Grips",
        "boss": "Hamhock",
        "sample": "5/28",
        "type": "seen"
      },
      {
        "name": "Defias Renegade Ring",
        "boss": "Hamhock",
        "sample": "1/28",
        "type": "seen"
      },
      {
        "name": "Pattern: Totemic Leather Helm",
        "boss": "Hamhock",
        "sample": "1/28",
        "type": "seen"
      },
      {
        "name": "Battleforge Shoulderguards",
        "boss": "Hamhock",
        "sample": "2/28",
        "type": "seen"
      },
      {
        "name": "Chrome Ring",
        "boss": "Hamhock",
        "sample": "2/28",
        "type": "seen"
      },
      {
        "name": "Battlesmasher",
        "boss": "Hamhock",
        "sample": "2/28",
        "type": "seen"
      },
      {
        "name": "Pattern: Gray Woolen Robe",
        "boss": "Hamhock",
        "sample": "1/28",
        "type": "seen"
      },
      {
        "name": "Lambent Scale Bracers",
        "boss": "Hamhock",
        "sample": "1/28",
        "type": "seen"
      },
      {
        "name": "Plans: Veteran's Chain Helm",
        "boss": "Hamhock",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Forest Leather Boots",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bright Pants",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bright Bracers",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Hand of Dextren Ward",
        "boss": "Dextren Ward",
        "sample": "8/27",
        "type": "seen"
      },
      {
        "name": "Red Wool Bandana",
        "boss": "Dextren Ward",
        "sample": "8/27",
        "type": "seen"
      },
      {
        "name": "Wool Cloth",
        "boss": "Dextren Ward",
        "sample": "7/27",
        "type": "seen"
      },
      {
        "name": "Linen Cloth",
        "boss": "Dextren Ward",
        "sample": "3/27",
        "type": "seen"
      },
      {
        "name": "Silk Cloth",
        "boss": "Dextren Ward",
        "sample": "3/27",
        "type": "seen"
      },
      {
        "name": "Healing Potion",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Melon Juice",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Linked Chain Cloak",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Brocade Gloves",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Gouging Pick",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Box Shield",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Hunting Knife",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Decapitating Sword",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Defender Boots",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Defender Leggings",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Scouting Tunic",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Bandit Jerkin",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Superior Cloak",
        "boss": "Dextren Ward",
        "sample": "1/27",
        "type": "seen"
      },
      {
        "name": "Wooden Maul",
        "boss": "Bazil Thredd",
        "sample": "1/16",
        "type": "seen"
      },
      {
        "name": "Warped Blade",
        "boss": "Bazil Thredd",
        "sample": "1/16",
        "type": "seen"
      },
      {
        "name": "Bludgeoning Cudgel",
        "boss": "Bazil Thredd",
        "sample": "1/16",
        "type": "seen"
      },
      {
        "name": "Shiny War Axe",
        "boss": "Bazil Thredd",
        "sample": "1/16",
        "type": "seen"
      },
      {
        "name": "Box Shield",
        "boss": "Bazil Thredd",
        "sample": "1/16",
        "type": "seen"
      },
      {
        "name": "Hunting Knife",
        "boss": "Bazil Thredd",
        "sample": "1/16",
        "type": "seen"
      },
      {
        "name": "Black Velvet Robes",
        "boss": "Defias Prisoner (trash)",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Forest Leather Bracers",
        "boss": "Defias Prisoner (trash)",
        "sample": "5×",
        "type": "seen"
      },
      {
        "name": "Lambent Scale Cloak",
        "boss": "Defias Prisoner (trash)",
        "sample": "5×",
        "type": "seen"
      },
      {
        "name": "Precision Bow",
        "boss": "Defias Prisoner (trash)",
        "sample": "8×",
        "type": "seen"
      },
      {
        "name": "Pattern: Spider Silk Slippers",
        "boss": "Defias Prisoner (trash)",
        "sample": "2×",
        "type": "seen"
      },
      {
        "name": "Red Wool Cloak",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Emblazoned Cloak",
        "boss": "",
        "sample": "4×",
        "type": "seen"
      },
      {
        "name": "Shimmering Boots",
        "boss": "",
        "sample": "2×",
        "type": "seen"
      }
    ],
    "quests": [
      {
        "name": "What Comes Around...",
        "level": 25,
        "faction": "Alliance",
        "npc": "Guard Berton",
        "where": "Lakeshire · 21.3, 46.7",
        "goal": [
          "Targorr'un başını getir.",
          "Bring Targorr's head.",
          "Targorrs Kopf bringen."
        ],
        "minLevel": 22,
        "turnIn": "Guard Berton"
      },
      {
        "name": "Crime and Punishment",
        "level": 26,
        "faction": "Alliance",
        "npc": "Councilman Millstipe",
        "where": "Darkshire · 72.0, 47.7",
        "goal": [
          "Hand of Dextren Ward'ı getir.",
          "Recover Hand of Dextren Ward.",
          "Hand of Dextren Ward beschaffen."
        ],
        "minLevel": 22,
        "turnIn": "Councilman Millstipe"
      },
      {
        "name": "Quell the Uprising",
        "level": 26,
        "faction": "Alliance",
        "npc": "Warden Thelwater",
        "where": "Stormwind City · 51.6, 69.4",
        "goal": [
          "10 Defias Prisoner, 8 Convict, 8 Insurgent öldür.",
          "Defeat 10 Prisoners, 8 Convicts and 8 Insurgents.",
          "10 Prisoners, 8 Convicts und 8 Insurgents besiegen."
        ],
        "minLevel": 22,
        "turnIn": "Warden Thelwater"
      },
      {
        "name": "The Color of Blood",
        "level": 26,
        "faction": "Alliance",
        "npc": "Nikova Raskol",
        "where": "Stormwind City · 73.5, 60.4",
        "goal": [
          "10 Red Wool Bandana topla.",
          "Collect 10 Red Wool Bandanas.",
          "10 Red Wool Bandanas sammeln."
        ],
        "minLevel": 22,
        "turnIn": "Nikova Raskol"
      },
      {
        "name": "The Fury Runs Deep",
        "level": 27,
        "faction": "Alliance",
        "npc": "Motley Garmason",
        "where": "Wetlands · 49.7, 18.3",
        "goal": [
          "Önce The Dark Iron War; Kam Deepfury'nin başını getir.",
          "Complete The Dark Iron War first; bring Kam Deepfury's head.",
          "Zuerst The Dark Iron War abschließen; Kam Deepfurys Kopf bringen."
        ],
        "minLevel": 22,
        "turnIn": "Motley Garmason"
      },
      {
        "name": "The Stockade Riots",
        "level": 29,
        "faction": "Alliance",
        "npc": "Warden Thelwater",
        "where": "Stormwind City · 51.6, 69.4",
        "goal": [
          "Bazil Thredd ön görevinden sonra başını teslim et.",
          "After the Bazil Thredd prerequisite, return his head.",
          "Nach der Vorquest Bazil Thredd seinen Kopf abgeben."
        ],
        "minLevel": 16,
        "turnIn": "Warden Thelwater"
      }
    ],
    "extra": [
      "What Comes Around... — Lucine Longsword / Hardened Root Staff",
      "Crime and Punishment — Ambassador's Boots / Darkshire Mail Leggings",
      "The Fury Runs Deep — Belt of Vindication / Headbasher"
    ]
  }
];
export function getDungeonDetail(id:string){return dungeonDetails.find(d=>d.id===(id.startsWith("sm-")?"scarlet-monastery":id))}
export function dungeonWing(id:string){return ({"sm-graveyard":"Graveyard","sm-library":"Library","sm-armory":"Armory","sm-cathedral":"Cathedral"} as Record<string,string>)[id]??""}
