"use client";
import {useState} from "react";
import type {Locale} from "@/lib/i18n";
type Guide={mode:string;sources:{name:string;author:string;url:string;focus:string[]}[];sections:{title:string[];rows:{label:string[];values:string[]}[]}[];note:string[]};
const guides:Record<string,Guide>={
  "spiritborn-stinger-leveling-s16": {
    "mode": "leveling",
    "sources": [
      {
        "name": "Mobalytics",
        "author": "Imortilize",
        "url": "https://mobalytics.gg/diablo-4/builds/spiritborn-stinger-leveling-build-guide",
        "focus": [
          "Hız ve saldırı temposu",
          "Speed and attack tempo",
          "Tempo und Angriffe"
        ]
      },
      {
        "name": "D4Guides",
        "author": "Chrix",
        "url": "https://d4guides.gg/en/build/spiritborn-stinger-leveling",
        "focus": [
          "Keşif ve kontrol",
          "Exploration and control",
          "Erkundung und Kontrolle"
        ]
      }
    ],
    "sections": [
      {
        "title": [
          "Skill & Spirit Hall",
          "Skill & Spirit Hall",
          "Skills & Spirit Hall"
        ],
        "rows": [
          {
            "label": [
              "Basic Skill",
              "Basic skill",
              "Basisfertigkeit"
            ],
            "values": [
              "Withering Fist",
              "Thrash"
            ]
          },
          {
            "label": [
              "Spirit Hall",
              "Spirit Hall",
              "Spirit Hall"
            ],
            "values": [
              "Eagle / Jaguar",
              "Centipede"
            ]
          },
          {
            "label": [
              "Ana yetenek",
              "Core skill",
              "Hauptfertigkeit"
            ],
            "values": [
              "Stinger",
              "Stinger"
            ]
          }
        ]
      },
      {
        "title": [
          "Ekipman & Unique",
          "Gear & Uniques",
          "Ausrüstung & Uniques"
        ],
        "rows": [
          {
            "label": [
              "İsteğe bağlı hedef",
              "Optional target",
              "Optionales Ziel"
            ],
            "values": [
              "Rod of Kepeleke / Ring of the Midnight Sun",
              "—"
            ]
          },
          {
            "label": [
              "Talisman",
              "Talisman",
              "Talisman"
            ],
            "values": [
              "Practiced Technique",
              "Practiced Technique"
            ]
          }
        ]
      },
      {
        "title": [
          "Mercenary",
          "Mercenaries",
          "Söldner"
        ],
        "rows": [
          {
            "label": [
              "Primary",
              "Primary",
              "Hauptsöldner"
            ],
            "values": [
              "Varyana",
              "Subo"
            ]
          },
          {
            "label": [
              "Reinforcement",
              "Reinforcement",
              "Verstärkung"
            ],
            "values": [
              "Raheir",
              "Aldkin"
            ]
          },
          {
            "label": [
              "Tetiklenme",
              "Trigger",
              "Auslöser"
            ],
            "values": [
              "Injured",
              "Skill Cast"
            ]
          }
        ]
      },
      {
        "title": [
          "Rune",
          "Runes",
          "Runen"
        ],
        "rows": [
          {
            "label": [
              "İlk seçenek",
              "First option",
              "Erste Option"
            ],
            "values": [
              "Cir + Qua",
              "Poc + Qua"
            ]
          },
          {
            "label": [
              "İkinci seçenek",
              "Second option",
              "Zweite Option"
            ],
            "values": [
              "Moni + Tzic",
              "Cir + Ceh"
            ]
          },
          {
            "label": [
              "Ek alternatif",
              "Additional option",
              "Weitere Option"
            ],
            "values": [
              "Cir + Kry",
              "—"
            ]
          }
        ]
      }
    ],
    "note": [
      "D4Guides açıklama metni esas alındı; planner doğrulanmadı.",
      "D4Guides follows the written guide; planner not verified.",
      "D4Guides nach Guide-Text; Planner nicht verifiziert."
    ]
  },
  "barbarian-whirlwind-leveling-s16": {
    "mode": "leveling",
    "sources": [
      {
        "name": "Mobalytics",
        "author": "Cliptis",
        "url": "https://mobalytics.gg/diablo-4/builds/barbarian-whirlwind-leveling-barb",
        "focus": [
          "Silah değişimi ve Tornado",
          "Weapon swaps and Tornado",
          "Waffenwechsel und Tornado"
        ]
      },
      {
        "name": "D4Guides",
        "author": "Chrix",
        "url": "https://d4guides.gg/en/build/barbarian-whirlwind-leveling",
        "focus": [
          "Fury ve Fortify",
          "Fury and Fortify",
          "Fury und Fortify"
        ]
      }
    ],
    "sections": [
      {
        "title": [
          "Skill & Class",
          "Skill & Class",
          "Skills & Klasse"
        ],
        "rows": [
          {
            "label": [
              "Basic Skill",
              "Basic skill",
              "Basisfertigkeit"
            ],
            "values": [
              "Lunging Strike",
              "Lunging Strike"
            ]
          },
          {
            "label": [
              "Ana yetenek",
              "Core skill",
              "Hauptfertigkeit"
            ],
            "values": [
              "Whirlwind: Tornado",
              "Whirlwind: Tornado"
            ]
          },
          {
            "label": [
              "Silah",
              "Weapon",
              "Waffe"
            ],
            "values": [
              "Two-Handed Mace",
              "Two-Handed Bludgeoning"
            ]
          }
        ]
      },
      {
        "title": [
          "Ekipman & Unique",
          "Gear & Uniques",
          "Ausrüstung & Uniques"
        ],
        "rows": [
          {
            "label": [
              "Temel gereksinim",
              "Core requirement",
              "Grundvoraussetzung"
            ],
            "values": [
              "Aspect of Channeling",
              "Aspect of Channeling"
            ]
          },
          {
            "label": [
              "Odak",
              "Focus",
              "Fokus"
            ],
            "values": [
              "Aspect of Furious Impulse",
              "Bold Chieftain's Aspect"
            ]
          },
          {
            "label": [
              "Talisman",
              "Talisman",
              "Talisman"
            ],
            "values": [
              "Practiced Technique",
              "Practiced Technique"
            ]
          },
          {
            "label": [
              "Farklı silah Aspect’i",
              "Different weapon aspect",
              "Alternativer Waffenaspekt"
            ],
            "values": [
              "Aspect of Limitless Rage",
              "Accelerating Aspect"
            ]
          },
          {
            "label": [
              "Unique hedefleri (70+)",
              "Unique targets (70+)",
              "Unique-Ziele (70+)"
            ],
            "values": [
              "Gohr's Devastating Grips / Tibault's Will",
              "Gohr's Devastating Grips / Tuskhelm"
            ]
          }
        ]
      },
      {
        "title": [
          "Mercenary",
          "Mercenaries",
          "Söldner"
        ],
        "rows": [
          {
            "label": [
              "Primary",
              "Primary",
              "Hauptsöldner"
            ],
            "values": [
              "—",
              "Subo"
            ]
          },
          {
            "label": [
              "Reinforcement",
              "Reinforcement",
              "Verstärkung"
            ],
            "values": [
              "—",
              "Varyana – Bloodthirst"
            ]
          },
          {
            "label": [
              "Tetiklenme",
              "Trigger",
              "Auslöser"
            ],
            "values": [
              "—",
              "Whirlwind"
            ]
          }
        ]
      },
      {
        "title": [
          "Rune",
          "Runes",
          "Runen"
        ],
        "rows": [
          {
            "label": [
              "İlk seçenek",
              "First option",
              "Erste Option"
            ],
            "values": [
              "—",
              "Poc + Qua"
            ]
          },
          {
            "label": [
              "İkinci seçenek",
              "Second option",
              "Zweite Option"
            ],
            "values": [
              "—",
              "Cir + Gar"
            ]
          },
          {
            "label": [
              "Amaç",
              "Purpose",
              "Zweck"
            ],
            "values": [
              "—",
              "Movement Speed / Critical Strike Chance"
            ]
          }
        ]
      },
      {
        "title": [
          "Gelişim & Rotasyon",
          "Progression & Rotation",
          "Fortschritt & Rotation"
        ],
        "rows": [
          {
            "label": [
              "Tornado açılımı / tam kurulum",
              "Tornado unlock / full setup",
              "Tornado / kompletter Build"
            ],
            "values": [
              "15",
              "25 (full setup)"
            ]
          },
          {
            "label": [
              "Rotasyon",
              "Rotation",
              "Rotation"
            ],
            "values": [
              "Leap → Lunging Strike → Whirlwind",
              "Lunging Strike → Rallying Cry → Whirlwind"
            ]
          },
          {
            "label": [
              "Geçiş",
              "Transition",
              "Übergang"
            ],
            "values": [
              "Whirlwind Endgame",
              "Whirlwind Endgame"
            ]
          }
        ]
      },
      {
        "title": [
          "Paragon",
          "Paragon",
          "Paragon"
        ],
        "rows": [
          {
            "label": [
              "Board hedefleri",
              "Board targets",
              "Tafelziele"
            ],
            "values": [
              "—",
              "Weapons Master / Force of Nature / Warbringer / Flawless Technique"
            ]
          },
          {
            "label": [
              "Glyph",
              "Glyph",
              "Glyphe"
            ],
            "values": [
              "—",
              "Challenger / Brawl"
            ]
          }
        ]
      }
    ],
    "note": [
      "15. seviye Tornado açılımı, 25. seviye tam kurulum hedefidir. D4Guides Mercenary için açıklama metni esas alındı. Rune önerileri D4Guides varyantına aittir; başlangıçta zorunlu Unique yok.",
      "Level 15 unlocks Tornado; level 25 is the full setup. D4Guides mercenaries follow the written guide. Its rune pairs are variant-specific; no mandatory starting Unique.",
      "Stufe 15 schaltet Tornado frei; Stufe 25 kompletter Build. Söldner nach Guide-Text. Runen gehören zur D4Guides-Variante; kein Pflicht-Unique."
    ]
  },
  "barbarian-whirlwind-endgame-s16": {
    "mode": "endgame",
    "sources": [
      {
        "name": "Mobalytics",
        "author": "Cliptis",
        "url": "https://mobalytics.gg/diablo-4/builds/barbarian-whirl-wind-barb",
        "focus": [
          "Selig ve Fury savunması",
          "Selig and Fury defense",
          "Selig und Fury-Verteidigung"
        ]
      },
      {
        "name": "D4Guides",
        "author": "Chrix",
        "url": "https://d4guides.gg/en/build/barbarian-whirlwind",
        "focus": [
          "Set ve Fortify alternatifi",
          "Set and Fortify alternative",
          "Set- und Fortify-Alternative"
        ]
      }
    ],
    "sections": [
      {
        "title": [
          "Skill & Class",
          "Skill & Class",
          "Skills & Klasse"
        ],
        "rows": [
          {
            "label": [
              "Ana yetenek",
              "Core skill",
              "Hauptfertigkeit"
            ],
            "values": [
              "Whirlwind: Tornado",
              "Whirlwind: Tornado"
            ]
          },
          {
            "label": [
              "Savunma",
              "Defense",
              "Defensive"
            ],
            "values": [
              "Challenging Shout / Leap",
              "Iron Skin / Challenging Shout"
            ]
          },
          {
            "label": [
              "Silah",
              "Weapon",
              "Waffe"
            ],
            "values": [
              "Two-Handed Mace",
              "Two-Handed Bludgeoning"
            ]
          }
        ]
      },
      {
        "title": [
          "Ekipman & Unique",
          "Gear & Uniques",
          "Ausrüstung & Uniques"
        ],
        "rows": [
          {
            "label": [
              "Temel gereksinim",
              "Core requirement",
              "Grundvoraussetzung"
            ],
            "values": [
              "Melted Heart of Selig + Endurant Faith",
              "Gohr's Devastating Grips / Fury sustain"
            ]
          },
          {
            "label": [
              "İsteğe bağlı hedef",
              "Optional target",
              "Optionales Ziel"
            ],
            "values": [
              "Ramaladni's Magnum Opus",
              "Tuskhelm / Tibault's Will / Ramaladni"
            ]
          },
          {
            "label": [
              "Talisman",
              "Talisman",
              "Talisman"
            ],
            "values": [
              "Selig-specific Talisman",
              "Sescheron's Fury + Berserker's Crucible"
            ]
          }
        ]
      },
      {
        "title": [
          "Mercenary",
          "Mercenaries",
          "Söldner"
        ],
        "rows": [
          {
            "label": [
              "Primary",
              "Primary",
              "Hauptsöldner"
            ],
            "values": [
              "—",
              "Raheir"
            ]
          },
          {
            "label": [
              "Reinforcement",
              "Reinforcement",
              "Verstärkung"
            ],
            "values": [
              "—",
              "Aldkin – Field of Languish"
            ]
          },
          {
            "label": [
              "Tetiklenme",
              "Trigger",
              "Auslöser"
            ],
            "values": [
              "—",
              "Whirlwind"
            ]
          }
        ]
      },
      {
        "title": [
          "Rune",
          "Runes",
          "Runen"
        ],
        "rows": [
          {
            "label": [
              "İlk seçenek",
              "First option",
              "Erste Option"
            ],
            "values": [
              "—",
              "Poc + Gar (Midgame)"
            ]
          },
          {
            "label": [
              "İkinci seçenek",
              "Second option",
              "Zweite Option"
            ],
            "values": [
              "—",
              "Cir + Mot"
            ]
          },
          {
            "label": [
              "İleri aşama",
              "Later stage",
              "Spätere Phase"
            ],
            "values": [
              "—",
              "Igni + Gar (Endgame)"
            ]
          }
        ]
      },
      {
        "title": [
          "Gelişim & Rotasyon",
          "Progression & Rotation",
          "Fortschritt & Rotation"
        ],
        "rows": [
          {
            "label": [
              "Odak",
              "Focus",
              "Fokus"
            ],
            "values": [
              "Selig thresholds",
              "Fury Regeneration + Fortify"
            ]
          },
          {
            "label": [
              "Rotasyon",
              "Rotation",
              "Rotation"
            ],
            "values": [
              "Shouts → Wrath of the Berserker → Whirlwind",
              "Rallying Cry → War Cry → Iron Skin → Whirlwind"
            ]
          },
          {
            "label": [
              "Geçiş",
              "Transition",
              "Übergang"
            ],
            "values": [
              "Legendary → Unique → Mythic → Selig",
              "Midgame → Endgame / Speedfarm"
            ]
          }
        ]
      },
      {
        "title": [
          "Paragon",
          "Paragon",
          "Paragon"
        ],
        "rows": [
          {
            "label": [
              "Board hedefleri",
              "Board targets",
              "Tafelziele"
            ],
            "values": [
              "—",
              "Warbringer / Weapons Master / Carnage / Decimator"
            ]
          },
          {
            "label": [
              "Glyph",
              "Glyph",
              "Glyphe"
            ],
            "values": [
              "Marshal",
              "Challenger / Wrath / Marshal / Twister / Exploit"
            ]
          }
        ]
      }
    ],
    "note": [
      "Selig'e özel Maximum Life kaldırma kuralını standart varyanta uygulama. D4Guides build sayfasında A Tier, sınıf özetinde S Tier gösteriyor; ortak tier ilan edilmedi. Rune çiftleri Selig için doğrulanmadı.",
      "Never apply Selig life removal to the standard variant. D4Guides shows A Tier on its build page and S Tier on its class overview; no shared tier assigned. Rune pairs not verified for Selig.",
      "Selig-Lebensregeln nicht auf Standard anwenden. D4Guides zeigt A-Tier im Build, S-Tier in der Klassenübersicht. Runen für Selig nicht verifiziert."
    ]
  },
  "druid-lightning-storm-claw-leveling-s16": {
    "mode": "leveling",
    "sources": [
      {
        "name": "Mobalytics",
        "author": "NeverMind",
        "url": "https://mobalytics.gg/diablo-4/profile/nevermind/builds/leveling",
        "focus": [
          "Leap Druid'e hazırlık",
          "Preparation for Leap Druid",
          "Vorbereitung auf Leap-Druid"
        ]
      },
      {
        "name": "Icy Veins",
        "author": "Lightning Storm leveling",
        "url": "https://www.icy-veins.com/d4/guides/lightning-storm-druid-leveling-build/",
        "focus": [
          "Hero of the Storm ve keşif",
          "Hero of the Storm and exploration",
          "Hero of the Storm und Erkundung"
        ]
      }
    ],
    "sections": [
      {
        "title": [
          "Skill & Class",
          "Skill & Class",
          "Skills & Klasse"
        ],
        "rows": [
          {
            "label": [
              "Basic Skill",
              "Basic skill",
              "Basisfertigkeit"
            ],
            "values": [
              "Claw",
              "Claw"
            ]
          },
          {
            "label": [
              "Ana yetenek",
              "Core skill",
              "Hauptfertigkeit"
            ],
            "values": [
              "Lightning Storm",
              "Lightning Storm"
            ]
          },
          {
            "label": [
              "32. seviye",
              "Level 32",
              "Stufe 32"
            ],
            "values": [
              "Hero of the Storm",
              "Hero of the Storm"
            ]
          },
          {
            "label": [
              "Alternatif",
              "Alternative",
              "Alternative"
            ],
            "values": [
              "Omnibolt",
              "—"
            ]
          }
        ]
      },
      {
        "title": [
          "Ekipman & Unique",
          "Gear & Uniques",
          "Ausrüstung & Uniques"
        ],
        "rows": [
          {
            "label": [
              "İsteğe bağlı hedef",
              "Optional target",
              "Optionales Ziel"
            ],
            "values": [
              "Insatiable Fury / Ifeh's Dire Totem (endgame)",
              "—"
            ]
          },
          {
            "label": [
              "Odak",
              "Focus",
              "Fokus"
            ],
            "values": [
              "Spirit / Lightning Damage",
              "Spirit sustain"
            ]
          }
        ]
      },
      {
        "title": [
          "Mercenary",
          "Mercenaries",
          "Söldner"
        ],
        "rows": [
          {
            "label": [
              "Primary",
              "Primary",
              "Hauptsöldner"
            ],
            "values": [
              "—",
              "Subo – Cover Fire"
            ]
          },
          {
            "label": [
              "Reinforcement",
              "Reinforcement",
              "Verstärkung"
            ],
            "values": [
              "—",
              "Raheir – Crater"
            ]
          },
          {
            "label": [
              "Tetiklenme",
              "Trigger",
              "Auslöser"
            ],
            "values": [
              "—",
              "—"
            ]
          }
        ]
      },
      {
        "title": [
          "Rune",
          "Runes",
          "Runen"
        ],
        "rows": [
          {
            "label": [
              "İlk seçenek",
              "First option",
              "Erste Option"
            ],
            "values": [
              "—",
              "Poc + Gar"
            ]
          },
          {
            "label": [
              "İkinci seçenek",
              "Second option",
              "Zweite Option"
            ],
            "values": [
              "—",
              "Nagu + Qua"
            ]
          }
        ]
      },
      {
        "title": [
          "Gelişim & Rotasyon",
          "Progression & Rotation",
          "Fortschritt & Rotation"
        ],
        "rows": [
          {
            "label": [
              "Rotasyon",
              "Rotation",
              "Rotation"
            ],
            "values": [
              "Claw: Dash → Cataclysm → Lightning Storm",
              "Claw → Lightning Storm → Cataclysm"
            ]
          },
          {
            "label": [
              "Geçiş",
              "Transition",
              "Übergang"
            ],
            "values": [
              "Leap / Trample",
              "Lightning Storm Endgame"
            ]
          }
        ]
      }
    ],
    "note": [
      "Nagu + Qua aktif summon gerektirir. D4Guides ayrıca Raheir + Aldkin (Cataclysm tetiklemeli Field of Languish) önerir: https://d4guides.gg/en/build/druid-lightning-storm-leveling. Hero of the Storm ve Omnibolt ayrı varyantlardır.",
      "Nagu + Qua needs an active summon. D4Guides also suggests Raheir + Aldkin (Field of Languish on Cataclysm): https://d4guides.gg/en/build/druid-lightning-storm-leveling. Hero of the Storm and Omnibolt are distinct.",
      "Nagu + Qua benötigt einen aktiven Summon. D4Guides empfiehlt auch Raheir + Aldkin (Field of Languish bei Cataclysm): https://d4guides.gg/en/build/druid-lightning-storm-leveling. Hero of the Storm und Omnibolt getrennt betrachten."
    ]
  },
  "druid-leap-trample-endgame-s16": {
    "mode": "endgame",
    "sources": [
      {
        "name": "Mobalytics",
        "author": "NeverMind",
        "url": "https://mobalytics.gg/diablo-4/profile/nevermind/builds/leapdruid-nevermind",
        "focus": [
          "Tower push ve Trample",
          "Tower push and Trample",
          "Tower-Push und Trample"
        ]
      },
      {
        "name": "D4Guides",
        "author": "Chrix",
        "url": "https://d4guides.gg/en/build/druid-trample",
        "focus": [
          "Midgame ve set gelişimi",
          "Midgame and set progression",
          "Midgame und Sets"
        ]
      }
    ],
    "sections": [
      {
        "title": [
          "Skill & Class",
          "Skill & Class",
          "Skills & Klasse"
        ],
        "rows": [
          {
            "label": [
              "Ana yetenek",
              "Core skill",
              "Hauptfertigkeit"
            ],
            "values": [
              "Trample",
              "Trample"
            ]
          },
          {
            "label": [
              "Ultimate",
              "Ultimate",
              "Ultimate"
            ],
            "values": [
              "Grizzly Rage",
              "Grizzly Rage"
            ]
          },
          {
            "label": [
              "Savunma",
              "Defense",
              "Defensive"
            ],
            "values": [
              "Earthen Bulwark / Debilitating Roar",
              "Earthen Bulwark / Debilitating Roar"
            ]
          }
        ]
      },
      {
        "title": [
          "Ekipman & Unique",
          "Gear & Uniques",
          "Ausrüstung & Uniques"
        ],
        "rows": [
          {
            "label": [
              "Temel gereksinim",
              "Core requirement",
              "Grundvoraussetzung"
            ],
            "values": [
              "Insatiable Fury",
              "Insatiable Fury"
            ]
          },
          {
            "label": [
              "İsteğe bağlı hedef",
              "Optional target",
              "Optionales Ziel"
            ],
            "values": [
              "Ifeh's Dire Totem / Temerity",
              "Ifeh's Dire Totem / Dark Howl / Malefic Crescent"
            ]
          },
          {
            "label": [
              "Talisman",
              "Talisman",
              "Talisman"
            ],
            "values": [
              "Song of the Old Mountain / Rush of the Red Wolf Moon",
              "Song of the Old Mountain / Rush of the Red Wolf Moon"
            ]
          }
        ]
      },
      {
        "title": [
          "Mercenary",
          "Mercenaries",
          "Söldner"
        ],
        "rows": [
          {
            "label": [
              "Primary",
              "Primary",
              "Hauptsöldner"
            ],
            "values": [
              "Raheir (push) / Subo (farm)",
              "Subo"
            ]
          },
          {
            "label": [
              "Reinforcement",
              "Reinforcement",
              "Verstärkung"
            ],
            "values": [
              "Raheir (with Subo)",
              "Raheir – Bastion"
            ]
          },
          {
            "label": [
              "Tetiklenme",
              "Trigger",
              "Auslöser"
            ],
            "values": [
              "—",
              "Injured"
            ]
          }
        ]
      },
      {
        "title": [
          "Rune",
          "Runes",
          "Runen"
        ],
        "rows": [
          {
            "label": [
              "İlk seçenek",
              "First option",
              "Erste Option"
            ],
            "values": [
              "—",
              "Moni + Que"
            ]
          },
          {
            "label": [
              "İkinci seçenek",
              "Second option",
              "Zweite Option"
            ],
            "values": [
              "—",
              "Cir + Zec"
            ]
          },
          {
            "label": [
              "Amaç",
              "Purpose",
              "Zweck"
            ],
            "values": [
              "—",
              "Barrier / Grizzly Rage cooldown"
            ]
          }
        ]
      },
      {
        "title": [
          "Gelişim & Rotasyon",
          "Progression & Rotation",
          "Fortschritt & Rotation"
        ],
        "rows": [
          {
            "label": [
              "Kritik mekanik",
              "Key mechanic",
              "Kernmechanik"
            ],
            "values": [
              "5s Trample window",
              "5s Trample window"
            ]
          },
          {
            "label": [
              "Rotasyon",
              "Rotation",
              "Rotation"
            ],
            "values": [
              "Inner Beast → Grizzly Rage → Trample",
              "Grizzly Rage → Trample"
            ]
          },
          {
            "label": [
              "Geçiş",
              "Transition",
              "Übergang"
            ],
            "values": [
              "Temu → Standard → Endgame / Push",
              "Midgame → Endgame"
            ]
          }
        ]
      },
      {
        "title": [
          "Paragon",
          "Paragon",
          "Paragon"
        ],
        "rows": [
          {
            "label": [
              "Board hedefleri",
              "Board targets",
              "Tafelziele"
            ],
            "values": [
              "Inner Beast / Howling Thunder",
              "Inner Beast / Howling Thunder / Ancestral Guidance / Devastation"
            ]
          },
          {
            "label": [
              "Glyph",
              "Glyph",
              "Glyphe"
            ],
            "values": [
              "—",
              "Fang and Claw / Headhunter / Werewolf / Spirit / Tectonic"
            ]
          }
        ]
      }
    ],
    "note": [
      "Insatiable Fury ortak gereksinimdir. Raheir iki rolde aynı anda kullanılamaz. D4Guides açıklama metni esas alındı; Tower hedefi garanti değildir.",
      "Insatiable Fury is required by both. Raheir cannot fill both roles. D4Guides uses written guide; Tower targets not guaranteed.",
      "Insatiable Fury ist gemeinsam erforderlich. Raheir kann nicht beide Rollen belegen. D4Guides nach Guide-Text; Tower-Ziele nicht garantiert."
    ]
  }
};
const ui={tr:{season:"SEZON 16",level:"LEVEL 1–70",end:"ENDGAME · 70+",title:"Community Build Comparison",intro:"Farklı kaynakların önerilerini oyun tarzına göre karşılaştır.",note:"Editoryal karşılaştırmadır; oyun içi test değildir. Varyantları kontrol etmeden birleştirme. — = doğrulanmış veri yok.",source:"Kaynağı incele"},en:{season:"SEASON 16",level:"LEVEL 1–70",end:"ENDGAME · 70+",title:"Community Build Comparison",intro:"Compare source recommendations by playstyle.",note:"Editorial comparison, not an in-game test. Check synergy before mixing variants. — = no verified data.",source:"View source"},de:{season:"SAISON 16",level:"STUFE 1–70",end:"ENDGAME · 70+",title:"Community-Build-Vergleich",intro:"Vergleiche Empfehlungen nach Spielstil.",note:"Redaktioneller Vergleich, kein Spieltest. Synergien vor dem Mischen prüfen. — = keine verifizierten Daten.",source:"Quelle ansehen"}};
export default function BuildComparisonPreview({locale,slug="spiritborn-stinger-leveling-s16"}:{locale:Locale;slug?:string}){
 const [active,setActive]=useState(0);const guide=guides[slug];if(!guide)return null;
 const t=ui[locale],n=locale==="tr"?0:locale==="en"?1:2,current=guide.sections[active]??guide.sections[0];
 return <section aria-label={t.title} className="mb-8 rounded-2xl border border-[#d9d1c3] bg-[#f8f5ee] p-4 sm:p-6">
 <div className="text-xs font-semibold tracking-widest text-[#795d3d]">{t.season} · {guide.mode==="leveling"?t.level:t.end}</div>
 <h2 className="mt-2 text-xl font-semibold text-[#26372b] sm:text-2xl">{t.title}</h2><p className="mt-2 text-sm text-[#555d53]">{t.intro}</p>
 <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={t.title}>{guide.sections.map((s,i)=><button key={s.title[1]} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={"rounded-lg border px-3 py-2 text-sm font-medium transition-colors "+(active===i?"border-[#355341] bg-[#355341] text-white":"border-[#d9d1c3] bg-white text-[#344538] hover:bg-[#eee9de]")}>{s.title[n]}</button>)}</div>
 <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" aria-live="polite">{guide.sources.map((v,i)=><div key={v.name} className="min-w-0 rounded-xl border border-[#d9d1c3] bg-white p-4">
 <div className="text-xs font-medium text-[#795d3d]">{v.author}</div><h3 className="mt-1 text-lg font-semibold text-[#26372b]">{v.name}</h3><p className="mt-1 text-xs text-[#555d53]">{v.focus[n]}</p>
 <dl className="mt-4 space-y-3">{current.rows.map(r=><div key={r.label[1]} className="border-t border-[#e8e2d7] pt-2"><dt className="text-xs text-[#555d53]">{r.label[n]}</dt><dd className="mt-1 break-words text-sm font-semibold text-[#26372b]">{r.values[i]}</dd></div>)}</dl><a href={v.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-medium text-[#355341] underline underline-offset-4">{t.source} ↗</a></div>)}</div>
 <p className="mt-4 break-words text-xs leading-relaxed text-[#555d53]">{guide.note[n]}</p><p className="mt-2 text-xs leading-relaxed text-[#555d53]">{t.note}</p></section>;
}
