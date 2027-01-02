// Original editorial Classic reference summaries. Not a verified Forever loot table.
import type {DungeonDetail} from "./dungeon-details";
import {rfdQuests} from "./rfd-quests";
export const classicDungeonDetails:DungeonDetail[]=[
  {
    "id": "deadmines",
    "name": "The Deadmines",
    "min": 17,
    "max": 26,
    "zone": "Westfall",
    "coords": "42.4, 70.4",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/deadmines/",
    "note": [
      "Moonbrook madenlerinden gir. Rhahk'Zor sonrası kapıları aç; goblin atölyesini kontrollü temizle ve top ile gemi kapısını patlat. VanCleef sonrasında Cookie'yi unutma.",
      "Enter through Moonbrook. Open gates after Rhahk'Zor, clear the workshop and use the cannon at the ship gate. Check Cookie after VanCleef.",
      "Durch Moonbrook hinein. Tore nach Rhahk'Zor öffnen, Werkstatt räumen und Schiffstor mit Kanone öffnen. Cookie nach VanCleef prüfen."
    ],
    "bosses": [
      {
        "name": "Rhahk'Zor",
        "wing": "",
        "abilities": "Heavy melee · guards",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Miner Johnson (Rare)",
        "wing": "",
        "abilities": "Armor reduction · rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Sneed's Shredder",
        "wing": "",
        "abilities": "Knockback · Sneed emerges",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Sneed",
        "wing": "",
        "abilities": "Second phase · melee",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Gilnid",
        "wing": "",
        "abilities": "Molten Metal",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Mr. Smite",
        "wing": "",
        "abilities": "Stun · weapon changes",
        "tip": [
          "İki gizli Defias ekini önce indir. Silah değiştirdiği eşiklerde grup stun yer; healer önceden canları doldursun.",
          "Kill the two stealth adds first. Weapon changes stun the party; top up health beforehand.",
          "Zwei versteckte Adds zuerst töten. Waffenwechsel betäuben die Gruppe; vorher hochheilen."
        ]
      },
      {
        "name": "Captain Greenskin",
        "wing": "",
        "abilities": "Poisoned Harpoon · guards",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Edwin VanCleef",
        "wing": "",
        "abilities": "Blackguards · Thrash",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Cookie",
        "wing": "",
        "abilities": "Acid Splash",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      }
    ],
    "loot": [
      {
        "name": "Rhahk'Zor's Hammer",
        "boss": "Rhahk'Zor",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Miner's Cape",
        "boss": "Miner Johnson (Rare)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Buzzer Blade",
        "boss": "Sneed's Shredder",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Taskmaster Axe",
        "boss": "Sneed",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Smelting Pants",
        "boss": "Gilnid",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Smite's Mighty Hammer",
        "boss": "Mr. Smite",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Thief's Blade",
        "boss": "Mr. Smite",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Impaling Harpoon",
        "boss": "Captain Greenskin",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Blackened Defias Armor",
        "boss": "Edwin VanCleef",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Cruel Barb",
        "boss": "Edwin VanCleef",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Cape of the Brotherhood",
        "boss": "Edwin VanCleef",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Cookie's Stirring Rod",
        "boss": "Cookie",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Cookie's Tenderizer",
        "boss": "Cookie",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "The Defias Brotherhood",
        "faction": "Alliance",
        "npc": "Gryan Stoutmantle",
        "where": "Sentinel Hill",
        "level": null,
        "goal": [
          "Ön görev zincirini tamamla; VanCleef'in başını teslim et.",
          "Complete the prerequisite chain; return VanCleef's head.",
          "Vorquestkette abschließen; VanCleefs Kopf abgeben."
        ]
      },
      {
        "name": "Collecting Memories",
        "faction": "Alliance",
        "npc": "Wilder Thistlenettle",
        "where": "Stormwind",
        "level": null,
        "goal": [
          "4 Miner's Union Card topla (maden dışı undead).",
          "Collect four Miner's Union Cards outside the instance.",
          "Vier Miner's Union Cards außerhalb sammeln."
        ]
      },
      {
        "name": "Oh Brother...",
        "faction": "Alliance",
        "npc": "Wilder Thistlenettle",
        "where": "Stormwind",
        "level": null,
        "goal": [
          "Foreman Thistlenettle'ın rozetini getir.",
          "Bring Foreman Thistlenettle's badge.",
          "Abzeichen von Foreman Thistlenettle bringen."
        ]
      },
      {
        "name": "Red Silk Bandanas",
        "faction": "Alliance",
        "npc": "Scout Riell",
        "where": "Sentinel Hill",
        "level": null,
        "goal": [
          "10 Red Silk Bandana topla.",
          "Collect ten Red Silk Bandanas.",
          "Zehn Red Silk Bandanas sammeln."
        ]
      },
      {
        "name": "Underground Assault",
        "faction": "Alliance",
        "npc": "Shoni the Shilent",
        "where": "Stormwind",
        "level": null,
        "goal": [
          "Sneed's Shredder'dan Gnoam Sprecklesprocket getir.",
          "Loot Gnoam Sprecklesprocket from Sneed's Shredder.",
          "Gnoam Sprecklesprocket vom Shredder holen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/36-deadmines"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "gnomeregan",
    "name": "Gnomeregan",
    "min": 29,
    "max": 38,
    "zone": "Dun Morogh",
    "coords": "",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/gnomeregan/",
    "note": [
      "Girişte Clean Zone ve punch card makinelerini kontrol et. Horde için Classic teleport zinciri, Alliance için Dun Morogh girişi. Thermaplugg sırasında bombaları durduracak oyuncuyu belirle.",
      "Check Clean Zone and punch-card machines. Classic Horde teleport chain or Dun Morogh entrance for Alliance. Assign bomb control at Thermaplugg.",
      "Clean Zone und Lochkartenmaschinen prüfen. Classic-Horde-Teleportkette oder Dun-Morogh-Eingang. Bombenkontrolle für Thermaplugg einteilen."
    ],
    "bosses": [
      {
        "name": "Grubbis",
        "wing": "",
        "abilities": "Chomper · Blastmaster event",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Viscous Fallout",
        "wing": "",
        "abilities": "Toxic Volley · poison",
        "tip": [
          "Zehir temizleme görevi belirle, tank üzerindeki birikimleri izle.",
          "Assign poison cleansing and watch stacks on the tank.",
          "Giftreinigung einteilen und Stapel am Tank beobachten."
        ]
      },
      {
        "name": "Electrocutioner 6000",
        "wing": "",
        "abilities": "Chain Bolt",
        "tip": [
          "Zincir veya sıçrayan hasara karşı aralıklı dur; casterları mümkünse kes.",
          "Spread against chained damage and interrupt casters when possible.",
          "Gegen Kettenschaden verteilen und Zauber möglichst unterbrechen."
        ]
      },
      {
        "name": "Crowd Pummeler 9-60",
        "wing": "",
        "abilities": "Pummel · knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Dark Iron Ambassador (Rare)",
        "wing": "",
        "abilities": "Rare · fire spells",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Mekgineer Thermaplugg",
        "wing": "",
        "abilities": "Walking Bomb · bomb dispensers",
        "tip": [
          "Bombalar oluştuğunda öncelikle onları öldür; aktif dağıtıcıların düğmelerine bas. Tank boss'u sabit tutarken ranged oyuncu düğmelere koşsun.",
          "Kill walking bombs and press active dispenser buttons. Keep the tank on the boss while a ranged player handles switches.",
          "Laufbomben töten und aktive Spenderknöpfe drücken. Tank bleibt am Boss, Fernkämpfer bedient Schalter."
        ]
      }
    ],
    "loot": [
      {
        "name": "Grubbis Paws",
        "boss": "Grubbis",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Hydrocane",
        "boss": "Viscous Fallout",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Acidic Walkers",
        "boss": "Viscous Fallout",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Electrocutioner Leg",
        "boss": "Electrocutioner 6000",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Electrocutioner Lagnut",
        "boss": "Electrocutioner 6000",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Manual Crowd Pummeler",
        "boss": "Crowd Pummeler 9-60",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Pummeler's Belt",
        "boss": "Crowd Pummeler 9-60",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Glass Shooter",
        "boss": "Dark Iron Ambassador (Rare)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Electromagnetic Gigaflux Reactivator",
        "boss": "Mekgineer Thermaplugg",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Thermaplugg's Central Core",
        "boss": "Mekgineer Thermaplugg",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Thermaplugg's Left Arm",
        "boss": "Mekgineer Thermaplugg",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "The Grand Betrayal",
        "faction": "Alliance",
        "npc": "High Tinker Mekkatorque",
        "where": "Ironforge",
        "level": null,
        "goal": [
          "Thermaplugg'ı yen.",
          "Defeat Thermaplugg.",
          "Thermaplugg besiegen."
        ]
      },
      {
        "name": "Save Techbot's Brain!",
        "faction": "Alliance",
        "npc": "Tinkmaster Overspark",
        "where": "Ironforge",
        "level": null,
        "goal": [
          "Techbot Memory Core getir (dış alan).",
          "Recover Techbot's Memory Core outside.",
          "Techbots Memory Core draußen holen."
        ]
      },
      {
        "name": "Data Rescue",
        "faction": "Alliance",
        "npc": "Master Mechanic Castpipe",
        "where": "Ironforge",
        "level": null,
        "goal": [
          "Punch card zincirini tamamla.",
          "Complete the punch-card sequence.",
          "Lochkartenfolge abschließen."
        ]
      },
      {
        "name": "Essential Artificials",
        "faction": "Alliance",
        "npc": "Klockmort Spannerspan",
        "where": "Ironforge",
        "level": null,
        "goal": [
          "12 Essential Artificial topla.",
          "Collect twelve Essential Artificials.",
          "Zwölf Essential Artificials sammeln."
        ]
      },
      {
        "name": "Rig Wars",
        "faction": "Horde",
        "npc": "Nogg",
        "where": "Orgrimmar",
        "level": null,
        "goal": [
          "Thermaplugg'ın safe kombinasyonu ve rig blueprints'i getir.",
          "Recover safe combination and rig blueprints.",
          "Safe-Kombination und Rig Blueprints holen."
        ]
      },
      {
        "name": "A Fine Mess",
        "faction": "Both",
        "npc": "Kernobee",
        "where": "Gnomeregan",
        "level": null,
        "goal": [
          "Kernobee'yi güvenli çıkışa eskort et.",
          "Escort Kernobee to safety.",
          "Kernobee in Sicherheit eskortieren."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/90-gnomeregan"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "razorfen-downs",
    "name": "Razorfen Downs",
    "min": 37,
    "max": 46,
    "zone": "The Barrens",
    "coords": "43, 95",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": 9,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/razorfen-downs/",
    "note": [
      "Güney Barrens girişinden ilerle. Belnistrasz'a eşlik etme görevi isteğe bağlı; spiral yolda undead mob gruplarını ayrı çek.",
      "Enter from southern Barrens. Belnistrasz escort is optional; separate undead packs on the spiral.",
      "Eingang im südlichen Brachland. Belnistrasz-Eskorte optional; Untoten-Gruppen auf der Spirale trennen."
    ],
    "bosses": [
      {
        "name": "Tuten'kash",
        "wing": "",
        "abilities": "Gong waves · curse",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Mordresh Fire Eye",
        "wing": "",
        "abilities": "Fireball · Fire Nova",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Glutton",
        "wing": "",
        "abilities": "Frenzy · melee",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Ragglesnout (Rare)",
        "wing": "",
        "abilities": "Shadow spells · rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Amnennar the Coldbringer",
        "wing": "",
        "abilities": "Frost Nova · Frostbolt · spectres",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Plaguemaw the Rotting (Quest)",
        "wing": "",
        "abilities": "Escort waves",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Arachnid Gloves",
        "boss": "Tuten'kash",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Glowing Eye of Mordresh",
        "boss": "Mordresh Fire Eye",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Glutton's Cleaver",
        "boss": "Glutton",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Ragglesnout's Mantle",
        "boss": "Ragglesnout (Rare)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Coldrage Dagger",
        "boss": "Amnennar the Coldbringer",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Icemetal Barbute",
        "boss": "Amnennar the Coldbringer",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Plaguerot Sprig",
        "boss": "Amnennar the Coldbringer",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": rfdQuests.filter(q=>q.phase!=="outdoor"),
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/129-razorfen-downs"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "uldaman",
    "name": "Uldaman",
    "min": 41,
    "max": 51,
    "zone": "Badlands",
    "coords": "",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/uldaman/",
    "note": [
      "Staff of Prehistoria ile Ironaya odasını açmak için iki parçayı birleştir. Archaedas odasında heykel etkinleşmeden önce mana doldur. Arkeoloji ve kolye görevlerini önceden topla.",
      "Combine both Staff of Prehistoria parts to open Ironaya. Rest before activating Archaedas; gather archaeology and necklace quests first.",
      "Beide Staff-of-Prehistoria-Teile für Ironaya kombinieren. Vor Archaedas regenerieren; Archäologie- und Halskettenquests sammeln."
    ],
    "bosses": [
      {
        "name": "Revelosh",
        "wing": "",
        "abilities": "Chain Lightning",
        "tip": [
          "Zincir veya sıçrayan hasara karşı aralıklı dur; casterları mümkünse kes.",
          "Spread against chained damage and interrupt casters when possible.",
          "Gegen Kettenschaden verteilen und Zauber möglichst unterbrechen."
        ]
      },
      {
        "name": "Baelog, Eric and Olaf",
        "wing": "",
        "abilities": "Three dwarves · faction dependent",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Ironaya",
        "wing": "",
        "abilities": "Arcing Smash · knockback",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Ancient Stone Keeper",
        "wing": "",
        "abilities": "Dust Cloud",
        "tip": [
          "Zararlı alanlardan çık; melee oyuncuları alan saldırısı sırasında geri çekilsin.",
          "Leave harmful ground effects; melee back out during area attacks.",
          "Schadensflächen verlassen; Nahkämpfer bei Flächenangriffen zurückweichen."
        ]
      },
      {
        "name": "Galgann Firehammer",
        "wing": "",
        "abilities": "Fire Nova · guards",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Grimlok",
        "wing": "",
        "abilities": "Chain Bolt · guards",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Obsidian Sentinel",
        "wing": "",
        "abilities": "Splitting adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Archaedas",
        "wing": "",
        "abilities": "Awaken guardians",
        "tip": [
          "Heykeller uyanırken tank yeni ekleri toplasın; DPS boss ve ekler arasında kontrollü geçiş yapsın. Son büyük muhafız dalgası için burst sakla.",
          "Gather awakened statues; switch between boss and adds deliberately. Save burst for the final large guardians.",
          "Erwachte Statuen sammeln, gezielt zwischen Boss und Adds wechseln. Burst für letzte große Wächter sparen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Revelosh's Spaulders",
        "boss": "Revelosh",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Revelosh's Armguards",
        "boss": "Revelosh",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Olaf's All Purpose Shield",
        "boss": "Baelog, Eric and Olaf",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Ironaya's Bracers",
        "boss": "Ironaya",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Stoneweaver Leggings",
        "boss": "Ancient Stone Keeper",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Galgann's Fireblaster",
        "boss": "Galgann Firehammer",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Grimlok's Charge",
        "boss": "Grimlok",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "The Rockpounder",
        "boss": "Archaedas",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Archaedic Stone",
        "boss": "Archaedas",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "The Shattered Necklace",
        "faction": "Alliance",
        "npc": "Talvash del Kissel",
        "where": "Ironforge",
        "level": null,
        "goal": [
          "Kolye zincirinde üç gem'i ve final power source'u bul.",
          "Find the three gems and final power source.",
          "Drei Edelsteine und Power Source der Halskettenquest finden."
        ]
      },
      {
        "name": "Necklace Recovery",
        "faction": "Horde",
        "npc": "Dran Droffers",
        "where": "Orgrimmar",
        "level": null,
        "goal": [
          "Kolye zincirini başlat ve gem'leri topla.",
          "Start the necklace chain and gather gems.",
          "Halskettenquest beginnen und Edelsteine sammeln."
        ]
      },
      {
        "name": "The Platinum Discs",
        "faction": "Both",
        "npc": "Discs of Norgannon",
        "where": "Archaedas sonrası oda",
        "level": null,
        "goal": [
          "Disklerle etkileşime gir ve takip görevini al.",
          "Interact with discs and accept follow-up.",
          "Scheiben benutzen und Folgequest annehmen."
        ]
      },
      {
        "name": "Solution to Doom",
        "faction": "Both",
        "npc": "Theldurin the Lost",
        "where": "Badlands",
        "level": null,
        "goal": [
          "Tablet of Ryun'eh'i bul.",
          "Find the Tablet of Ryun'eh.",
          "Tablet of Ryun'eh finden."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/70-uldaman"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "zulfarrak",
    "name": "Zul'Farrak",
    "min": 44,
    "max": 54,
    "zone": "Tanaris",
    "coords": "",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/zulfarrak/",
    "note": [
      "Pyramid etkinliğinde esirleri serbest bırakmadan önce hazır ol. Gahz'rilla için Mallet of Zul'Farrak gerekir: Hinterlands'da Sacred Mallet edin ve Jintha'Alor sunağında dönüştür.",
      "Prepare before freeing pyramid prisoners. For Gahz'rilla, obtain Sacred Mallet in the Hinterlands and transform it at Jintha'Alor.",
      "Vor Befreiung der Gefangenen vorbereiten. Für Gahz'rilla Sacred Mallet im Hinterland holen und in Jintha'Alor umwandeln."
    ],
    "bosses": [
      {
        "name": "Antu'sul",
        "wing": "",
        "abilities": "Servants · totems",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Theka the Martyr",
        "wing": "",
        "abilities": "Transform · immunity",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Witch Doctor Zum'rah",
        "wing": "",
        "abilities": "Zombie adds · Shadow Bolt",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Sandfury Executioner",
        "wing": "",
        "abilities": "Prisoner event",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Nekrum Gutchewer",
        "wing": "",
        "abilities": "Pyramid event",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Shadowpriest Sezz'ziz",
        "wing": "",
        "abilities": "Heal · Shadow Bolt",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Sergeant Bly and crew",
        "wing": "",
        "abilities": "Post-pyramid confrontation",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Hydromancer Velratha",
        "wing": "",
        "abilities": "Water Bolt · totems",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Gahz'rilla",
        "wing": "",
        "abilities": "Freeze · knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Chief Ukorz Sandscalp",
        "wing": "",
        "abilities": "Enrage · Ruuzlu",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Ruuzlu",
        "wing": "",
        "abilities": "Chief's guard",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Zerillis (Rare)",
        "wing": "",
        "abilities": "Rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Dustwraith (Rare)",
        "wing": "",
        "abilities": "Rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      }
    ],
    "loot": [
      {
        "name": "Antu'sul's Hand",
        "boss": "Antu'sul",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Theka's Hand",
        "boss": "Theka the Martyr",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Zum'rah's Vexing Cane",
        "boss": "Witch Doctor Zum'rah",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Bad Mojo Mask",
        "boss": "Shadowpriest Sezz'ziz",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Jinxed Hoodoo Kilt",
        "boss": "Hydromancer Velratha",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Gahz'rilla Fang",
        "boss": "Gahz'rilla",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Sang'thraze the Deflector",
        "boss": "Chief Ukorz Sandscalp",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Big Bad Pauldrons",
        "boss": "Chief Ukorz Sandscalp",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "Gahz'rilla",
        "faction": "Both",
        "npc": "Wizzle Brassbolts",
        "where": "Shimmering Flats",
        "level": null,
        "goal": [
          "Gahz'rilla'nın pulunu getir.",
          "Bring Gahz'rilla's scale.",
          "Gahz'rillas Schuppe bringen."
        ]
      },
      {
        "name": "Divino-matic Rod",
        "faction": "Both",
        "npc": "Chief Engineer Bilgewhizzle",
        "where": "Gadgetzan",
        "level": null,
        "goal": [
          "Pyramid etkinliği sonrası Bly'dan rod al.",
          "Get rod from Bly after pyramid event.",
          "Stab nach Pyramidenereignis von Bly holen."
        ]
      },
      {
        "name": "Troll Temper",
        "faction": "Both",
        "npc": "Trenton Lighthammer",
        "where": "Gadgetzan",
        "level": null,
        "goal": [
          "20 Troll Temper topla.",
          "Collect twenty Troll Temper.",
          "Zwanzig Troll Temper sammeln."
        ]
      },
      {
        "name": "The Prophecy of Mosh'aru",
        "faction": "Both",
        "npc": "Yeh'kinya",
        "where": "Steamwheedle Port",
        "level": null,
        "goal": [
          "Theka ve Velratha tabletlerini al.",
          "Recover tablets from Theka and Velratha.",
          "Tafeln von Theka und Velratha holen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/209-zulfarrak"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": [
      [
        "Gahz'rilla için Mallet of Zul'Farrak hazır.",
        "Bring Mallet of Zul'Farrak for Gahz'rilla.",
        "Mallet of Zul'Farrak für Gahz'rilla mitbringen."
      ]
    ]
  },
  {
    "id": "maraudon",
    "name": "Maraudon",
    "min": 46,
    "max": 55,
    "zone": "Desolace",
    "coords": "",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/maraudon/",
    "note": [
      "Orange ve Purple kanatları iki farklı girişten başlar; Celebras'ta birleşir. Noxxion ve Vyletongue parçalarıyla Scepter of Celebras zinciri açılır, sonradan Earth Song Falls kestirmesi kullanılabilir.",
      "Orange and Purple paths start separately and join at Celebras. Obtain both scepter parts for the shortcut to Earth Song Falls.",
      "Orange und Purple beginnen getrennt und treffen bei Celebras zusammen. Beide Zepterteile ermöglichen die Abkürzung zu Earth Song Falls."
    ],
    "bosses": [
      {
        "name": "Noxxion",
        "wing": "Orange",
        "abilities": "Poison · split adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Razorlash",
        "wing": "Orange",
        "abilities": "Cleave · bleed",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Lord Vyletongue",
        "wing": "Purple",
        "abilities": "Stealth adds · ranged",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Meshlok the Harvester (Rare)",
        "wing": "Purple",
        "abilities": "Rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Celebras the Cursed",
        "wing": "Shared",
        "abilities": "Entangling Roots · treants",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Landslide",
        "wing": "Earth Song Falls",
        "abilities": "Knockback · adds",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Tinkerer Gizlock",
        "wing": "Earth Song Falls",
        "abilities": "Flash Bomb · ranged",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Rotgrip",
        "wing": "Earth Song Falls",
        "abilities": "Bleed stacks",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Princess Theradras",
        "wing": "Earth Song Falls",
        "abilities": "Dust Field · knockback · fear",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      }
    ],
    "loot": [
      {
        "name": "Heart of Noxxion",
        "boss": "Noxxion",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Noxious Shooter",
        "boss": "Noxxion",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Grovekeeper's Drape",
        "boss": "Razorlash",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Satyr's Lash",
        "boss": "Lord Vyletongue",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Fungus Shroud Armor",
        "boss": "Meshlok the Harvester (Rare)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Claw of Celebras",
        "boss": "Celebras the Cursed",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Fist of Stone",
        "boss": "Landslide",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Gizlock's Hypertech Buckler",
        "boss": "Tinkerer Gizlock",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Albino Crocscale Boots",
        "boss": "Rotgrip",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Blackstone Ring",
        "boss": "Princess Theradras",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Blade of Eternal Darkness",
        "boss": "Princess Theradras",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Princess Theradras' Scepter",
        "boss": "Princess Theradras",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "Legends of Maraudon",
        "faction": "Both",
        "npc": "Cavindra",
        "where": "Maraudon",
        "level": null,
        "goal": [
          "Noxxion ve Vyletongue'dan iki scepter parçası al.",
          "Recover both scepter parts from Noxxion and Vyletongue.",
          "Beide Zepterteile von Noxxion und Vyletongue holen."
        ]
      },
      {
        "name": "The Scepter of Celebras",
        "faction": "Both",
        "npc": "Celebras the Redeemed",
        "where": "Maraudon",
        "level": null,
        "goal": [
          "Celebras'ın ritüelini tamamla.",
          "Complete Celebras's ritual.",
          "Celebras' Ritual abschließen."
        ],
        "rewards": ["Scepter of Celebras"]
      },
      {
        "name": "Corruption of Earth and Seed",
        "faction": "Both",
        "npc": "Keeper Marandis / Selendra",
        "where": "Desolace",
        "level": null,
        "goal": [
          "Princess Theradras'ı öldür; faction NPC'sini kontrol et.",
          "Defeat Princess Theradras; check faction NPC.",
          "Princess Theradras besiegen; Fraktions-NPC prüfen."
        ]
      },
      {
        "name": "Seed of Life",
        "faction": "Both",
        "npc": "Zaetar's Spirit",
        "where": "Princess sonrası",
        "level": null,
        "goal": [
          "Seed of Life'ı Moonglade'e götür.",
          "Deliver Seed of Life to Moonglade.",
          "Seed of Life nach Moonglade bringen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/349-maraudon"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "sunken-temple",
    "name": "Temple of Atal'Hakkar",
    "min": 50,
    "max": 60,
    "zone": "Swamp of Sorrows",
    "coords": "69.6, 53.2",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/temple-of-atalhakkar/",
    "note": [
      "Alt kat heykelleri ve altı troll miniboss ayrı rotalardır. Jammal'an bariyeri için miniboss'ları temizle. Eranikus öncesi dragonkin'i temizle. Hakkar için yumurta görev zinciri gerekir.",
      "Statue puzzle and six troll minibosses are separate routes. Clear minibosses for Jammal'an's barrier and dragonkin before Eranikus. Hakkar requires the egg quest chain.",
      "Statuenrätsel und sechs Troll-Minibosse sind getrennte Routen. Minibosse für Jammal'ans Barriere, Drachenwesen vor Eranikus räumen. Hakkar erfordert Ei-Questkette."
    ],
    "bosses": [
      {
        "name": "Gasher",
        "wing": "Upper ring",
        "abilities": "Troll miniboss · barrier",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Mijan",
        "wing": "Upper ring",
        "abilities": "Troll miniboss · barrier",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Zolo",
        "wing": "Upper ring",
        "abilities": "Troll miniboss · barrier",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Hukku",
        "wing": "Upper ring",
        "abilities": "Troll miniboss · barrier",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Zul'Lor",
        "wing": "Upper ring",
        "abilities": "Troll miniboss · barrier",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Loro",
        "wing": "Upper ring",
        "abilities": "Troll miniboss · barrier",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Atal'alarion",
        "wing": "Lower ring",
        "abilities": "Statue puzzle · knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Jammal'an the Prophet",
        "wing": "Main",
        "abilities": "Heal · Hex · Ogom",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Ogom the Wretched",
        "wing": "Main",
        "abilities": "Shadow spells",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Dreamscythe",
        "wing": "Main",
        "abilities": "Dragonkin · acid breath",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Weaver",
        "wing": "Main",
        "abilities": "Dragonkin · acid breath",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Morphaz",
        "wing": "Main",
        "abilities": "Dragonkin · acid breath",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Hazzas",
        "wing": "Main",
        "abilities": "Dragonkin · acid breath",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Avatar of Hakkar",
        "wing": "Optional",
        "abilities": "Summoning · Hakkari Blood",
        "tip": [
          "Yumurta etkinliğinde Bloodkeeper'ları öldür, kanla dört alevi söndür; sonra Avatar'ı yen.",
          "Kill Bloodkeepers and use their blood to extinguish four flames, then defeat the Avatar.",
          "Bloodkeeper töten, mit Blut vier Flammen löschen und Avatar besiegen."
        ]
      },
      {
        "name": "Shade of Eranikus",
        "wing": "Main",
        "abilities": "Deep Slumber · poison",
        "tip": [
          "Zehir temizleme görevi belirle, tank üzerindeki birikimleri izle.",
          "Assign poison cleansing and watch stacks on the tank.",
          "Giftreinigung einteilen und Stapel am Tank beobachten."
        ]
      }
    ],
    "loot": [
      {
        "name": "Atal'alarion's Tusk Ring",
        "boss": "Atal'alarion",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Jammal'an's Gloves",
        "boss": "Jammal'an the Prophet",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Kilt of the Atal'ai Prophet",
        "boss": "Jammal'an the Prophet",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Embrace of the Wind Serpent",
        "boss": "Avatar of Hakkar",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Spire of Hakkar",
        "boss": "Avatar of Hakkar",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Dragon's Call",
        "boss": "Shade of Eranikus",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Blade of the Wretched",
        "boss": "Shade of Eranikus",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "The God Hakkar",
        "faction": "Both",
        "npc": "Yeh'kinya",
        "where": "Tanaris",
        "level": null,
        "goal": [
          "Ancient Egg zinciri sonrası Avatar etkinliğini tamamla.",
          "After Ancient Egg chain, complete the Avatar event.",
          "Nach Ancient Egg das Avatar-Ereignis abschließen."
        ]
      },
      {
        "name": "Into the Depths",
        "faction": "Both",
        "npc": "Marvon Rivetseeker",
        "where": "Tanaris",
        "level": null,
        "goal": [
          "Heykel sunağını incele.",
          "Investigate the altar.",
          "Altar untersuchen."
        ]
      },
      {
        "name": "Jammal'an the Prophet",
        "faction": "Both",
        "npc": "Atal'ai Exile",
        "where": "Hinterlands",
        "level": null,
        "goal": [
          "Jammal'an'ın başını getir.",
          "Bring Jammal'an's head.",
          "Jammal'ans Kopf bringen."
        ]
      },
      {
        "name": "The Essence of Eranikus",
        "faction": "Both",
        "npc": "Essence of Eranikus",
        "where": "Shade of Eranikus",
        "level": null,
        "goal": [
          "Essence'ı oda içindeki brazier'a teslim et.",
          "Turn the essence in at the brazier.",
          "Essenz am Kohlenbecken abgeben."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/109-sunken-temple"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "blackrock-depths",
    "name": "Blackrock Depths",
    "min": 52,
    "max": 60,
    "zone": "Blackrock Mountain",
    "coords": "35.2, 84.2",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/blackrock-depths/",
    "note": [
      "BRD çok uzun bir instance; Prison, Arena ve Emperor hedeflerini önceden seç. Shadowforge Key için ölü halde Franclorn Forgewright ile konuşup Ironfel zincirini tamamla. Grim Guzzler barı ve Lyceum ateşleri rota engelleridir.",
      "Choose Prison, Arena or Emperor objectives before a long run. Start Shadowforge Key as a ghost with Franclorn Forgewright, then obtain Ironfel. Grim Guzzler and Lyceum gates require their events.",
      "Prison-, Arena- oder Emperor-Ziel vorher wählen. Shadowforge Key als Geist bei Franclorn starten und Ironfel holen. Grim Guzzler und Lyceum benötigen Ereignisse."
    ],
    "bosses": [
      {
        "name": "High Interrogator Gerstahn",
        "wing": "",
        "abilities": "Mana Burn · Fear",
        "tip": [
          "Fear yüzünden başka mob gruplarını savaşa dahil etmemek için temiz alanda dövüş; uygun Fear koruması kullan.",
          "Fight in cleared space to avoid fear pulls; use available fear protection.",
          "In geräumtem Bereich kämpfen; verfügbaren Fear-Schutz nutzen."
        ]
      },
      {
        "name": "Lord Roccor",
        "wing": "",
        "abilities": "Earth shock",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Houndmaster Grebmar",
        "wing": "",
        "abilities": "Hounds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Ring of Law",
        "wing": "",
        "abilities": "Arena waves · random boss",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Pyromancer Loregrain",
        "wing": "",
        "abilities": "Fire spells",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "The Vault (Dark Keeper)",
        "wing": "",
        "abilities": "Vault key · construct adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Warder Stilgiss and Verek",
        "wing": "",
        "abilities": "Two targets",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Fineous Darkvire",
        "wing": "",
        "abilities": "Patrol · Ironfel",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Bael'Gar",
        "wing": "",
        "abilities": "Lava spawn adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Lord Incendius",
        "wing": "",
        "abilities": "Fire · knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "General Angerforge",
        "wing": "",
        "abilities": "Reinforcement waves",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Golem Lord Argelmach",
        "wing": "",
        "abilities": "Construct adds · lightning",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Ribbly Screwspigot",
        "wing": "",
        "abilities": "Bar adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Hurley Blackbreath",
        "wing": "",
        "abilities": "Barrel event",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Phalanx",
        "wing": "",
        "abilities": "Knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Plugger Spazzring",
        "wing": "",
        "abilities": "Bar aggro",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Ambassador Flamelash",
        "wing": "",
        "abilities": "Fire · spirits",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Panzor the Invincible (Rare)",
        "wing": "",
        "abilities": "Rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "The Seven",
        "wing": "",
        "abilities": "Sequential dwarf ghosts",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Magmus",
        "wing": "",
        "abilities": "Fire jets",
        "tip": [
          "Zararlı alanlardan çık; melee oyuncuları alan saldırısı sırasında geri çekilsin.",
          "Leave harmful ground effects; melee back out during area attacks.",
          "Schadensflächen verlassen; Nahkämpfer bei Flächenangriffen zurückweichen."
        ]
      },
      {
        "name": "Emperor Dagran Thaurissan",
        "wing": "",
        "abilities": "Avatar of Flame · Princess",
        "tip": [
          "Tank Emperor'u gruptan uzağa çevirsin; Princess'in iyileştirmelerini kes. Kurtarma görevi varsa Princess'i öldürme.",
          "Face Emperor away and interrupt Princess heals. Do not kill Princess if doing the rescue quest.",
          "Emperor wegdrehen, Heilung der Princess unterbrechen. Princess bei Rettungsquest nicht töten."
        ]
      }
    ],
    "loot": [
      {
        "name": "Key to the Prison Cells",
        "boss": "High Interrogator Gerstahn",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Savage Gladiator Chain",
        "boss": "Ring of Law",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Ironfel",
        "boss": "Fineous Darkvire",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Force of Magma",
        "boss": "Bael'Gar",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Flameweave Cuffs",
        "boss": "Lord Incendius",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Hand of Justice",
        "boss": "General Angerforge",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Second Wind",
        "boss": "Golem Lord Argelmach",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Chest of The Seven",
        "boss": "The Seven",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Ironfoe",
        "boss": "Emperor Dagran Thaurissan",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Emperor's Seal",
        "boss": "Emperor Dagran Thaurissan",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "Dark Iron Legacy",
        "faction": "Both",
        "npc": "Franclorn Forgewright (ghost)",
        "where": "Blackrock Mountain",
        "level": null,
        "goal": [
          "Fineous'tan Ironfel al ve Thaurissan heykeline götür.",
          "Take Ironfel from Fineous to Thaurissan's statue.",
          "Ironfel von Fineous zur Thaurissan-Statue bringen."
        ]
      },
      {
        "name": "Attunement to the Core",
        "faction": "Both",
        "npc": "Lothos Riftwaker",
        "where": "Blackrock Mountain",
        "level": null,
        "goal": [
          "MC portalı yakınındaki Core Fragment'i al.",
          "Loot Core Fragment by the Molten Core portal.",
          "Core Fragment beim MC-Portal holen."
        ]
      },
      {
        "name": "The Last Element",
        "faction": "Horde",
        "npc": "Shadowmage Vivian Lagrave",
        "where": "Kargath",
        "level": null,
        "goal": [
          "10 Essence of the Elements topla.",
          "Collect ten Essence of the Elements.",
          "Zehn Essence of the Elements sammeln."
        ]
      },
      {
        "name": "The Fate of the Kingdom",
        "faction": "Alliance",
        "npc": "King Magni (chain)",
        "where": "Ironforge",
        "level": null,
        "goal": [
          "Emperor'u yen, Princess Moira'yı hayatta bırak.",
          "Defeat Emperor; spare Princess Moira.",
          "Emperor besiegen; Princess Moira verschonen."
        ]
      },
      {
        "name": "The Royal Rescue",
        "faction": "Horde",
        "npc": "Thrall (chain)",
        "where": "Orgrimmar",
        "level": null,
        "goal": [
          "Emperor'u yen, Princess'i hayatta bırak.",
          "Defeat Emperor; spare Princess.",
          "Emperor besiegen; Princess verschonen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/230-blackrock-depths"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": [
      [
        "Lyceum'da torch taşıyanları bul ve iki brazier'ı yak.",
        "Find torch bearers and light both Lyceum braziers.",
        "Fackelträger finden und beide Lyceum-Feuer entzünden."
      ]
    ]
  },
  {
    "id": "lower-blackrock",
    "name": "Lower Blackrock Spire",
    "min": 55,
    "max": 60,
    "zone": "Blackrock Mountain",
    "coords": "35.2, 84.2",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/lower-blackrock-spire/",
    "note": [
      "Orc ve ogre mob gruplarını kontrollü çek. Seal of Ascension için Vaelan'dan görev al; Omokk, Voone ve Wyrmthalak gem'leri ile Unadorned Seal toplanır.",
      "Control orc and ogre pulls. Start Seal of Ascension with Vaelan; collect gems from Omokk, Voone, Wyrmthalak and an Unadorned Seal.",
      "Ork- und Ogergruppen kontrollieren. Seal of Ascension bei Vaelan starten; Edelsteine von Omokk, Voone und Wyrmthalak sowie Unadorned Seal sammeln."
    ],
    "bosses": [
      {
        "name": "Highlord Omokk",
        "wing": "",
        "abilities": "Knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Shadow Hunter Vosh'gajin",
        "wing": "",
        "abilities": "Hex · curse",
        "tip": [
          "Varsa curse/magic dispel kullan; healer etkilenen oyuncuları takip etsin.",
          "Use available curse or magic removal; healer tracks affected players.",
          "Verfügbaren Fluch- oder Magiebann nutzen; betroffene Spieler heilen."
        ]
      },
      {
        "name": "War Master Voone",
        "wing": "",
        "abilities": "Cleave · throw",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Mor Grayhoof (Quest)",
        "wing": "",
        "abilities": "Summon · forms",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Mother Smolderweb",
        "wing": "",
        "abilities": "Poison · spiderlings",
        "tip": [
          "Zehir temizleme görevi belirle, tank üzerindeki birikimleri izle.",
          "Assign poison cleansing and watch stacks on the tank.",
          "Giftreinigung einteilen und Stapel am Tank beobachten."
        ]
      },
      {
        "name": "Crystal Fang (Rare)",
        "wing": "",
        "abilities": "Rare · poison",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Urok Doomhowl (Summoned)",
        "wing": "",
        "abilities": "Pike event · waves",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Quartermaster Zigris",
        "wing": "",
        "abilities": "Bombs · ranged",
        "tip": [
          "Zararlı alanlardan çık; melee oyuncuları alan saldırısı sırasında geri çekilsin.",
          "Leave harmful ground effects; melee back out during area attacks.",
          "Schadensflächen verlassen; Nahkämpfer bei Flächenangriffen zurückweichen."
        ]
      },
      {
        "name": "Halycon",
        "wing": "",
        "abilities": "Worg adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Gizrul the Slavener",
        "wing": "",
        "abilities": "Worg follow-up",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Overlord Wyrmthalak",
        "wing": "",
        "abilities": "Cleave · reinforcement adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Bannok Grimaxe",
        "wing": "",
        "abilities": "Rare encounter",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Spirestone Butcher",
        "wing": "",
        "abilities": "Rare encounter",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Spirestone Battle Lord",
        "wing": "",
        "abilities": "Rare encounter",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Spirestone Lord Magus",
        "wing": "",
        "abilities": "Rare encounter",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Ghok Bashguud",
        "wing": "",
        "abilities": "Rare encounter",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      }
    ],
    "loot": [
      {
        "name": "Omokk's Girth Restrainer",
        "boss": "Highlord Omokk",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Vosh'gajin's Strand",
        "boss": "Shadow Hunter Vosh'gajin",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Voone's Vice Grips",
        "boss": "War Master Voone",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Smolderweb's Eye",
        "boss": "Mother Smolderweb",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Urok's Doomhowl",
        "boss": "Urok Doomhowl (Summoned)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Slaghide Gauntlets",
        "boss": "Gizrul the Slavener",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Blackhand Doomsaw",
        "boss": "Overlord Wyrmthalak",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "Seal of Ascension",
        "faction": "Both",
        "npc": "Vaelan",
        "where": "LBRS ledge",
        "level": null,
        "goal": [
          "Üç boss gem'ini ve Unadorned Seal'i topla; Emberstrife takip görevini tamamla.",
          "Collect three boss gems and Unadorned Seal; complete Emberstrife follow-up.",
          "Drei Bossedelsteine und Unadorned Seal sammeln; Emberstrife-Folgequest abschließen."
        ]
      },
      {
        "name": "Urok Doomhowl",
        "faction": "Both",
        "npc": "Warosh",
        "where": "LBRS",
        "level": null,
        "goal": [
          "Omokk'un başı ve Roughshod Pike ile Urok'u çağır.",
          "Summon Urok using Omokk's head and Roughshod Pike.",
          "Urok mit Omokks Kopf und Roughshod Pike beschwören."
        ]
      },
      {
        "name": "The Pack Mistress",
        "faction": "Both",
        "npc": "Kibler",
        "where": "Flame Crest",
        "level": null,
        "goal": [
          "Halycon'ı yen.",
          "Defeat Halycon.",
          "Halycon besiegen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/229-blackrock-spire"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "upper-blackrock",
    "name": "Upper Blackrock Spire",
    "min": 58,
    "max": 60,
    "zone": "Blackrock Mountain",
    "coords": "35.2, 84.2",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/upper-blackrock-spire/",
    "note": [
      "Classic'te 10 oyuncu ve Seal of Ascension ile açılan üst kapı. Forever'da güncel giriş şartlarını doğrula. Rookery yumurtalarını yanlışlıkla kırma, Rend dalgalarından önce mana doldur.",
      "Classic uses ten players and a Seal of Ascension door. Verify current Forever access. Avoid accidental Rookery eggs; rest before Rend waves.",
      "Classic nutzt zehn Spieler und Seal of Ascension. Aktuellen Forever-Zugang prüfen. Rookery-Eier nicht versehentlich auslösen; vor Rend regenerieren."
    ],
    "bosses": [
      {
        "name": "Pyroguard Emberseer",
        "wing": "",
        "abilities": "Fire · jailers",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Solakar Flamewreath",
        "wing": "",
        "abilities": "Rookery waves",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Jed Runewatcher (Rare)",
        "wing": "",
        "abilities": "Rare caster",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Goraluk Anvilcrack",
        "wing": "",
        "abilities": "Melee · knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Warchief Rend Blackhand",
        "wing": "",
        "abilities": "Arena waves · Gyth",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "The Beast",
        "wing": "",
        "abilities": "Fear · fire",
        "tip": [
          "Fear yüzünden başka mob gruplarını savaşa dahil etmemek için temiz alanda dövüş; uygun Fear koruması kullan.",
          "Fight in cleared space to avoid fear pulls; use available fear protection.",
          "In geräumtem Bereich kämpfen; verfügbaren Fear-Schutz nutzen."
        ]
      },
      {
        "name": "Lord Valthalak (Quest)",
        "wing": "",
        "abilities": "Summoned · adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "General Drakkisath",
        "wing": "",
        "abilities": "Conflagration · guards",
        "tip": [
          "İki muhafızı önce kontrol et veya öldür. Classic kite rotası kullanılıyorsa görevleri önceden belirle; tank Conflagration sonrası threat'i güvenceye alsın.",
          "Control or kill both guards first. If using the Classic kite strategy, assign roles beforehand; recover threat after Conflagration.",
          "Beide Wachen zuerst kontrollieren oder töten. Bei Classic-Kite Rollen vorher verteilen; Bedrohung nach Conflagration sichern."
        ]
      }
    ],
    "loot": [
      {
        "name": "Eye of the Emberseer",
        "boss": "Pyroguard Emberseer",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Flamewreath Robes",
        "boss": "Solakar Flamewreath",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Briarwood Reed",
        "boss": "Jed Runewatcher (Rare)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Dal'Rend's Sacred Charge",
        "boss": "Warchief Rend Blackhand",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Dal'Rend's Tribal Guardian",
        "boss": "Warchief Rend Blackhand",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Finkle's Skinner",
        "boss": "The Beast",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Bloodmoon Cloak",
        "boss": "The Beast",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Draconian Deflector",
        "boss": "General Drakkisath",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Painweaver Band",
        "boss": "General Drakkisath",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Recipe: Flask of the Titans",
        "boss": "General Drakkisath",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "Blackhand's Command",
        "faction": "Both",
        "npc": "Scarshield Quartermaster (item)",
        "where": "Blackrock Mountain",
        "level": null,
        "goal": [
          "UBRS sonundaki orb ile etkileşime gir.",
          "Touch the orb at the end of UBRS.",
          "Orb am Ende von UBRS benutzen."
        ]
      },
      {
        "name": "Eye of the Emberseer",
        "faction": "Both",
        "npc": "Duke Hydraxis",
        "where": "Azshara",
        "level": null,
        "goal": [
          "Emberseer'in gözünü getir.",
          "Recover Eye of the Emberseer.",
          "Eye of the Emberseer beschaffen."
        ]
      },
      {
        "name": "For The Horde!",
        "faction": "Horde",
        "npc": "Thrall",
        "where": "Orgrimmar",
        "level": null,
        "goal": [
          "Rend'in başını getir.",
          "Bring Rend's head.",
          "Rends Kopf bringen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/229-blackrock-spire"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": [
      [
        "Seal of Ascension taşıyan grup üyesini doğrula.",
        "Confirm a party member has Seal of Ascension.",
        "Gruppenmitglied mit Seal of Ascension bestätigen."
      ]
    ]
  },
  {
    "id": "dire-maul",
    "name": "Dire Maul",
    "min": 54,
    "max": 60,
    "zone": "Feralas",
    "coords": "58.9, 41.5",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/dire-maul/",
    "note": [
      "East'te Pusillin'i takip edip Crescent Key al; North/West kapıları için kullan. North'ta Tribute rotası seçildiyse muhafızları öldürme; West'te beş pylon'u temizle.",
      "Follow Pusillin in East for Crescent Key. Use it for North/West. For North Tribute skip guards; clear five pylons in West.",
      "Pusillin im Osten für Crescent Key folgen. Schlüssel für Nord/West. Bei Tribute Wachen umgehen; fünf Pylonen im Westen räumen."
    ],
    "bosses": [
      {
        "name": "Pusillin",
        "wing": "East",
        "abilities": "Chase · imp adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Lethtendris and Pimgib",
        "wing": "East",
        "abilities": "Caster pair",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Hydrospawn",
        "wing": "East",
        "abilities": "Water adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Zevrim Thornhoof",
        "wing": "East",
        "abilities": "Sacrifice",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Alzzin the Wildshaper",
        "wing": "East",
        "abilities": "Forms · imp adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Tendris Warpwood",
        "wing": "West",
        "abilities": "Roots · patrol",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Illyanna Ravenoak",
        "wing": "West",
        "abilities": "Bear · ranged",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Magister Kalendris",
        "wing": "West",
        "abilities": "Dominate Mind",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Tsu'zee (Rare)",
        "wing": "West",
        "abilities": "Rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Immol'thar",
        "wing": "West",
        "abilities": "Five pylons · eye adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Prince Tortheldrin",
        "wing": "West",
        "abilities": "Whirlwind",
        "tip": [
          "Zararlı alanlardan çık; melee oyuncuları alan saldırısı sırasında geri çekilsin.",
          "Leave harmful ground effects; melee back out during area attacks.",
          "Schadensflächen verlassen; Nahkämpfer bei Flächenangriffen zurückweichen."
        ]
      },
      {
        "name": "Lord Hel'nurath (Quest)",
        "wing": "West",
        "abilities": "Summoned · warlock quest",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Guard Mol'dar",
        "wing": "North",
        "abilities": "Tribute skip · melee",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Stomper Kreeg",
        "wing": "North",
        "abilities": "Tribute skip",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Guard Fengus",
        "wing": "North",
        "abilities": "Tribute skip",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Guard Slip'kik",
        "wing": "North",
        "abilities": "Trap · Tribute skip",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Captain Kromcrush",
        "wing": "North",
        "abilities": "Ogre suit · adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "King Gordok and Cho'Rush",
        "wing": "North",
        "abilities": "Heal · charge",
        "tip": [
          "Tribute hedefinde Cho'Rush'u öldürme; healer cast'lerini kes ve King'e odaklan. Normal clear'da iki hedefi kontrol et.",
          "For Tribute, keep Cho'Rush alive; interrupt heals and focus the king. Control both for a normal clear.",
          "Bei Tribute Cho'Rush verschonen; Heilung unterbrechen und König fokussieren. Bei normalem Clear beide kontrollieren."
        ]
      }
    ],
    "loot": [
      {
        "name": "Crescent Key",
        "boss": "Pusillin",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Lethtendris's Wand",
        "boss": "Lethtendris and Pimgib",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Quel'dorai Channeling Rod",
        "boss": "Hydrospawn",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Satyr's Bow",
        "boss": "Zevrim Thornhoof",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Clever Hat",
        "boss": "Alzzin the Wildshaper",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Kreeg's Mug",
        "boss": "Stomper Kreeg",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Kromcrush's Chestplate",
        "boss": "Captain Kromcrush",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Crown of the Ogre King",
        "boss": "King Gordok and Cho'Rush",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Barbarous Blade",
        "boss": "King Gordok and Cho'Rush",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "Pusillin and the Elder Azj'Tordin",
        "faction": "Both",
        "npc": "Azj'Tordin",
        "where": "Feralas",
        "level": null,
        "goal": [
          "Pusillin'i takip et ve Book of Incantations al.",
          "Follow Pusillin and obtain Book of Incantations.",
          "Pusillin folgen und Book of Incantations holen."
        ]
      },
      {
        "name": "Lethtendris's Web",
        "faction": "Both",
        "npc": "Latronicus Moonspear / Talo Thornhoof",
        "where": "Feralas",
        "level": null,
        "goal": [
          "Lethtendris'ten ağını al.",
          "Loot Lethtendris's Web.",
          "Lethtendris's Web holen."
        ]
      },
      {
        "name": "The Madness Within",
        "faction": "Both",
        "npc": "Shen'dralar Ancient",
        "where": "Dire Maul West",
        "level": null,
        "goal": [
          "Immol'thar ve Prince Tortheldrin'i yen.",
          "Defeat Immol'thar and Prince Tortheldrin.",
          "Immol'thar und Prince Tortheldrin besiegen."
        ]
      },
      {
        "name": "Free Knot!",
        "faction": "Both",
        "npc": "Knot Thimblejack",
        "where": "Dire Maul North",
        "level": null,
        "goal": [
          "Gordok Shackle Key ile Knot'u serbest bırak.",
          "Free Knot with Gordok Shackle Key.",
          "Knot mit Gordok Shackle Key befreien."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/429-dire-maul"
      ],
      [
        "Classic · East",
        "https://www.warcrafttavern.com/wow-classic/guides/dire-maul-east/"
      ],
      [
        "Classic · West",
        "https://www.warcrafttavern.com/wow-classic/guides/dire-maul-west/"
      ],
      [
        "Classic · North",
        "https://www.warcrafttavern.com/wow-classic/guides/dire-maul-north/"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": [
      [
        "Tribute için Frost Oil, Thorium Widget ve ogre suit malzemelerini kontrol et.",
        "Check Frost Oil, Thorium Widget and ogre suit materials for Tribute.",
        "Frostöl, Thoriumapparat und Ogeranzugmaterialien für Tribute prüfen."
      ]
    ]
  },
  {
    "id": "scholomance",
    "name": "Scholomance",
    "min": 58,
    "max": 60,
    "zone": "Western Plaguelands",
    "coords": "69.8, 76.0",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/scholomance/",
    "note": [
      "Classic Skeleton Key zinciri veya uygun kapı açma yeteneği gerekir. Altı yan odayı temizlemeden Darkmaster Gandling ortaya çıkmaz. Kirtonos için Blood of Innocents hazırlığı yap.",
      "Classic Skeleton Key chain or suitable lock opening is needed. Clear six side rooms to spawn Gandling. Bring Blood of Innocents for Kirtonos.",
      "Classic Skeleton Key oder passende Schlossöffnung. Sechs Nebenräume für Gandling räumen. Blood of Innocents für Kirtonos vorbereiten."
    ],
    "bosses": [
      {
        "name": "Kirtonos the Herald",
        "wing": "",
        "abilities": "Summon · knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Jandice Barov",
        "wing": "",
        "abilities": "Illusions",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Rattlegore",
        "wing": "",
        "abilities": "Heavy melee",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Marduk Blackpool",
        "wing": "",
        "abilities": "Shadow spells",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Vectus",
        "wing": "",
        "abilities": "Fire spells",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Ras Frostwhisper",
        "wing": "",
        "abilities": "Frostbolt · fear",
        "tip": [
          "Fear yüzünden başka mob gruplarını savaşa dahil etmemek için temiz alanda dövüş; uygun Fear koruması kullan.",
          "Fight in cleared space to avoid fear pulls; use available fear protection.",
          "In geräumtem Bereich kämpfen; verfügbaren Fear-Schutz nutzen."
        ]
      },
      {
        "name": "Kormok (Quest)",
        "wing": "",
        "abilities": "Summon · skeleton adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Instructor Malicia",
        "wing": "",
        "abilities": "Heal · Renew",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Doctor Theolen Krastinov",
        "wing": "",
        "abilities": "Bleed · frenzy",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Lorekeeper Polkelt",
        "wing": "",
        "abilities": "Poison · disease",
        "tip": [
          "Zehir temizleme görevi belirle, tank üzerindeki birikimleri izle.",
          "Assign poison cleansing and watch stacks on the tank.",
          "Giftreinigung einteilen und Stapel am Tank beobachten."
        ]
      },
      {
        "name": "The Ravenian",
        "wing": "",
        "abilities": "Cleave · knockback",
        "tip": [
          "Tank frontal saldırıları gruptan uzağa çevirsin; diğer oyuncular arkada veya yanda kalsın.",
          "Face frontal attacks away; other players stay behind or to the side.",
          "Frontalangriffe wegdrehen; andere Spieler seitlich oder hinten bleiben."
        ]
      },
      {
        "name": "Lord Alexei Barov",
        "wing": "",
        "abilities": "Aura · guards",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Lady Illucia Barov",
        "wing": "",
        "abilities": "Fear · silence",
        "tip": [
          "Fear yüzünden başka mob gruplarını savaşa dahil etmemek için temiz alanda dövüş; uygun Fear koruması kullan.",
          "Fight in cleared space to avoid fear pulls; use available fear protection.",
          "In geräumtem Bereich kämpfen; verfügbaren Fear-Schutz nutzen."
        ]
      },
      {
        "name": "Darkmaster Gandling",
        "wing": "",
        "abilities": "Shadow Portal · room adds",
        "tip": [
          "Işınlanan oyuncu yan odadaki iskeletleri temizleyip gruba dönsün. Healer ve tank ayrılırsa hayatta kalma cooldown'ları kullan.",
          "Teleported players kill room skeletons and return. Use survival cooldowns if tank and healer are separated.",
          "Teleportierte Spieler töten Raum-Skelette und kehren zurück. Bei getrenntem Tank/Heiler Überlebens-CDs nutzen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Gargoyle Slashers",
        "boss": "Kirtonos the Herald",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Dreadmist Mantle",
        "boss": "Jandice Barov",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Bone Golem Shoulders",
        "boss": "Rattlegore",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Alanna's Embrace",
        "boss": "Ras Frostwhisper",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Barovian Family Sword",
        "boss": "Lord Alexei Barov",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Headmaster's Charge",
        "boss": "Darkmaster Gandling",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Dreadmist Mask",
        "boss": "Darkmaster Gandling",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "The Key to Scholomance",
        "faction": "Both",
        "npc": "Alchemist Arbington / Apothecary Dithers",
        "where": "Western Plaguelands",
        "level": null,
        "goal": [
          "Skeleton Key zincirini tamamla.",
          "Complete Skeleton Key chain.",
          "Skeleton-Key-Questkette abschließen."
        ]
      },
      {
        "name": "Kirtonos the Herald",
        "faction": "Both",
        "npc": "Eva Sarkhoff (chain)",
        "where": "Caer Darrow",
        "level": null,
        "goal": [
          "Blood of Innocents ile Kirtonos'u çağır.",
          "Summon Kirtonos with Blood of Innocents.",
          "Kirtonos mit Blood of Innocents beschwören."
        ]
      },
      {
        "name": "The Butcher",
        "faction": "Both",
        "npc": "Eva Sarkhoff",
        "where": "Caer Darrow",
        "level": null,
        "goal": [
          "Krastinov'u yen ve kalıntıları yak.",
          "Defeat Krastinov and burn remains.",
          "Krastinov besiegen und Überreste verbrennen."
        ]
      },
      {
        "name": "Barov Family Fortune",
        "faction": "Both",
        "npc": "Alexi / Weldon Barov",
        "where": "Western Plaguelands",
        "level": null,
        "goal": [
          "Dört Barov tapusunu topla.",
          "Collect four Barov deeds.",
          "Vier Barov-Urkunden sammeln."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/289-scholomance"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  },
  {
    "id": "stratholme",
    "name": "Stratholme",
    "min": 58,
    "max": 60,
    "zone": "Eastern Plaguelands",
    "coords": "30.9, 15.2",
    "flight": "",
    "clear": null,
    "entry": null,
    "totalQuests": null,
    "classic": true,
    "sourceKind": "classic",
    "source": "https://www.warcrafttavern.com/wow-classic/guides/stratholme/",
    "note": [
      "Living ana giriş, Undead service gate (48.3, 21.8); Classic Key to the City Barthilas'tan alınır. Baron için üç zigguratın acolyte'larını temizle, abomination ve Ramstein dalgalarını tamamla.",
      "Living main entrance; Undead service gate (48.3, 21.8). Classic Key to the City from Barthilas. For Baron clear all three ziggurat acolytes, abominations and Ramstein waves.",
      "Living-Haupteingang; Undead-Diensttor (48.3, 21.8). Der Classic-Schlüssel zur Stadt von Barthilas. Für Baron drei Ziggurats, Abominations und Ramstein-Wellen räumen."
    ],
    "bosses": [
      {
        "name": "Skul (Rare)",
        "wing": "Living",
        "abilities": "Rare caster",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Stratholme Courier",
        "wing": "Living",
        "abilities": "Mailbox event",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Fras Siabi",
        "wing": "Living",
        "abilities": "Summoned · tobacco crate",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Hearthsinger Forresten (Rare)",
        "wing": "Living",
        "abilities": "Rare",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "The Unforgiven",
        "wing": "Living",
        "abilities": "Ambush · adds",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Timmy the Cruel",
        "wing": "Living",
        "abilities": "Ghoul ambush",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Cannon Master Willey",
        "wing": "Living",
        "abilities": "Cannon · riflemen",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Archivist Galford",
        "wing": "Living",
        "abilities": "Fire spells",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Balnazzar",
        "wing": "Living",
        "abilities": "Transformation · Fear",
        "tip": [
          "Fear yüzünden başka mob gruplarını savaşa dahil etmemek için temiz alanda dövüş; uygun Fear koruması kullan.",
          "Fight in cleared space to avoid fear pulls; use available fear protection.",
          "In geräumtem Bereich kämpfen; verfügbaren Fear-Schutz nutzen."
        ]
      },
      {
        "name": "Postmaster Malown (Summoned)",
        "wing": "Living",
        "abilities": "Mailbox keys",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Nerub'enkan",
        "wing": "Undead",
        "abilities": "Crypt scarabs",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      },
      {
        "name": "Baroness Anastari",
        "wing": "Undead",
        "abilities": "Possession",
        "tip": [
          "Possession sırasında ele geçirilen oyuncuyu öldürmeden canını düşürerek kontrolü kır; healer sonra iyileştirsin.",
          "Break possession by lowering the controlled player's health without killing them; heal afterward.",
          "Besessenheit durch Senken der Spieler-LP brechen, ohne ihn zu töten; danach heilen."
        ]
      },
      {
        "name": "Maleki the Pallid",
        "wing": "Undead",
        "abilities": "Drain Life · Frost",
        "tip": [
          "Kesilebilir büyüler için interrupt sırası belirle, tankın görüş hattını koru.",
          "Assign interrupts for interruptible casts and maintain line of sight to the tank.",
          "Unterbrechungen einteilen und Sichtlinie zum Tank halten."
        ]
      },
      {
        "name": "Magistrate Barthilas",
        "wing": "Undead",
        "abilities": "Knockback",
        "tip": [
          "Tank duvara veya temiz alana sırtını versin; savrulunca hedefi yeniden kontrol etsin.",
          "Tank with a wall or cleared space behind; regain control after knockback.",
          "Tank mit Wand oder freiem Raum im Rücken; nach Rückstoß Kontrolle sichern."
        ]
      },
      {
        "name": "Black Guard Swordsmith (Summoned)",
        "wing": "Undead",
        "abilities": "Blacksmith plans",
        "tip": [
          "Boss'a geçmeden yakındaki mob gruplarını temizle. Tank ani hasar için savunma yeteneklerini saklasın; healer tankın canını yüksek tutsun.",
          "Clear nearby packs first. Save tank defensives for damage spikes and keep tank health high.",
          "Nahe Gruppen zuerst räumen. Tank-CDs für Schadensspitzen sparen und Tank hochheilen."
        ]
      },
      {
        "name": "Stonespine (Rare)",
        "wing": "Undead",
        "abilities": "Rare gargoyle",
        "tip": [
          "İsteğe bağlı/nadir karşılaşma. Spawn varsa çevreyi temizle; her koşuda bulunması garanti değil.",
          "Optional/rare encounter. Clear surroundings if present; not guaranteed each run.",
          "Optionaler/seltener Gegner. Umgebung räumen, falls vorhanden; nicht garantiert."
        ]
      },
      {
        "name": "Ramstein the Gorger",
        "wing": "Undead",
        "abilities": "Knockback · subsequent waves",
        "tip": [
          "Etkinlikten önce mana doldur; dalgaları tankta topla, yeni dalgadan önce kalanları indir.",
          "Rest before the event; gather waves and finish remaining mobs before the next wave.",
          "Vor Ereignis regenerieren; Wellen sammeln und restliche Gegner zuerst beseitigen."
        ]
      },
      {
        "name": "Baron Rivendare",
        "wing": "Undead",
        "abilities": "Unholy Aura · skeletons",
        "tip": [
          "Ek düşmanları tankta topla; önce tehlikeli caster ve healer hedeflerini indir.",
          "Gather adds on the tank; prioritize dangerous casters and healers.",
          "Adds am Tank sammeln; gefährliche Zauberer und Heiler priorisieren."
        ]
      }
    ],
    "loot": [
      {
        "name": "Piccolo of the Flaming Fire",
        "boss": "Hearthsinger Forresten (Rare)",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Mask of the Unforgiven",
        "boss": "The Unforgiven",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Willey's Portable Howitzer",
        "boss": "Cannon Master Willey",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Grand Crusader's Helm",
        "boss": "Balnazzar",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Crypt Stalker Leggings",
        "boss": "Nerub'enkan",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Chitinous Plate Legguards",
        "boss": "Baroness Anastari",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Key to the City",
        "boss": "Magistrate Barthilas",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Deathcharger's Reins",
        "boss": "Baron Rivendare",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Runeblade of Baron Rivendare",
        "boss": "Baron Rivendare",
        "sample": "",
        "type": "classic"
      },
      {
        "name": "Dreadmist Leggings",
        "boss": "Baron Rivendare",
        "sample": "",
        "type": "classic"
      }
    ],
    "quests": [
      {
        "name": "The Archivist",
        "faction": "Both",
        "npc": "Duke Nicholas Zverenhoff",
        "where": "Light's Hope Chapel",
        "level": null,
        "goal": [
          "Archivist'i öldür ve arşivi yak.",
          "Kill Archivist and burn archive.",
          "Archivar töten und Archiv verbrennen."
        ]
      },
      {
        "name": "The Truth Comes Crashing Down",
        "faction": "Both",
        "npc": "Head of Balnazzar",
        "where": "Stratholme Living",
        "level": null,
        "goal": [
          "Balnazzar'ın başını teslim et.",
          "Turn in Balnazzar's head.",
          "Balnazzars Kopf abgeben."
        ]
      },
      {
        "name": "Above and Beyond",
        "faction": "Both",
        "npc": "Duke Nicholas Zverenhoff",
        "where": "Light's Hope Chapel",
        "level": null,
        "goal": [
          "Baron Rivendare'ın başını getir.",
          "Return Baron Rivendare's head.",
          "Baron Rivendares Kopf bringen."
        ]
      },
      {
        "name": "The Medallion of Faith",
        "faction": "Both",
        "npc": "Aurius (chain)",
        "where": "Stratholme",
        "level": null,
        "goal": [
          "Medallion'u bul ve Aurius'a teslim et.",
          "Find medallion and deliver to Aurius.",
          "Medaillon finden und zu Aurius bringen."
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "ForeverDB · Forever client / loot cross-check",
        "https://foreverdb.net/dungeon/329-stratholme"
      ],
      [
        "Classic · Living",
        "https://www.warcrafttavern.com/wow-classic/guides/stratholme-living/"
      ],
      [
        "Classic · Undead",
        "https://www.warcrafttavern.com/wow-classic/guides/stratholme-undead/"
      ],
      [
        "Warcraft Tavern · Classic quests",
        "https://www.warcrafttavern.com/wow-classic/guides/list-of-all-dungeon-quests/"
      ]
    ],
    "prep": []
  }
];
