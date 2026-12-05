// Selected factual records from indexed ForeverDB pages and its dungeon overview, checked 2026-12-05.
// Counts and samples belong to the retrieved snapshots, not live synchronization.
// Strategy notes are explicitly Classic reference or editorial preparation advice.
export type LocalText=readonly [string,string,string];
export type DungeonDetail={id:string;name:string;source:string;alternate?:string;min:number;max:number;entry:number|null;zone:string;coords:string;flight:string;clear:string|null;totalQuests:number;classic:boolean;note:LocalText;bosses:{name:string;wing:string;tip:LocalText|null}[];loot:{name:string;boss:string;sample:string;type:string}[];quests:{name:string;level:number;faction:string;npc:string;where:string;goal:LocalText}[];extra:string[]};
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
          "Classic referansı: tank üzerindeki lightning hasarına hazırlan.",
          "Classic reference: prepare for lightning damage on the tank.",
          "Classic-Referenz: Blitzschaden am Tank einplanen."
        ]
      },
      {
        "name": "Aggem Thorncurse",
        "wing": "",
        "tip": null
      },
      {
        "name": "Death Speaker Jargba",
        "wing": "",
        "tip": null
      },
      {
        "name": "Overlord Ramtusk",
        "wing": "",
        "tip": null
      },
      {
        "name": "Agathelos the Raging",
        "wing": "",
        "tip": null
      },
      {
        "name": "Charlga Razorflank",
        "wing": "",
        "tip": [
          "Classic: Chain Bolt için dağıl; Purity sırasında cooldown harcama, Renew ve ek düşmanları kontrol et.",
          "Classic: spread for Chain Bolt, save cooldowns during Purity, control Renew and adds.",
          "Classic: bei Chain Bolt verteilen, während Purity keine Cooldowns verschwenden, Renew und Adds kontrollieren."
        ]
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
        "tip": null
      },
      {
        "name": "Bloodmage Thalnos",
        "wing": "Graveyard",
        "tip": null
      },
      {
        "name": "Houndmaster Loksey",
        "wing": "Library",
        "tip": null
      },
      {
        "name": "Arcanist Doan",
        "wing": "Library",
        "tip": null
      },
      {
        "name": "Herod",
        "wing": "Armory",
        "tip": null
      },
      {
        "name": "High Inquisitor Fairbanks",
        "wing": "Cathedral",
        "tip": null
      },
      {
        "name": "High Inquisitor Whitemane",
        "wing": "Cathedral",
        "tip": null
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
        "tip": null
      },
      {
        "name": "Shadetooth",
        "wing": "",
        "tip": null
      },
      {
        "name": "Highland Horror",
        "wing": "",
        "tip": null
      },
      {
        "name": "Relic Guardian",
        "wing": "",
        "tip": null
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
          "Classic: Soul Drain sırasında tankı destekle; mümkünse magic debuff temizle. Köpek grubunu ayrı çek.",
          "Classic: support the tank during Soul Drain; dispel magic if available. Pull the dogs separately.",
          "Classic: Tank bei Soul Drain unterstützen, Magie bannen wenn möglich. Hunde separat ziehen."
        ]
      },
      {
        "name": "Razorclaw the Butcher",
        "wing": "",
        "tip": null
      },
      {
        "name": "Baron Silverlaine",
        "wing": "",
        "tip": null
      },
      {
        "name": "Commander Springvale",
        "wing": "",
        "tip": null
      },
      {
        "name": "Odo the Blindwatcher",
        "wing": "",
        "tip": null
      },
      {
        "name": "Fenrus the Devourer",
        "wing": "",
        "tip": null
      },
      {
        "name": "Wolf Master Nandos",
        "wing": "",
        "tip": null
      },
      {
        "name": "Archmage Arugal",
        "wing": "",
        "tip": null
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
    "extra": []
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
        "tip": null
      },
      {
        "name": "Lady Sarevess",
        "wing": "",
        "tip": null
      },
      {
        "name": "Geilhast",
        "wing": "",
        "tip": null
      },
      {
        "name": "Lorgus Jett",
        "wing": "",
        "tip": null
      },
      {
        "name": "Old Serra'kis",
        "wing": "",
        "tip": null
      },
      {
        "name": "Twilight Lord Kelris",
        "wing": "",
        "tip": null
      },
      {
        "name": "Aku'mai",
        "wing": "",
        "tip": null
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
    ]
  }
];
export function getDungeonDetail(id:string){return dungeonDetails.find(d=>d.id===(id.startsWith("sm-")?"scarlet-monastery":id))}
export function dungeonWing(id:string){return ({"sm-graveyard":"Graveyard","sm-library":"Library","sm-armory":"Armory","sm-cathedral":"Cathedral"} as Record<string,string>)[id]??""}
