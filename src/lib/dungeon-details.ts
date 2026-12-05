// Selected factual records from indexed ForeverDB pages and its dungeon overview, checked 2026-12-05.
// Counts and samples belong to the retrieved snapshots, not live synchronization.
// Strategy notes are explicitly Classic reference or editorial preparation advice.
export type LocalText=readonly [string,string,string];
export type DungeonDetail={id:string;name:string;source:string;alternate?:string;min:number;max:number;entry:number|null;zone:string;coords:string;flight:string;clear:string|null;totalQuests:number;classic:boolean;note:LocalText;bosses:{name:string;wing:string;tip:LocalText|null;abilities?:string}[];loot:{name:string;boss:string;sample:string;type:string}[];quests:{name:string;level:number;faction:string;npc:string;where:string;goal:LocalText}[];extra:string[];strategySources?:[string,string][]};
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
  }
];
export function getDungeonDetail(id:string){return dungeonDetails.find(d=>d.id===(id.startsWith("sm-")?"scarlet-monastery":id))}
export function dungeonWing(id:string){return ({"sm-graveyard":"Graveyard","sm-library":"Library","sm-armory":"Armory","sm-cathedral":"Cathedral"} as Record<string,string>)[id]??""}
