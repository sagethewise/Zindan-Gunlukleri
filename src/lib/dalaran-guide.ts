// Factual, selected observations from the indexed ForeverDB snapshot; source checked 2026-12-05.
// Independent strategy notes are editorial summaries of the linked community guides, not ForeverDB combat logs.
export const dalaranSources={"db":"https://foreverdb.net/dungeon/2959-city-of-dalaran","overview":"https://foreverdb.net/dungeons/overview","access":"https://www.wowhead.com/forever/guide/city-of-dalaran-dungeon-overview-location-rewards","strategy":"https://www.method.gg/wow-forever/dungeons/city-of-dalaran","journal":"https://www.wowhead.com/forever/dungeon-journal/city-of-dalaran/arcanic-enigma","shade":"https://www.wowhead.com/forever/dungeon-journal/city-of-dalaran/shade-of-the-archmage","secret":"https://www.icy-veins.com/wow-forever/news/theres-a-secret-boss-in-the-city-of-dalaran-dungeon-heres-how-to-find-it-in-wow-forever//","summon":"https://foreverbase.org/en/db/instance/city-of-dalaran/","route":"https://wowtanks.optimpixel.com/en/dungeons/city-of-dalaran/","community":"https://mobalytics.gg/wow-forever/dungeons/the-city-of-dalaran-guide","hotfix":"https://foreverdb.net/article/city-of-dalaran-horde-attunement-client-check","video":"https://www.youtube.com/watch?v=BT_73jJlqNo"} as const;
export const dalaranBosses=[
  {
    "id": 0,
    "name": "Arcane Anomaly",
    "zone": "Krasus’ Landing",
    "abilities": "Focal Blast",
    "strategy": [
      "Dönen ışına dikkat et; hareket yönüne göre güvenli tarafa geç. Tank dövüş alanını açık tutmalı.",
      "Watch the rotating beam and move into a safe sector. Keep the fighting area clear.",
      "Auf den rotierenden Strahl achten und in einen sicheren Bereich wechseln. Kampffläche freihalten."
    ],
    "seconds": 35,
    "kills": 11
  },
  {
    "id": 1,
    "name": "Fel Ancient",
    "zone": "Runeweaver Square",
    "abilities": "Entangle · Fel Timbers",
    "strategy": [
      "Bariyeri NPC ile konuşarak kaldır. Köklenen oyuncuyu kurtar, yerdeki zararlı alandan uzaklaş.",
      "Speak to the NPC to lower the barrier. Free rooted allies and leave harmful ground effects.",
      "Mit dem NPC die Barriere öffnen. Festgewurzelte Verbündete befreien und Schadensflächen verlassen."
    ],
    "seconds": 45,
    "kills": 12
  },
  {
    "id": 2,
    "name": "Mana Devourer",
    "zone": "Violet Hold",
    "abilities": "Mana drain",
    "strategy": [
      "Odadaki ek düşmanları önce temizle. Healer mana durumunu izlesin; DPS dövüşü uzatmasın.",
      "Clear the room before pulling. Monitor healer mana and avoid prolonging the fight.",
      "Den Raum vor dem Pull säubern. Heiler-Mana beobachten und den Kampf nicht unnötig verlängern."
    ],
    "seconds": 44,
    "kills": 11
  },
  {
    "id": 3,
    "name": "Mana Elemental",
    "zone": "Arcanic Enigma · community",
    "abilities": "Mana Burn · Manamorph · Silence",
    "strategy": [
      "İki Mana Phantom'u öncelikle öldür ve Mana Burn'lerini kes. Healer mesafede kalsın; Manamorph için magic dispel, Manaling'ler için cleave ayarla.",
      "Kill the two Mana Phantoms first and interrupt Mana Burn. Keep the healer at range; dispel Manamorph and cleave Manalings.",
      "Zuerst beide Mana Phantoms töten und Mana Burn unterbrechen. Heiler auf Abstand; Manamorph bannen und Manalings mit Flächenschaden bekämpfen."
    ],
    "seconds": 64,
    "kills": 11
  },
  {
    "id": 4,
    "name": "Unstable Sentinel",
    "zone": "Magus Commerce Exchange",
    "abilities": "Arcing Smash · Malfunction",
    "strategy": [
      "Tank frontal saldırıyı gruptan uzağa çevirsin. Diğer oyuncular önünde durmasın ve tehlikeli alanlardan çıksın.",
      "Point the frontal attack away from the party. Stay out of the front and hazardous areas.",
      "Frontalangriff von der Gruppe wegdrehen. Nicht vor dem Boss oder in Schadensflächen stehen."
    ],
    "seconds": 62,
    "kills": 11
  },
  {
    "id": 5,
    "name": "Lyn the Ignored",
    "zone": "Underbelly · optional",
    "abilities": "Curse of Thorns · Shadow Bolt Volley",
    "strategy": [
      "Tome of Dalaran ile çağrılır. Curse of Thorns üzerindeyken özellikle melee saldırılarına ara ver; curse dispel ve grup iyileştirmesi hazır olsun.",
      "Summon with Tome of Dalaran. Pause attacks while affected by Curse of Thorns; prepare curse removal and group healing.",
      "Mit Tome of Dalaran beschwören. Bei Curse of Thorns Angriffe pausieren; Fluchentfernung und Gruppenheilung vorbereiten."
    ],
    "seconds": 46,
    "kills": 5
  },
  {
    "id": 6,
    "name": "Atrexis the Grave Knight",
    "zone": "Underbelly",
    "abilities": "Disarm · skeleton adds",
    "strategy": [
      "Tank Disarm etkisinde threat değişimine dikkat etsin. DPS iskeletleri temizlesin; healer tank ve grup hasarına hazır olsun.",
      "Watch threat during Disarm. Clear skeleton adds and prepare for tank and party damage.",
      "Bei Disarm auf Bedrohung achten. Skelette beseitigen und Tank- sowie Gruppenschaden abfangen."
    ],
    "seconds": 37,
    "kills": 12
  },
  {
    "id": 7,
    "name": "Mana Wraith",
    "zone": "—",
    "abilities": "—",
    "strategy": [
      "İstemcide ayrı encounter olarak yer alıyor; bağımsız boss karşılaşması, taktik ve loot kaydı doğrulanmadı.",
      "Separate client encounter entry; independent fight, tactics and attributed drops are unverified.",
      "Separater Clienteintrag; eigener Kampf, Strategie und zugeordnete Beute sind unbestätigt."
    ],
    "seconds": null,
    "kills": 0
  },
  {
    "id": 8,
    "name": "Shade of the Archmage",
    "zone": "Violet Citadel",
    "abilities": "Bounding Mana · Mass Polymorph · Evocation",
    "strategy": [
      "Giden ve geri dönen büyü yolundan uzaklaş. Mana tükendiğinde Mass Polymorph ve Evocation bekle; iyileştirme ve pozisyonlarını yeniden kur.",
      "Avoid both paths of the traveling spell. Expect Mass Polymorph and Evocation when mana runs out; recover positions and healing.",
      "Hin- und Rückweg des Zaubers meiden. Bei leerem Mana Mass Polymorph und Evocation erwarten; Positionen und Heilung wiederherstellen."
    ],
    "seconds": 67,
    "kills": 11
  }
] as const;
export const dalaranLoot=[
  {
    "boss": 0,
    "name": "Ephemeral Grips",
    "slot": "Hands",
    "type": "Cloth",
    "level": 27,
    "seen": 4,
    "kills": 11
  },
  {
    "boss": 0,
    "name": "Runemender’s Seal",
    "slot": "Finger",
    "type": "Accessory",
    "level": 27,
    "seen": 5,
    "kills": 11
  },
  {
    "boss": 0,
    "name": "Mana-Warped Chain Shirt",
    "slot": "Chest",
    "type": "Mail",
    "level": 27,
    "seen": 2,
    "kills": 11
  },
  {
    "boss": 0,
    "name": "Violet Sorcerer’s Wraps",
    "slot": "Hands",
    "type": "Cloth",
    "level": 28,
    "seen": 1,
    "kills": 11
  },
  {
    "boss": 0,
    "name": "Ivycloth Sash",
    "slot": "Waist",
    "type": "Cloth",
    "level": 21,
    "seen": 1,
    "kills": 11
  },
  {
    "boss": 1,
    "name": "Blightleaf Rope",
    "slot": "Waist",
    "type": "Cloth",
    "level": 29,
    "seen": 7,
    "kills": 12
  },
  {
    "boss": 1,
    "name": "Felbough Arm",
    "slot": "Two-Hand",
    "type": "Polearm",
    "level": 29,
    "seen": 4,
    "kills": 12
  },
  {
    "boss": 1,
    "name": "Garb of Fallen Felbark",
    "slot": "Chest",
    "type": "Leather",
    "level": 29,
    "seen": 1,
    "kills": 12
  },
  {
    "boss": 1,
    "name": "Dervish Spaulders",
    "slot": "Shoulder",
    "type": "Leather",
    "level": 24,
    "seen": 1,
    "kills": 12
  },
  {
    "boss": 2,
    "name": "Manascale Treads",
    "slot": "Feet",
    "type": "Mail",
    "level": 28,
    "seen": 5,
    "kills": 10
  },
  {
    "boss": 2,
    "name": "Spine of the Devourer",
    "slot": "Two-Hand",
    "type": "Staff",
    "level": 28,
    "seen": 3,
    "kills": 10
  },
  {
    "boss": 2,
    "name": "Slitherwrap Girdle",
    "slot": "Waist",
    "type": "Leather",
    "level": 28,
    "seen": 2,
    "kills": 10
  },
  {
    "boss": 3,
    "name": "Drape of Shifting Energy",
    "slot": "Back",
    "type": "Cloth",
    "level": 27,
    "seen": 5,
    "kills": 11
  },
  {
    "boss": 3,
    "name": "Wand of Mana Concentration",
    "slot": "Ranged",
    "type": "Wand",
    "level": 27,
    "seen": 3,
    "kills": 11
  },
  {
    "boss": 3,
    "name": "Violet Sorcerer’s Robes",
    "slot": "Chest",
    "type": "Cloth",
    "level": 27,
    "seen": 3,
    "kills": 11
  },
  {
    "boss": 3,
    "name": "Glimmering Mail Breastplate",
    "slot": "Chest",
    "type": "Mail",
    "level": 26,
    "seen": 1,
    "kills": 11
  },
  {
    "boss": 4,
    "name": "Guardian’s Dualblade",
    "slot": "Two-Hand",
    "type": "Axe",
    "level": 28,
    "seen": 7,
    "kills": 11
  },
  {
    "boss": 4,
    "name": "Refractory Scaleguards",
    "slot": "Legs",
    "type": "Mail",
    "level": 28,
    "seen": 4,
    "kills": 11
  },
  {
    "boss": 4,
    "name": "Silver-thread Sash",
    "slot": "Waist",
    "type": "Cloth",
    "level": 22,
    "seen": 1,
    "kills": 11
  },
  {
    "boss": 4,
    "name": "Nightsky Wristbands",
    "slot": "Wrist",
    "type": "Cloth",
    "level": 28,
    "seen": 1,
    "kills": 11
  },
  {
    "boss": 4,
    "name": "Battle Knife",
    "slot": "One-Hand",
    "type": "Dagger",
    "level": 21,
    "seen": 1,
    "kills": 11
  },
  {
    "boss": 5,
    "name": "Tendonscraper Dagger",
    "slot": "Main Hand",
    "type": "Dagger",
    "level": 28,
    "seen": 2,
    "kills": 5
  },
  {
    "boss": 5,
    "name": "Bonepile Gaze",
    "slot": "Off Hand",
    "type": "Shield",
    "level": 28,
    "seen": 2,
    "kills": 5
  },
  {
    "boss": 5,
    "name": "Cartilage Shapers",
    "slot": "Hands",
    "type": "Leather",
    "level": 28,
    "seen": 1,
    "kills": 5
  },
  {
    "boss": 5,
    "name": "Barbarian War Axe",
    "slot": "Two-Hand",
    "type": "Axe",
    "level": 23,
    "seen": 1,
    "kills": 5
  },
  {
    "boss": 5,
    "name": "Spectral Necklace",
    "slot": "Neck",
    "type": "Accessory",
    "level": 25,
    "seen": 1,
    "kills": 5
  },
  {
    "boss": 6,
    "name": "Bonebinder’s Signet",
    "slot": "Finger",
    "type": "Accessory",
    "level": 25,
    "seen": 6,
    "kills": 12
  },
  {
    "boss": 6,
    "name": "Gravespike Repeater",
    "slot": "Ranged",
    "type": "Crossbow",
    "level": 26,
    "seen": 4,
    "kills": 12
  },
  {
    "boss": 6,
    "name": "Brawler Gloves",
    "slot": "Hands",
    "type": "Leather",
    "level": 23,
    "seen": 1,
    "kills": 12
  },
  {
    "boss": 6,
    "name": "Graveweave Bindings",
    "slot": "Wrist",
    "type": "Cloth",
    "level": 26,
    "seen": 2,
    "kills": 12
  },
  {
    "boss": 6,
    "name": "Sage’s Gloves",
    "slot": "Hands",
    "type": "Cloth",
    "level": 24,
    "seen": 1,
    "kills": 12
  },
  {
    "boss": 8,
    "name": "Violet Sorcerer’s Mantle",
    "slot": "Shoulder",
    "type": "Cloth",
    "level": 30,
    "seen": 5,
    "kills": 11
  },
  {
    "boss": 8,
    "name": "Archmagister’s Faceted Pendant",
    "slot": "Neck",
    "type": "Accessory",
    "level": 30,
    "seen": 4,
    "kills": 11
  },
  {
    "boss": 8,
    "name": "Ponderous Orb",
    "slot": "Off Hand",
    "type": "Off-hand",
    "level": 30,
    "seen": 2,
    "kills": 11
  },
  {
    "boss": -1,
    "name": "Violet Sorcerer’s Sandals",
    "slot": "Feet",
    "type": "Cloth",
    "level": 28,
    "seen": 2,
    "kills": 0
  },
  {
    "boss": -1,
    "name": "Construct’s Grips",
    "slot": "Hands",
    "type": "Mail",
    "level": 28,
    "seen": 9,
    "kills": 0
  },
  {
    "boss": -1,
    "name": "Guardian’s Emblem",
    "slot": "Neck",
    "type": "Accessory",
    "level": 28,
    "seen": 4,
    "kills": 0
  },
  {
    "boss": -1,
    "name": "City Guard’s Tarnished Blade",
    "slot": "One-Hand",
    "type": "Sword",
    "level": 29,
    "seen": 2,
    "kills": 0
  },
  {
    "boss": -2,
    "name": "Violet Sorcerer’s Leggings",
    "slot": "Legs",
    "type": "Cloth",
    "level": 29,
    "seen": 0,
    "kills": 0
  },
  {
    "boss": -2,
    "name": "Mark of the Marsh",
    "slot": "Neck",
    "type": "Accessory",
    "level": 28,
    "seen": 0,
    "kills": 0
  },
  {
    "boss": -2,
    "name": "Thicket Bindings",
    "slot": "Wrist",
    "type": "Leather",
    "level": 26,
    "seen": 0,
    "kills": 0
  },
  {
    "boss": -2,
    "name": "Abandoned Leggings",
    "slot": "Legs",
    "type": "Cloth",
    "level": 26,
    "seen": 0,
    "kills": 0
  }
] as const;
export const dalaranQuests=[
  {
    "id": "green",
    "name": "A Green Sample",
    "faction": "Alliance",
    "npc": "Shylamiir",
    "zone": "Stormwind City",
    "coords": "31.4, 62.9",
    "turnIn": "Shylamiir",
    "goal": [
      "Fel Infused Blossom topla.",
      "Recover a Fel Infused Blossom.",
      "Eine Fel Infused Blossom sammeln."
    ]
  },
  {
    "id": "heart",
    "name": "Heart of Disruption",
    "faction": "Neutral",
    "npc": "Image of Archmage Modera",
    "zone": "Silverpine Forest",
    "coords": "68.6, 45.2",
    "turnIn": "Image of Archmage Modera",
    "goal": [
      "Arcane Mote'u al.",
      "Obtain the Arcane Mote.",
      "Arcane Mote besorgen."
    ]
  },
  {
    "id": "heart-horde",
    "name": "Heart of Disruption (Horde)",
    "faction": "Horde",
    "npc": "Image of Archmage Modera",
    "zone": "Silverpine Forest",
    "coords": "68.6, 45.2",
    "turnIn": "Magus Wordeen Voidglare · Hillsbrad Foothills (61.6, 20.8)",
    "goal": [
      "Arcane Mote'u Tarren Mill'e götür; kendi faction görevini kontrol et.",
      "Deliver the Arcane Mote to Tarren Mill; check your faction variant.",
      "Arcane Mote nach Tarrens Mühle bringen; Fraktionsvariante prüfen."
    ]
  },
  {
    "id": "education",
    "name": "Opportunistic Education",
    "faction": "Neutral",
    "npc": "Rexxie Copperclutch",
    "zone": "Sewer entrance",
    "coords": "—",
    "turnIn": "Rexxie Copperclutch",
    "goal": [
      "The Founding of Dalaran kitabını bul.",
      "Find The Founding of Dalaran.",
      "The Founding of Dalaran finden."
    ]
  },
  {
    "id": "power",
    "name": "Power Overwhelming",
    "faction": "Alliance",
    "npc": "High Sorcerer Andromath",
    "zone": "Stormwind City",
    "coords": "48.8, 87.7",
    "turnIn": "High Sorcerer Andromath",
    "goal": [
      "Mana Elemental (Arcanic Enigma) karşılaşmasını tamamla.",
      "Defeat Mana Elemental (Arcanic Enigma).",
      "Mana Elemental (Arcanic Enigma) besiegen."
    ]
  },
  {
    "id": "source",
    "name": "Source of Power",
    "faction": "Horde",
    "npc": "Doctor Martin Felben",
    "zone": "Undercity",
    "coords": "46.5, 74.3",
    "turnIn": "Doctor Martin Felben",
    "goal": [
      "6 Cracked Sentry Core topla.",
      "Collect six Cracked Sentry Cores.",
      "6 Cracked Sentry Cores sammeln."
    ]
  },
  {
    "id": "starving",
    "name": "Starving Arcane",
    "faction": "Neutral",
    "npc": "Image of Archmage Modera",
    "zone": "Silverpine Forest",
    "coords": "68.6, 45.2",
    "turnIn": "Image of Archmage Modera",
    "goal": [
      "8 Seeking Remnant, 8 Saturated Remnant ve 8 Mana Echo öldür.",
      "Defeat eight each: Seeking Remnant, Saturated Remnant, Mana Echo.",
      "Je 8 Seeking Remnants, Saturated Remnants und Mana Echoes besiegen."
    ]
  },
  {
    "id": "grave",
    "name": "The Grave Knight",
    "faction": "Horde",
    "npc": "Melisara",
    "zone": "Hillsbrad Foothills / Tarren Mill",
    "coords": "62.6, 20.6",
    "turnIn": "Melisara",
    "goal": [
      "Atrexis the Grave Knight'ı öldür.",
      "Defeat Atrexis the Grave Knight.",
      "Atrexis the Grave Knight besiegen."
    ]
  }
] as const;
