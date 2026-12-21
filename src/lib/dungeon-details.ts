import {wingQuestNames} from "./forever/instance-quest-identities";
import {wingDefinition} from "./forever/instance-model";
import {classicDungeonDetails} from "./classic-dungeon-details";
import {auditedQuests} from "./dungeon-quest-improvements";
import {auditedEncounters} from "./dungeon-encounter-audit";
import {rfkQuests,rfkSources,rfkGuideLoot,rfkRareBosses} from "./rfk-guide";
// Selected factual records from indexed ForeverDB pages and its dungeon overview, checked 2026-12-05.
// Counts and samples belong to the retrieved snapshots, not live synchronization.
// Strategy notes are explicitly Classic reference or editorial preparation advice.
export type LocalText=readonly [string,string,string];
export type DungeonDetail={id:string;name:string;source:string;alternate?:string;min:number;max:number;entry:number|null;zone:string;coords:string;flight:string;clear:string|null;totalQuests:number|null;sourceKind?:"guide"|"classic";prep?:LocalText[];classic:boolean;note:LocalText;bosses:{name:string;wing:string;tip:LocalText|null;abilities?:string;strategySource?:string}[];loot:{name:string;boss:string;sample:string;type:string;slot?:string;itemType?:string;requiredLevel?:number;source?:string}[];quests:{name:string;level:number|null;faction:string;npc:string;where:string;goal:LocalText;minLevel?:number|null;turnIn?:string;rewards?:string[];id?:number;phase?:"before"|"inside"|"entrance"|"outdoor";className?:string;prerequisite?:string;source?:string;rewardNote?:LocalText}[];extra:string[];strategySources?:[string,string][];encounterNotice?:LocalText};
function mergeRfkLoot(observed:DungeonDetail["loot"]):DungeonDetail["loot"]{
 const known=new Set(observed.map(l=>l.name));
 const listed=Object.entries(rfkGuideLoot).flatMap(([boss,names])=>names.filter(name=>!known.has(name)).map(name=>({name,boss,sample:"",type:"guide"})));
 return [...observed,...listed];
}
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
    "totalQuests": null,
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
          "Büyü kullanan iki add'i crowd control ile etkisiz bırak veya önce öldür. Dominate Mind büyüsüne interrupt at; kontrol edilen takım arkadaşına zarar verme.",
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
      }, ...rfkRareBosses
    ],
    "loot": mergeRfkLoot([{"name":"Batwing Mantle","boss":"Blind Hunter (Rare)","sample":"","type":"seen"},{"name":"Stygian Bone Amulet","boss":"Blind Hunter (Rare)","sample":"","type":"seen"},{"name":"Roogug's Severed Head","boss":"Roogug","sample":"","type":"seen"},{"name":"Quilrager Throwing Axe","boss":"Agathelos the Raging","sample":"7/15","type":"seen"},{"name":"Razorflank's Heart","boss":"Charlga Razorflank","sample":"6/15","type":"seen"},{"name":"Small Scroll","boss":"Charlga Razorflank","sample":"6/15","type":"seen"},{"name":"Kraul Guano","boss":"","sample":"3/13","type":"seen"}]),
    "quests": rfkQuests,
    "extra": [],
    "strategySources": [...rfkSources, ["Icy Veins · Forever boss guide","https://www.icy-veins.com/wow-forever/razorfen-kraul-guide"],["Wowhead · Classic strategies","https://www.wowhead.com/classic/guide/razorfen-kraul-dungeon-strategy-wow-classic"]],
    "prep": [
      [
        "Warrior görevi varsa Roogug'u atlama; son boss sonrası Alliance görevi ve Willix escort için çadırı ziyaret et.",
        "Do not skip Roogug if a Warrior needs the quest; visit the lower camp after Charlga for Alliance and Willix quests.",
        "Roogug bei Kriegerquest nicht überspringen; nach Charlga das untere Lager für Allianz-Quest und Willix besuchen."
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
        "boss": "Shadetooth",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Dervish Bracers",
        "boss": "",
        "sample": "8×",
        "type": "seen"
      },
      {
        "name": "Saltscale Girdle",
        "boss": "Saltspine",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Garb of Florid Feathers",
        "boss": "Shadetooth",
        "sample": "",
        "type": "guide"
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
        "npc": "Borstan",
        "where": "Orgrimmar · 57.2, 53.3",
        "goal": [
          "Thicket Raptor Meat topla; adet ve NPC doğrulanmalı.",
          "Collect Thicket Raptor Meat; verify count and NPC.",
          "Thicket Raptor Meat sammeln; Anzahl und NPC prüfen."
        ],
        "rewards": [
          "Satchel of Potions",
          "Serrated Raptor Claw"
        ]
      },
      {
        "name": "Songblade Search",
        "faction": "Alliance",
        "level": null,
        "minLevel": null,
        "npc": "Dorin Songblade",
        "where": "Redridge · 25.6, 46.6",
        "goal": [
          "Görevi al; hedefi oyun içinde kontrol et.",
          "Accept and check objective.",
          "Annehmen und Ziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Horrors in the Highland",
        "faction": "Alliance",
        "level": null,
        "minLevel": null,
        "npc": "Rethiel the Greenwarden",
        "where": "Wetlands · 56.2, 40.6",
        "goal": [
          "Highland Horror görev karşılaşması.",
          "Highland Horror quest encounter.",
          "Highland Horror-Questkampf."
        ],
        "rewards": [
          "Ironwood Destroyer",
          "Curl of Life",
          "Hornbeam Heft"
        ]
      },
      {
        "name": "Lost in the Lickter Things",
        "faction": "Alliance",
        "level": null,
        "minLevel": null,
        "npc": "Caitlin Grassman",
        "where": "Menethil · 11.8, 58.6",
        "goal": [
          "Görev hedefini kontrol et.",
          "Check quest objective.",
          "Questziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Lost Relic Carry",
        "faction": "Alliance",
        "level": null,
        "minLevel": null,
        "npc": "Titan Relic",
        "where": "Relic Guardian drop",
        "goal": [
          "Titan Relic ile görevi başlat.",
          "Start with Titan Relic.",
          "Mit Titan Relic starten."
        ],
        "rewards": []
      },
      {
        "name": "Elder Knowledge",
        "faction": "Horde",
        "level": null,
        "minLevel": null,
        "npc": "Titan Relic",
        "where": "Relic Guardian drop",
        "goal": [
          "Titan Relic ile görevi başlat.",
          "Start with Titan Relic.",
          "Mit Titan Relic starten."
        ],
        "rewards": []
      },
      {
        "name": "Dragonmaw Rumors",
        "faction": "Horde",
        "level": null,
        "minLevel": null,
        "npc": "Zaruk",
        "where": "Arathi Highlands · 74.5, 35.6",
        "goal": [
          "Görev hedefini kontrol et.",
          "Check quest objective.",
          "Questziel prüfen."
        ],
        "rewards": [
          "Knife-Polishing Rag",
          "Dirt-Heavy Bracers"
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
      ],
      [
        "Mobalytics · encounters / quests",
        "https://mobalytics.gg/wow-forever/dungeons/excavation-site-wetlands-guide"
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
          "Wailing Guardsman'ı önce sustur veya öldür; sessizlikten kaçın. Haunted Servitor'u kontrol et, boss'un healing büyüsünü interrupt et; kalkan etkinken hasar cooldown'larını kullanma.",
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
          "İsteğe bağlı su altı karşılaşması. Nefes göstergesini kontrol et; tank boss'u sabit tutsun, boss kendini iyileştirdiği için DPS'i sürdür.",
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
      "Cleft of Shadow'daki girişe git. Horde için şehir içi erişim kolay; Alliance için düşman başkenti riski var. Trogg gruplarını ve büyü kullanan Searing Blade mob'larını ayrı ayrı çek; healer için mana molası ver.",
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
    "coords": "≈43.5, 52",
    "flight": "Ironforge (Alliance)",
    "clear": "34 min · n=9",
    "totalQuests": null,
    "classic": false,
    "note": [
      "Blizzard önerisi 13–18, istemci 13–20. Taht odasının solundan Old Ironforge'a in. Koordinat yuvarlanmıştır. İkinci boss istemcide Infurnus, oyuncu rehberlerinde Magmatus. Son odada Fear nedeniyle çevredeki Dark Iron mob gruplarını önceden temizle.",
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
        "abilities": "Combust · summoners · dynamite",
        "tip": [
          "Combust sırasında yakın alandan uzaklaş; summoner cast'lerini kes, mühendis bombalarından kaçın. Bloodhound hastalığını temizle.",
          "Move away for Combust; interrupt summoners, avoid dynamite and cleanse bloodhound disease.",
          "Combust meiden; Beschwörer unterbrechen, Dynamit meiden, Hundekrankheit entfernen."
        ]
      },
      {
        "name": "Plunder",
        "wing": "",
        "abilities": "Knockback · Charge",
        "tip": [
          "Tünelde tankla, knockback alanından kaçın; rastgele charge sonrası threat'i geri al.",
          "Tank in tunnel, avoid knockback area and recover threat after Charge.",
          "Im Tunnel tanken, Rückstoß meiden und nach Charge Bedrohung zurückholen."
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
      },
      {
        "name": "Durgen's Crescent Axe",
        "boss": "Durgen Dirgehammer",
        "sample": "",
        "type": "guide"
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
        "turnIn": "Ghostly Attendant",
        "rewards": [
          "Catacomb Cloak",
          "Deepgrave Trousers"
        ]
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
        "turnIn": "Thom Filch",
        "rewards": [
          "Dwarven Tome",
          "Tomb Robber's Gloves"
        ]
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
        "turnIn": "Afadra Dunwall",
        "rewards": [
          "Dusty Belt",
          "Cryptwalker Bracers"
        ]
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
        "turnIn": "King Magni Bronzebeard · Ironforge 39.3, 55.9",
        "rewards": [
          "Ironforge Greathammer",
          "Calibrated Blunderbuss",
          "Deepblaze"
        ]
      },
      {
        "name": "The Treaty of Understanding",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Stone tablet",
        "where": "Final room vault",
        "goal": [
          "Tablet ile görevi başlat ve King Magni'ye götür.",
          "Start at tablet and deliver to King Magni.",
          "Quest an Tafel starten und zu König Magni bringen."
        ],
        "rewards": []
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
      ],
      [
        "Mobalytics · boss/quest details",
        "https://mobalytics.gg/wow-forever/dungeons/the-hall-of-thanes-dungeon-guide"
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
    "coords": "",
    "flight": "Undercity (Horde)",
    "clear": "44 min · n=24",
    "totalQuests": 13,
    "classic": false,
    "note": [
      "Blizzard 15–20; istemci 15–22. Undercity üst avlusunun doğu/kuzeydoğu tarafındaki portalı ara. Önceki koordinat kaydıyla Mobalytics (71.6, 11.4) uyuşmuyor; oyun içi haritayı kontrol et. Captain nadir, Viktor ve The Abandoned çağrılan etkinliklerdir.",
      "Blizzard 15–20; client 15–22. Look for the portal on the east/northeast side of the courtyard above Undercity. Previous coordinates differ from Mobalytics (71.6, 11.4); check in-game map. Captain is rare; Viktor and The Abandoned are triggered events.",
      "Blizzard 15–20; Client 15–22. Portal im Ost-/Nordosthof über Undercity suchen. Frühere Koordinaten weichen von Mobalytics (71.6, 11.4) ab; Spielkarte prüfen. Captain selten; Viktor und The Abandoned werden ausgelöst."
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
        "abilities": "AoE Cleave · knockback",
        "tip": [
          "Tank sırtını duvara verip knockback sonrası threat'i korusun. Ranged/healer Cleave alanının dışında kalsın.",
          "Tank against a wall to prevent knockback threat loss. Ranged/healer stay outside cleave.",
          "Tank mit Rücken zur Wand; Fernkämpfer und Heiler außerhalb des Cleave."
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
        "abilities": "Fireplace · waves",
        "tip": [
          "Şömine etkileşiminden önce mana doldur; hızlı dalgalarda tank AoE threat kursun.",
          "Rest before interacting with fireplace; tank rapid waves with AoE threat.",
          "Vor Kamininteraktion regenerieren; schnelle Wellen mit Flächentanking."
        ]
      },
      {
        "name": "The Abandoned",
        "wing": "",
        "abilities": "Statue · 3 waves · Frost Armor · Drain Life · Frost Nova",
        "tip": [
          "Güneybatı heykeli önünde 3 dalga başlar. Drain Life kes; Frost Nova ve yavaşlamaya hazır ol.",
          "Trigger three waves at southwest statue. Interrupt Drain Life; account for root and slow.",
          "Drei Wellen an Südweststatue auslösen. Drain Life unterbrechen; Wurzeln und Verlangsamung beachten."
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
        "abilities": "Flamestrike · pulsing AoE",
        "tip": [
          "Flamestrike cast'ini kes; melee sürekli alan hasarı için healer ile koordineli olsun.",
          "Interrupt Flamestrike; plan healing for pulsing melee AoE.",
          "Flamestrike unterbrechen; Nahkampf-AoE einplanen."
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
        "boss": "Bjork",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Rotmender's Treads",
        "boss": "",
        "sample": "",
        "type": "seen"
      },
      {
        "name": "Abomination Bones",
        "boss": "The Baron (The Butcher)",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Leftover Abomination Skin",
        "boss": "The Baron (The Butcher)",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Meathook Slicer",
        "boss": "The Baron (The Butcher)",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Grip of Fear",
        "boss": "The Abandoned",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Wispcloth Leggings",
        "boss": "The Abandoned",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Scepter of the Abandoned",
        "boss": "The Abandoned",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Vileblood Scimitar",
        "boss": "Viktor the Vile",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Vilewalkers",
        "boss": "Viktor the Vile",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Frostbane Treads",
        "boss": "Rath'mael",
        "sample": "",
        "type": "guide"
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
        "turnIn": "Master Apothecary Faranell",
        "rewards": [
          "Monstrous Cleaver",
          "Grave Shroud",
          "Slain Baron's Signet"
        ]
      },
      {
        "name": "A Frightened Request",
        "level": 22,
        "faction": "Horde",
        "npc": "Tabitha Heartweaver",
        "where": "Silverpine Forest · 44.5, 42.9",
        "goal": [
          "Rath'mael sonrası girişin solundaki ghoul grubunu temizle; yerdeki Edward'ı bul.",
          "After Rath'mael, clear ghouls left of arena entrance and locate Edward.",
          "Nach Rath'mael Ghule links vom Eingang räumen und Edward finden."
        ],
        "minLevel": 15,
        "rewards": [
          "Edward's Knife",
          "Tabitha's Cuffs"
        ]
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
        "turnIn": "Morbin Lightbane",
        "rewards": [
          "The Stitcher",
          "Spare Part Bindings"
        ]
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
        "faction": "Horde",
        "npc": "Theodore Griffs",
        "where": "Undercity · 46.6, 71.7",
        "goal": [
          "A Recipe for Death zincirini tamamla, ardından Witherfang'dan Highly Toxic Strain al.",
          "Complete A Recipe for Death chain, then loot Highly Toxic Strain from Witherfang.",
          "A Recipe for Death abschließen, dann Highly Toxic Strain von Witherfang holen."
        ],
        "minLevel": 15,
        "turnIn": "Theodore Griffs",
        "rewards": [
          "Plaguefang",
          "Blight Gloves"
        ]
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
        "turnIn": "Deathguard Kristof",
        "rewards": [
          "Forsaken Greataxe",
          "Gnarled Necromancer's Staff"
        ]
      }
    ],
    "extra": [
      "Crest of Lordaeron — multiple possible spawns; consult quest walkthrough."
    ],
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
      ],
      [
        "Mobalytics · boss mechanics",
        "https://mobalytics.gg/wow-forever/dungeons/ruins-of-lordaeron-dungeon-guide"
      ],
      [
        "Mobalytics · quest walkthrough",
        "https://mobalytics.gg/wow-forever/dungeons/ruins-of-lordaeron-dungeon-quests"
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
  },
  {
    "id": "drowned-city",
    "name": "The Drowned City",
    "min": 35,
    "max": 40,
    "entry": null,
    "zone": "Stranglethorn Vale",
    "coords": "21, 28",
    "flight": "",
    "clear": null,
    "totalQuests": null,
    "classic": false,
    "source": "https://mobalytics.gg/wow-forever/dungeons/drowned-city-complete-dungeon-guide-uncas",
    "sourceKind": "guide",
    "note": [
      "Vile Reef açıklarındaki girişten ulaşılır. Su altı yan odasını ve nadir Gill'i kontrol et; final iki tam can barı içerir.",
      "Enter off Vile Reef. Check the submerged side chamber and rare Gill; the finale has two full health bars.",
      "Eingang vor Vile Reef. Unterwasserkammer und seltenen Gill prüfen; Finale mit zwei vollen Lebensleisten."
    ],
    "bosses": [
      {
        "name": "Zul'Alai",
        "wing": "",
        "abilities": "Monstrous Slam · Rotted Strike · Undying Oath",
        "tip": [
          "Tank bossu dışa çevirsin; melee Slam'den uzaklaşsın, Rotted Strike temizlensin. Son %30 için savunma ve burst sakla.",
          "Face away, step out of Slam and remove Rotted Strike. Save defensives and burst for the last 30%.",
          "Wegdrehen, Slam meiden, Rotted Strike entfernen. CDs für die letzten 30 % sparen."
        ]
      },
      {
        "name": "Var'Taka",
        "wing": "",
        "abilities": "Harpoon · Cleave · Brinescale Priestesses",
        "tip": [
          "İki rahibeyi CC veya interrupt ile etkisizleştirip önce öldür. Tank frontal saldırıyı gruptan uzak tutsun.",
          "Disable both priestesses and kill them first. Tank frontal attacks away from allies.",
          "Beide Priesterinnen kontrollieren und zuerst töten. Frontalangriffe wegdrehen."
        ]
      },
      {
        "name": "Primeval Elemental",
        "wing": "",
        "abilities": "Underwater side chamber",
        "tip": [
          "Merkez havuz veya Var'Taka yakınındaki merdivenden ulaş. Nefes ve mana kontrolü yap; yetenek ayrıntısı açık değil.",
          "Reach via the central pool or stairs near Var'Taka. Check breath and mana; detailed abilities remain unclear.",
          "Über Becken oder Treppe bei Var'Taka erreichen. Atem und Mana prüfen; Fähigkeiten noch unklar."
        ]
      },
      {
        "name": "Gill (Rare)",
        "wing": "",
        "abilities": "Throw Dynamite",
        "tip": [
          "Nadir hedef; çevredeki mob gruplarını ayrı ayrı çek, healer tank vuruşlarına hazır olsun.",
          "Rare encounter; isolate nearby packs and heal tank spikes.",
          "Seltener Gegner; Gruppen trennen und Tankschaden heilen."
        ]
      },
      {
        "name": "Captain Dreadrise",
        "wing": "",
        "abilities": "Embrine · Abyssal Bubble · Waterbolt Volley",
        "tip": [
          "Balon içine hapsolan oyuncuyu hemen kurtar; Volley'i kes.",
          "Break bubbles promptly and interrupt Volley.",
          "Blasen sofort zerstören; Volley unterbrechen."
        ]
      },
      {
        "name": "Deathless Marrow",
        "wing": "",
        "abilities": "Bloodbolt · adds",
        "tip": [
          "Tank ekleri toplasın; Guardian'ları önceliklendir. Her ölen ek bossun aldığı hasarı %20 artırır.",
          "Gather adds; prioritize Guardians. Each dead add increases damage taken by the boss by 20%.",
          "Adds sammeln; Guardians priorisieren. Jeder tote Add erhöht den erlittenen Bossschaden um 20 %."
        ]
      },
      {
        "name": "Min'loth the Serpent",
        "wing": "",
        "abilities": "Drench · Deluge · Poison Bolt Volley · Fear",
        "tip": [
          "Dönüşümde boss yeniden tam cana çıkar. İkinci faz için zehir temizleme, mana ve grup iyileştirmesi sakla.",
          "Boss returns to full health on transformation. Save cleansing, mana and group healing for phase two.",
          "Boss heilt sich bei Verwandlung vollständig. Giftreinigung, Mana und Gruppenheilung für Phase zwei sparen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Bloodslash Axe",
        "boss": "Zul'Alai",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Oathbound Bracers",
        "boss": "Zul'Alai",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Berserker Shackles",
        "boss": "Zul'Alai",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Brinebelly Leggings",
        "boss": "Var'Taka",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Priestess Cloak",
        "boss": "Var'Taka",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Harpoon of Command",
        "boss": "Var'Taka",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Waterlogged Burial Shroud",
        "boss": "Primeval Elemental",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Heart of the Primeval",
        "boss": "Primeval Elemental",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Robe of the Drowned",
        "boss": "Primeval Elemental",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Tidebound Dagger",
        "boss": "Gill (Rare)",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Gill's Gills",
        "boss": "Gill (Rare)",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Briny Sash",
        "boss": "Captain Dreadrise",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Dreadfrost Saber",
        "boss": "Captain Dreadrise",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Frosty Blunderbuss",
        "boss": "Captain Dreadrise",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bloodspine Staff",
        "boss": "Deathless Marrow",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Knucklebone Ring",
        "boss": "Deathless Marrow",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Viscera Spaulders",
        "boss": "Deathless Marrow",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Serpentbane Crown",
        "boss": "Min'loth the Serpent",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Maw of Min'loth",
        "boss": "Min'loth the Serpent",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Ritual-Binder's Gloves",
        "boss": "Min'loth the Serpent",
        "sample": "",
        "type": "guide"
      }
    ],
    "quests": [
      {
        "name": "Take Two With Water",
        "faction": "Alliance",
        "level": null,
        "minLevel": 30,
        "npc": "Loremaster Dibbs",
        "where": "Southshore · 50.6, 57.0",
        "goal": [
          "Troll Witchery zinciri sonrası dört I'lalai tabletini topla: ilk boss, korsan alanı, Var'Taka ve final çevresi.",
          "After Troll Witchery, collect four tablets near the first boss, pirates, Var'Taka and finale.",
          "Nach Troll Witchery vier Tafeln bei erstem Boss, Piraten, Var'Taka und Finale sammeln."
        ],
        "rewards": [
          "Ancient Voodoo Pouch",
          "Intrepid Explorer's Chainmail"
        ]
      },
      {
        "name": "Magics of the Drowned City",
        "faction": "Alliance",
        "level": null,
        "minLevel": 30,
        "npc": "Loremaster Dibbs",
        "where": "Southshore · 50.6, 57.0",
        "goal": [
          "I'lalai Fetish topla; kaynaklarda adet farklı, görev günlüğünü kontrol et.",
          "Collect I'lalai Fetish; sources disagree on quantity, check your log.",
          "I'lalai Fetish sammeln; Anzahl im Questlog prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Ancient Gurubashi Secrets",
        "faction": "Alliance",
        "level": null,
        "minLevel": 34,
        "npc": "Archmage Timear",
        "where": "Dalaran · 15.6, 73.6",
        "goal": [
          "Deathless Marrow karşılaşmasında Ancient Gurubashi Idol al.",
          "Recover Ancient Gurubashi Idol during Deathless Marrow.",
          "Ancient Gurubashi Idol bei Deathless Marrow beschaffen."
        ],
        "rewards": []
      },
      {
        "name": "Ancient Gurubashi Idol",
        "faction": "Horde",
        "level": null,
        "minLevel": 30,
        "npc": "Mazu'kon",
        "where": "Skywatcher Plateau · 32.2, 27.8",
        "goal": [
          "Idol görevi; hedefi günlüğünden doğrula.",
          "Idol quest; verify objective in your log.",
          "Idol-Quest; Ziel im Questlog prüfen."
        ],
        "rewards": []
      },
      {
        "name": "The Drowned City",
        "faction": "Horde",
        "level": null,
        "minLevel": 30,
        "npc": "Kin'weelay",
        "where": "Grom'gol · 32.2, 27.8",
        "goal": [
          "The Vile Reef zincirini tamamla.",
          "Complete The Vile Reef prerequisite.",
          "The Vile Reef abschließen."
        ],
        "rewards": []
      },
      {
        "name": "The Only Good Brinescale...",
        "faction": "Horde",
        "level": null,
        "minLevel": 30,
        "npc": "Aggro'gosh",
        "where": "Grom'gol · 32.2, 28.8",
        "goal": [
          "The Vile Reef zincirinden açılır; hedefi kontrol et.",
          "Unlocked by The Vile Reef chain; check objective.",
          "Über The Vile Reef freischalten; Ziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Shady Saltseers",
        "faction": "Both",
        "level": null,
        "minLevel": 34,
        "npc": "Krazek",
        "where": "Booty Bay · 27.0, 77.2",
        "goal": [
          "10 Voodoo-Infused Artifact topla.",
          "Collect 10 Voodoo-Infused Artifacts.",
          "10 Voodoo-Infused Artifacts sammeln."
        ],
        "rewards": [
          "Rusted Troll War Belt",
          "Saltseer's Helm"
        ]
      },
      {
        "name": "The Saltseer Captain",
        "faction": "Both",
        "level": null,
        "minLevel": 34,
        "npc": "Krazek",
        "where": "Booty Bay · 27.0, 77.2",
        "goal": [
          "3 Saltseer Coroner ve Captain Dreadrise'ı yen.",
          "Defeat three Saltseer Coroners and Captain Dreadrise.",
          "Drei Saltseer Coroners und Captain Dreadrise besiegen."
        ],
        "rewards": [
          "Mutinous Cuffs",
          "South Seas Shroud"
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Mobalytics · boss loot / mechanics",
        "https://mobalytics.gg/wow-forever/dungeons/the-drowned-city-guide"
      ],
      [
        "Mobalytics · quest walkthroughs",
        "https://mobalytics.gg/wow-forever/dungeons/the-drowned-city-dungeon-quests"
      ]
    ],
    "prep": []
  },
  {
    "id": "kroldok-stronghold",
    "name": "Krol'dok Stronghold",
    "min": 40,
    "max": 45,
    "entry": null,
    "zone": "Riverglades",
    "coords": "37, 37",
    "flight": "",
    "clear": null,
    "totalQuests": null,
    "classic": false,
    "source": "https://mobalytics.gg/wow-forever/dungeons/krol-dok-stronghold-complete-dungeon-guide-uncas",
    "sourceKind": "guide",
    "note": [
      "Altı bosslu uzun bir rota. Ashka sonrasında Tunk'u bul; sonraki girişleri kolaylaştıran Compound Key zincirini kaçırma.",
      "Six bosses and a long route. Find Tunk after Ashka for the shortcut key chain.",
      "Sechs Bosse auf langer Route. Tunk nach Ashka für die Schlüsselquest finden."
    ],
    "bosses": [
      {
        "name": "Slavecrusher Grox",
        "wing": "",
        "abilities": "Melee",
        "tip": [
          "Çevreyi temizle, tek hedefe odaklan; tank savunmasını gerektiğinde kullan.",
          "Clear the area and focus the boss; use defensives as needed.",
          "Umgebung räumen und Boss fokussieren; CDs nach Bedarf."
        ]
      },
      {
        "name": "Twilight Commander Zarmok",
        "wing": "",
        "abilities": "Farthest-target charge",
        "tip": [
          "Grup yakın dursun; tank charge sonrası hedefi tekrar alsın.",
          "Stack to limit charge travel and recover threat.",
          "Zusammenstehen; nach Charge Bedrohung wiederherstellen."
        ]
      },
      {
        "name": "War Handler Ashka",
        "wing": "",
        "abilities": "Two wolves",
        "tip": [
          "Kurtları CC veya odak hasarıyla ayır; tank üç hedefi toplasın.",
          "Control or focus wolves; tank all three.",
          "Wölfe kontrollieren oder fokussieren; alle drei tanken."
        ]
      },
      {
        "name": "Nar'gurk",
        "wing": "",
        "abilities": "Caster adds",
        "tip": [
          "Caster eklerini kes ve CC ile ayır; healer üzerindeki baskıyı azalt.",
          "Interrupt and control caster adds to reduce healer pressure.",
          "Zauberer-Adds unterbrechen und kontrollieren."
        ]
      },
      {
        "name": "Bossman Toof",
        "wing": "",
        "abilities": "Two adds",
        "tip": [
          "Ekleri tankta tut veya CC uygula; tek hedefi hızlı indir.",
          "Tank or control both adds; focus targets.",
          "Beide Adds tanken oder kontrollieren; Ziele fokussieren."
        ]
      },
      {
        "name": "Overlord Mugg",
        "wing": "",
        "abilities": "Slow adds · triple leap",
        "tip": [
          "Yavaşlatan iki eki önce kontrol et. Üç oyuncuya sıçrama sırasında hasarın üst üste binmemesi için dağıl.",
          "Control slowing adds; spread for the three leaps.",
          "Verlangsamende Adds kontrollieren; für drei Sprünge verteilen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Chain of Binding",
        "boss": "Slavecrusher Grox",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Resistance Breaker Spaulder",
        "boss": "Slavecrusher Grox",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Toofbreaker",
        "boss": "Slavecrusher Grox",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Blueprint: Expert Campfire",
        "boss": "Slavecrusher Grox",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Shadecaster's Leggings",
        "boss": "Twilight Commander Zarmok",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Shadowlight Athame",
        "boss": "Twilight Commander Zarmok",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Zarmok's Plated Signet",
        "boss": "Twilight Commander Zarmok",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bloodied Gutslicer",
        "boss": "War Handler Ashka",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "War Handler's Gaze",
        "boss": "War Handler Ashka",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Worgbinder's Treads",
        "boss": "War Handler Ashka",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Chain of the Corruptor",
        "boss": "Nar'gurk",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Krol'dok Warplate Chest",
        "boss": "Nar'gurk",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Krol'dok Warplate Helmet",
        "boss": "Nar'gurk",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Band of Bossman",
        "boss": "Bossman Toof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Big-Belly Belt",
        "boss": "Bossman Toof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Toofbreaker",
        "boss": "Bossman Toof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Emblem of Slamming",
        "boss": "Overlord Mugg",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Mugg's Jabber",
        "boss": "Overlord Mugg",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Mugg's Crosser",
        "boss": "Overlord Mugg",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Strongly Scented Hood",
        "boss": "Overlord Mugg",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Krol'dok Ogre Key",
        "boss": "Overlord Mugg",
        "sample": "",
        "type": "guide"
      }
    ],
    "quests": [
      {
        "name": "Vengeance of the Highborne",
        "faction": "Alliance",
        "level": null,
        "minLevel": 37,
        "npc": "Ranath Nightshade",
        "where": "Dalaran · 17.8, 66.0",
        "goal": [
          "Zalfan Moonshadow'u yen.",
          "Defeat Zalfan Moonshadow.",
          "Zalfan Moonshadow besiegen."
        ],
        "rewards": []
      },
      {
        "name": "Twilight Mementos",
        "faction": "Alliance",
        "level": null,
        "minLevel": 38,
        "npc": "Sergeant Riftan",
        "where": "Riverglades · 30.7, 49.1",
        "goal": [
          "Bring Me His Head sonrası 8 Twilight Bangle topla.",
          "After Bring Me His Head, collect eight Twilight Bangles.",
          "Nach Bring Me His Head acht Twilight Bangles sammeln."
        ],
        "rewards": []
      },
      {
        "name": "Lingering Essence",
        "faction": "Alliance",
        "level": null,
        "minLevel": 38,
        "npc": "Sergeant Riftan",
        "where": "Riverglades · 30.5, 48.9",
        "goal": [
          "Satchel of Cursed Mementos'u Ashe Amberhall'a götür.",
          "Deliver satchel to Ashe Amberhall.",
          "Tasche zu Ashe Amberhall bringen."
        ],
        "rewards": []
      },
      {
        "name": "Curios of Curiosity",
        "faction": "Alliance",
        "level": null,
        "minLevel": 42,
        "npc": "Ashe Amberhall",
        "where": "Farholde Keep · 66.6, 81.0",
        "goal": [
          "Mementos'u Melanie Sable'a götür.",
          "Deliver mementos to Melanie Sable.",
          "Mementos zu Melanie Sable bringen."
        ],
        "rewards": [
          "Curio-Adorned Necklace"
        ]
      },
      {
        "name": "Tome of Twilight",
        "faction": "Alliance",
        "level": null,
        "minLevel": 39,
        "npc": "Ashe Amberhall",
        "where": "Farholde Keep · 66.6, 81.0",
        "goal": [
          "Nar'gurk'tan Tome'u al; Saving Sunnyglade zinciri gerekir.",
          "Loot Tome from Nar'gurk after Saving Sunnyglade chain.",
          "Tome von Nar'gurk nach Saving Sunnyglade holen."
        ],
        "rewards": [
          "Twilight Initiate's Belt",
          "Torn Cultist Cloak"
        ]
      },
      {
        "name": "Eye of Mugg",
        "faction": "Alliance",
        "level": null,
        "minLevel": 40,
        "npc": "Demar Brant",
        "where": "Farholde Keep · 66.6, 81.0",
        "goal": [
          "Scraps of Knowledge zinciri sonrası Mugg'un gözünü al.",
          "After Scraps of Knowledge chain, collect Mugg's eye.",
          "Nach Scraps of Knowledge Muggs Auge holen."
        ],
        "rewards": [
          "Rock on Stick",
          "Bigger Rock on Bigger Stick",
          "Stick No Rock"
        ]
      },
      {
        "name": "A Token of Vengeance",
        "faction": "Horde",
        "level": null,
        "minLevel": 38,
        "npc": "Da'Grosh",
        "where": "Riverglades · 33.4, 38.0",
        "goal": [
          "Encroaching Twilight zinciri; görev hedefini kontrol et.",
          "Encroaching Twilight chain; check objective.",
          "Encroaching Twilight; Ziel prüfen."
        ],
        "rewards": [
          "Semblance of Twilight"
        ]
      },
      {
        "name": "Tome of Twilight",
        "faction": "Horde",
        "level": null,
        "minLevel": 39,
        "npc": "Tran'Gul",
        "where": "Rog'mar · 59.5, 44.0",
        "goal": [
          "Nar'gurk'tan Tome'u al; Encroaching Twilight gerekir.",
          "Loot Tome from Nar'gurk after Encroaching Twilight.",
          "Tome von Nar'gurk nach Encroaching Twilight holen."
        ],
        "rewards": [
          "Indoctrinated Choker",
          "Convert's Bindings"
        ]
      },
      {
        "name": "Eye of Mugg",
        "faction": "Horde",
        "level": null,
        "minLevel": 40,
        "npc": "Krom'Rosh",
        "where": "Rog'mar · 59.4, 49.6",
        "goal": [
          "Mugg'u yen ve gözünü al.",
          "Defeat Mugg and loot the eye.",
          "Mugg besiegen und Auge holen."
        ],
        "rewards": [
          "Rock on Stick",
          "Bigger Rock on Bigger Stick",
          "Stick No Rock"
        ]
      },
      {
        "name": "Krol'dok Moulding",
        "faction": "Both",
        "level": null,
        "minLevel": 38,
        "npc": "Tunk",
        "where": "After Ashka · blacksmith",
        "goal": [
          "Moulding'i yağmala; faction teslim noktasını kontrol et.",
          "Loot the moulding; verify faction turn-in.",
          "Moulding plündern; Fraktionsabgabe prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Key Ingredients",
        "faction": "Both",
        "level": null,
        "minLevel": 38,
        "npc": "Alphonse Dumas / Kreza Darkthorn",
        "where": "Farholde 64.4, 82.0 / Rog'mar 59.8, 46.0",
        "goal": [
          "4 Thick Leather ve 12 Iron Bar getir.",
          "Bring four Thick Leather and twelve Iron Bars.",
          "Vier Thick Leather und zwölf Iron Bars bringen."
        ],
        "rewards": [
          "Krol'dok Compound Key"
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Mobalytics · loot / quests",
        "https://mobalytics.gg/wow-forever/dungeons/kroldok-stronghold-guide"
      ],
      [
        "Mobalytics · quest walkthroughs",
        "https://mobalytics.gg/wow-forever/dungeons/kroldok-stronghold-dungeon-quests"
      ]
    ],
    "prep": [
      [
        "Tunk'u bul ve Moulding'i al.",
        "Find Tunk and loot Moulding.",
        "Tunk finden und Moulding holen."
      ],
      [
        "Anahtar görevi için 4 Thick Leather + 12 Iron Bar hazırla.",
        "Prepare 4 Thick Leather + 12 Iron Bars for the key.",
        "4 Thick Leather + 12 Iron Bars für den Schlüssel vorbereiten."
      ]
    ]
  },
  {
    "id": "alcaz-prison",
    "name": "Alcaz Prison",
    "min": 48,
    "max": 53,
    "entry": null,
    "zone": "Dustwallow Marsh",
    "coords": "75, 14",
    "flight": "",
    "clear": null,
    "totalQuests": null,
    "classic": false,
    "source": "https://mobalytics.gg/wow-forever/dungeons/alcaz-prison-complete-dungeon-guide-uncas",
    "sourceKind": "guide",
    "note": [
      "Alcaz Island girişinden ilerle. ÖNEMLİ: Mason Connery zinciri hedefleniyorsa The Questioner'ı final sonrasına bırak.",
      "Enter on Alcaz Island. IMPORTANT: leave The Questioner alive until after the finale if doing Mason Connery's chain.",
      "Eingang auf Alcaz Island. WICHTIG: The Questioner für Mason Connerys Quest bis nach dem Finale am Leben lassen."
    ],
    "bosses": [
      {
        "name": "Tidemistress Ca'zass",
        "wing": "",
        "abilities": "Frostbolt Volley · Polymorph · adds",
        "tip": [
          "İki eki kontrol et veya indir; Frostbolt Volley ve Polymorph'u kes.",
          "Control or kill two adds; interrupt volleys and Polymorph.",
          "Zwei Adds kontrollieren oder töten; Volley und Polymorph unterbrechen."
        ]
      },
      {
        "name": "Overseer Wrex",
        "wing": "",
        "abilities": "Patrol · room aggro",
        "tip": [
          "Boss başka odaya geçtiğinde üç yan odanın düşmanlarını ayrı ayrı temizle. Sonra boss'u çek.",
          "Clear the three rooms separately while the patrol is away, then pull Wrex.",
          "Drei Räume einzeln während Patrouille räumen, dann Wrex ziehen."
        ]
      },
      {
        "name": "The Questioner",
        "wing": "",
        "abilities": "Drain Life · two casters",
        "tip": [
          "Mason Connery görevi alınmadan öldürme. Drain Life'ı kes, caster eklerini kontrol et; Ornate Shackle Key'i al.",
          "Do not kill before Mason Connery's quest. Interrupt Drain Life, control casters and loot Ornate Shackle Key.",
          "Vor Mason Connerys Quest nicht töten. Drain Life unterbrechen, Zauberer kontrollieren, Schlüssel holen."
        ]
      },
      {
        "name": "Katerina the Cleaner",
        "wing": "",
        "abilities": "Teleport · Backstab",
        "tip": [
          "Ekleri kontrol et. Ranged hedefe teleport sonrası healer hasarı karşılasın.",
          "Control adds; heal the ranged target after teleport.",
          "Adds kontrollieren; Fernkämpfer nach Teleport heilen."
        ]
      },
      {
        "name": "Blazeroar",
        "wing": "",
        "abilities": "Fireball · Flamestrike · dragon phase",
        "tip": [
          "Ateş alanlarını terk et; ejderha fazında tank nefesi dışa çevirsin, grup arkada dursun ve Fear için alanı temizlesin.",
          "Leave fire; in dragon phase face breath away, stay behind and clear space for Fear.",
          "Feuer meiden; in Drachenphase Atem wegdrehen, hinten stehen und Platz für Fear schaffen."
        ]
      }
    ],
    "loot": [
      {
        "name": "Grips of Control",
        "boss": "Overseer Wrex",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Wrex's Pinky Ring",
        "boss": "Overseer Wrex",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Alcaz Willcrusher",
        "boss": "Overseer Wrex",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Girdle of Extracted Answers",
        "boss": "The Questioner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Fingerbreaker Stamp",
        "boss": "The Questioner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Defias Enforcer's Shoulderpads",
        "boss": "The Questioner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Tidesong Wand",
        "boss": "Tidemistress Ca'zass",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Seascale Bracers",
        "boss": "Tidemistress Ca'zass",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cloak of the Tidemistress",
        "boss": "Tidemistress Ca'zass",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cutthroat Chestguard",
        "boss": "Katerina the Cleaner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Sentimental Locket",
        "boss": "Katerina the Cleaner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Katerina's Shanker",
        "boss": "Katerina the Cleaner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Beastbond Robe",
        "boss": "Blazeroar",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Defias Enforcer's Legguards",
        "boss": "Blazeroar",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Zarla's Snack Pouch",
        "boss": "Blazeroar",
        "sample": "",
        "type": "guide"
      }
    ],
    "quests": [
      {
        "name": "The Dragon's Journal",
        "faction": "Alliance",
        "level": null,
        "minLevel": 46,
        "npc": "Archmage Lan'dalock",
        "where": "Dalaran · 15.4, 73.8",
        "goal": [
          "Final boss'tan Zarla's Journal'ı al.",
          "Loot Zarla's Journal from the finale.",
          "Zarla's Journal vom Endboss holen."
        ],
        "rewards": []
      },
      {
        "name": "A Bit of Wet Work",
        "faction": "Alliance",
        "level": null,
        "minLevel": 48,
        "npc": "Sully McCleary",
        "where": "Theramore Graveyard · 63.4, 42.4",
        "goal": [
          "Our Man in Theramore zinciri; 15 Soldier, 8 Enchantress ve Ca'zass'ın başı.",
          "Our Man in Theramore chain; 15 Soldiers, eight Enchantresses and Ca'zass's head.",
          "Our Man in Theramore; 15 Soldiers, 8 Enchantresses und Ca'zass' Kopf."
        ],
        "rewards": [
          "Theramore Defender's Gauntlets",
          "Marshdweller's Pants",
          "Naga Scale Spaulders"
        ]
      },
      {
        "name": "The Secret Prison",
        "faction": "Alliance",
        "level": null,
        "minLevel": 48,
        "npc": "Sully McCleary",
        "where": "Theramore Graveyard · 63.4, 42.4",
        "goal": [
          "Our Man in Theramore zinciri; Questioner'ı öldürmeden mahkûmu bul.",
          "Our Man in Theramore chain; find prisoner before killing Questioner.",
          "Our Man in Theramore; Gefangenen vor Questioner finden."
        ],
        "rewards": []
      },
      {
        "name": "A Little Payback",
        "faction": "Horde",
        "level": null,
        "minLevel": 48,
        "npc": "Eitrigg (chain start)",
        "where": "Orgrimmar · 35.4, 37.9",
        "goal": [
          "The Missing Kor'Kron ön zincirini tamamla.",
          "Complete The Missing Kor'Kron chain.",
          "The Missing Kor'Kron abschließen."
        ],
        "rewards": []
      },
      {
        "name": "Blood Red Bandanas",
        "faction": "Horde",
        "level": null,
        "minLevel": 48,
        "npc": "Eitrigg (chain start)",
        "where": "Orgrimmar · 35.4, 37.9",
        "goal": [
          "The Missing Kor'Kron ön zinciri; görev hedefini kontrol et.",
          "The Missing Kor'Kron prerequisite; check objective.",
          "The Missing Kor'Kron; Ziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "No Orc Left Behind",
        "faction": "Horde",
        "level": null,
        "minLevel": 48,
        "npc": "Eitrigg (chain start)",
        "where": "Orgrimmar · 35.4, 37.9",
        "goal": [
          "The Missing Kor'Kron ön zinciri; görev hedefini kontrol et.",
          "The Missing Kor'Kron prerequisite; check objective.",
          "The Missing Kor'Kron; Ziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "The Man in the Iron Chains",
        "faction": "Both",
        "level": null,
        "minLevel": 48,
        "npc": "Mason Connery",
        "where": "Near final boss",
        "goal": [
          "Finalden sonra görevi al; Questioner'dan Ornate Shackle Key getir.",
          "Accept after final boss; obtain Ornate Shackle Key from Questioner.",
          "Nach Endboss annehmen; Ornate Shackle Key vom Questioner holen."
        ],
        "rewards": []
      },
      {
        "name": "More Valuable Than Gold",
        "faction": "Both",
        "level": null,
        "minLevel": 48,
        "npc": "Mason Connery",
        "where": "Alcaz Prison",
        "goal": [
          "Anahtar görevi sonrası gizli döşemede Document Box bul.",
          "After key quest, recover Document Box under hidden floorboard.",
          "Nach Schlüsselquest Document Box unter Bodenbrett finden."
        ],
        "rewards": [
          "Document Box"
        ]
      },
      {
        "name": "Somber News",
        "faction": "Alliance",
        "level": null,
        "minLevel": 48,
        "npc": "Sully McCleary",
        "where": "Theramore Graveyard",
        "goal": [
          "Mahkûm araştırmasından sonra haberleri ilet.",
          "Report after prisoner investigation.",
          "Nach Untersuchung Bericht erstatten."
        ],
        "rewards": []
      },
      {
        "name": "Shaw Needs To Know",
        "faction": "Alliance",
        "level": null,
        "minLevel": 48,
        "npc": "Mathias Shaw",
        "where": "Stormwind · 75.8, 59.8",
        "goal": [
          "Araştırma sonucunu Stormwind'e ilet.",
          "Report findings in Stormwind.",
          "Ergebnisse in Stormwind melden."
        ],
        "rewards": []
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Mobalytics · quests and loot",
        "https://mobalytics.gg/wow-forever/dungeons/alcaz-prison-dungeon-guide"
      ],
      [
        "ForeverDB · client cross-check",
        "https://foreverdb.net/guide/alcaz-prison"
      ]
    ],
    "prep": [
      [
        "The Questioner'ı en sona bırakmayı grupla konuş.",
        "Agree to leave The Questioner until last.",
        "Questioner bis zuletzt am Leben lassen."
      ]
    ]
  },
  {
    "id": "blackmaw-hold",
    "name": "Blackmaw Hold",
    "min": 55,
    "max": 60,
    "entry": null,
    "zone": "Azshara",
    "coords": "38.5, 33.3",
    "flight": "",
    "clear": null,
    "totalQuests": null,
    "classic": false,
    "source": "https://mobalytics.gg/wow-forever/dungeons/blackmaw-hold-complete-dungeon-guide-uncas",
    "sourceKind": "guide",
    "note": [
      "Timbermaw Neutral gerektiren görevleri önceden aç. Yollar ayrılıyor; ritualist ve NPC savunma karşılaşmalarında acele etme.",
      "Unlock quests requiring Timbermaw Neutral first. Branching paths include ritualists and an NPC defense encounter.",
      "Quests mit Timbermaw Neutral zuerst freischalten. Verzweigte Wege mit Ritualisten und NPC-Verteidigung."
    ],
    "bosses": [
      {
        "name": "Impaan the Imprisoner",
        "wing": "",
        "abilities": "Casts · imp summons",
        "tip": [
          "Cast'leri kes; imp'leri öldürmeden boss'u bitiremezsin.",
          "Interrupt casts; kill imps before finishing the boss.",
          "Zauber unterbrechen; Imps vor Bossende töten."
        ]
      },
      {
        "name": "Bonesnout the Unbroken",
        "wing": "",
        "abilities": "Legashi Ritualists · AoE stun",
        "tip": [
          "Her canlı ritualist hasarı %25 azaltır; önce hepsini temizle. Stun cast'inden uzaklaş.",
          "Kill ritualists first; each reduces damage taken by 25%. Move out of stun.",
          "Ritualisten zuerst töten; jeder reduziert Schaden um 25 %. Stun meiden."
        ]
      },
      {
        "name": "Withermaw",
        "wing": "",
        "abilities": "Maggots · Fear",
        "tip": [
          "Mağarayı temizle; maggot'ları tankta topla. Fear korumasını hazırla.",
          "Clear cave, gather maggots and prepare fear protection.",
          "Höhle räumen, Maden sammeln, Fear-Schutz vorbereiten."
        ]
      },
      {
        "name": "Unbound Spirit",
        "wing": "",
        "abilities": "Three pillars · NPC defense",
        "tip": [
          "NPC ile konuş. Açılan sütunları sırayla kır ve NPC'ye saldıran ekleri temizle.",
          "Talk to NPC, destroy vulnerable pillars and protect the NPC from adds.",
          "NPC ansprechen, angreifbare Säulen zerstören und NPC schützen."
        ]
      },
      {
        "name": "Elder Shaman Bloodmane",
        "wing": "",
        "abilities": "Spectral wolves",
        "tip": [
          "İki kurt tankta kalsın; grup hasarına göre cleave veya odak DPS kullan.",
          "Hold both wolves; choose cleave or focused damage.",
          "Beide Wölfe tanken; Cleave oder Fokus wählen."
        ]
      },
      {
        "name": "Blackmaw Behemoth",
        "wing": "",
        "abilities": "Clawbert · enrage · whirlwind",
        "tip": [
          "İyileştiren Clawbert'ı önce indir; ardından Enrage ve Whirlwind için savunma kullan.",
          "Kill healer Clawbert first; prepare for enrage and whirlwind.",
          "Heiler Clawbert zuerst töten; Enrage und Wirbelwind einplanen."
        ]
      },
      {
        "name": "Varrox Bleakhoof",
        "wing": "",
        "abilities": "Fear · Shadowbolt Volley · Crimson Wrest",
        "tip": [
          "Fear/Volley kes; kontrol edilen oyuncudan ve kırmızı kürelerden uzaklaş. Yeni Wrest eski küreleri de patlatır.",
          "Interrupt Fear/Volley; avoid controlled player and red orbs. New Wrest detonates old orbs too.",
          "Fear/Volley unterbrechen; kontrollierten Spieler und rote Kugeln meiden. Neuer Wrest detoniert alte Kugeln."
        ]
      }
    ],
    "loot": [
      {
        "name": "Cloak of the Fleshborer",
        "boss": "Withermaw",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bloodfur Bulwark",
        "boss": "Withermaw",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Withering Grips",
        "boss": "Withermaw",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Flameslash Crescent",
        "boss": "Impaan the Imprisoner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Robes of Dark Summons",
        "boss": "Impaan the Imprisoner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Impish Chain Hood",
        "boss": "Impaan the Imprisoner",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bloody Claws of Attack",
        "boss": "Elder Shaman Bloodmane",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Shamanic Wristguards",
        "boss": "Elder Shaman Bloodmane",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Veilpiercer Girdle",
        "boss": "Elder Shaman Bloodmane",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Tuskblade Halberd",
        "boss": "Bonesnout the Unbroken",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Lucky Shovelnose Tuft",
        "boss": "Bonesnout the Unbroken",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Spike Crested Bracers",
        "boss": "Bonesnout the Unbroken",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Behemoth Bones",
        "boss": "Blackmaw Behemoth",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Trousers of the Ebon Giant",
        "boss": "Blackmaw Behemoth",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Blackmaw Chain Belt",
        "boss": "Blackmaw Behemoth",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Flamebreak Talisman",
        "boss": "Unbound Spirit",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cowl of Dark Ambition",
        "boss": "Unbound Spirit",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Burnished Pridescales",
        "boss": "Unbound Spirit",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Scalding Flamehoof",
        "boss": "Varrox Bleakhoof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bleak Eye Shoulderplates",
        "boss": "Varrox Bleakhoof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Horns of Varrox",
        "boss": "Varrox Bleakhoof",
        "sample": "",
        "type": "guide"
      }
    ],
    "quests": [
      {
        "name": "Get to the Roots of It",
        "faction": "Alliance",
        "level": null,
        "minLevel": 45,
        "npc": "Mathrengyl Bearwalker",
        "where": "Darnassus · 35.4, 8.4",
        "goal": [
          "Beneath Nordrassil sonrası 10 Root Cap topla.",
          "After Beneath Nordrassil, collect ten Root Caps.",
          "Nach Beneath Nordrassil zehn Root Caps sammeln."
        ],
        "rewards": []
      },
      {
        "name": "Get to the Roots of It",
        "faction": "Horde",
        "level": null,
        "minLevel": 45,
        "npc": "Nara Wildmane",
        "where": "Thunder Bluff · 75.6, 31",
        "goal": [
          "Beneath Nordrassil sonrası 10 Root Cap topla.",
          "After Beneath Nordrassil, collect ten Root Caps.",
          "Nach Beneath Nordrassil zehn Root Caps sammeln."
        ],
        "rewards": []
      },
      {
        "name": "Blackmaw Magic",
        "faction": "Alliance",
        "level": null,
        "minLevel": 52,
        "npc": "Archmage Timear",
        "where": "Dalaran · 15.4, 74",
        "goal": [
          "Bloodmane'den Ritual Totem al.",
          "Loot Ritual Totem from Bloodmane.",
          "Ritual Totem von Bloodmane holen."
        ],
        "rewards": []
      },
      {
        "name": "Blackmaw Magic",
        "faction": "Horde",
        "level": null,
        "minLevel": 52,
        "npc": "Muln Earthfury",
        "where": "Mulgore · 33.4, 22.5",
        "goal": [
          "Bloodmane'den Ritual Totem al.",
          "Loot Ritual Totem from Bloodmane.",
          "Ritual Totem von Bloodmane holen."
        ],
        "rewards": []
      },
      {
        "name": "Claws that Rend, Tusks that Gore",
        "faction": "Both",
        "level": null,
        "minLevel": 45,
        "npc": "Ogtinc",
        "where": "Azshara · 42.4, 42.7",
        "goal": [
          "Withermaw ve Bonesnout görev eşyalarını al.",
          "Collect Withermaw and Bonesnout quest drops.",
          "Questdrops von Withermaw und Bonesnout sammeln."
        ],
        "rewards": [
          "Great Bear Claw",
          "Staff of Wild Beasts",
          "Wild Malleus"
        ]
      },
      {
        "name": "Blackmaw Pouches",
        "faction": "Both",
        "level": null,
        "minLevel": 55,
        "npc": "Ekkal",
        "where": "Azshara · 42, 38.9",
        "goal": [
          "5 Blackmaw Pouch getir; tekrar edilebilir reputation görevi.",
          "Bring five pouches; repeatable reputation quest.",
          "Fünf Beutel bringen; wiederholbare Rufquest."
        ],
        "rewards": []
      },
      {
        "name": "A Lost Memento",
        "faction": "Both",
        "level": null,
        "minLevel": 47,
        "npc": "Feathered Charm Necklace",
        "where": "Satyrs / imps",
        "goal": [
          "Neutral Timbermaw ile Unele'ye teslim et.",
          "Turn in to Unele at Timbermaw Neutral.",
          "Bei Neutral zu Unele bringen."
        ],
        "rewards": [
          "Nama's Cherished Necklace"
        ]
      },
      {
        "name": "The Twin Bears",
        "faction": "Both",
        "level": null,
        "minLevel": 47,
        "npc": "Lorekeeper Nok",
        "where": "Azshara · 41.4, 20",
        "goal": [
          "Neutral Timbermaw; iki totemi bul.",
          "Timbermaw Neutral; find both totems.",
          "Timbermaw Neutral; beide Totems finden."
        ],
        "rewards": [
          "Guidance of Ursoc",
          "Wisdom of Ursol"
        ]
      },
      {
        "name": "Blackmaw Reclamation",
        "faction": "Both",
        "level": null,
        "minLevel": 47,
        "npc": "Gatekeeper Rageroar",
        "where": "Azshara · 42.4, 20.2",
        "goal": [
          "Report to Rageroar zinciri ve Neutral; Varrox'un başını al.",
          "Report to Rageroar chain and Neutral; loot Varrox's head.",
          "Report to Rageroar und Neutral; Varrox' Kopf holen."
        ],
        "rewards": [
          "Ouroboros Ring",
          "Eagle's Head Signet",
          "Malefactor's End",
          "Engraved Band"
        ]
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Mobalytics · loot / quests",
        "https://mobalytics.gg/wow-forever/dungeons/blackmaw-hold-guide"
      ],
      [
        "Mobalytics · quest walkthroughs",
        "https://mobalytics.gg/wow-forever/dungeons/blackmaw-hold-dungeon-quests"
      ]
    ],
    "prep": [
      [
        "Timbermaw Neutral ve görev zincirlerini kontrol et.",
        "Check Timbermaw Neutral and quest chains.",
        "Timbermaw Neutral und Questketten prüfen."
      ]
    ]
  },
  {
    "id": "shapers-terrace",
    "name": "Shaper's Terrace",
    "min": 58,
    "max": 60,
    "entry": null,
    "zone": "Un'Goro Crater",
    "coords": "56, 12",
    "flight": "",
    "clear": null,
    "totalQuests": null,
    "classic": false,
    "source": "https://mobalytics.gg/wow-forever/dungeons/the-shaper-s-terrace-complete-dungeon-guide-uncas",
    "sourceKind": "guide",
    "note": [
      "Dört elemental raptor için renk başına 15 Power Crystal (toplam 60) hazırla; ardından Nanaya konsolu açılır.",
      "Prepare 15 Power Crystals per color (60 total) for the four raptors, then unlock Nanaya.",
      "15 Power Crystals je Farbe (60 insgesamt) für vier Raptoren sammeln; dann Nanaya freischalten."
    ],
    "bosses": [
      {
        "name": "Titanosaur",
        "wing": "",
        "abilities": "AoE Fear",
        "tip": [
          "Batı devriye hattını temizle; Fear koruması hazırla.",
          "Clear west patrol path; prepare fear protection.",
          "Westlichen Patrouillenweg räumen; Fear-Schutz."
        ]
      },
      {
        "name": "Venomridge",
        "wing": "",
        "abilities": "Poison Bolt Volley",
        "tip": [
          "Sarı kristal alanında zehir temizleme ve grup iyileştirmesi kullan.",
          "At yellow crystals, cleanse poison and heal party.",
          "Bei gelben Kristallen Gift reinigen und Gruppe heilen."
        ]
      },
      {
        "name": "Thunderhoof",
        "wing": "",
        "abilities": "Chain Lightning",
        "tip": [
          "Zincir yıldırımı kes; oyuncular aralıklı dursun.",
          "Interrupt chain lightning and spread.",
          "Kettenblitz unterbrechen und verteilen."
        ]
      },
      {
        "name": "Direhorn Matriarch",
        "wing": "",
        "abilities": "Charge · knockback · armor reduction",
        "tip": [
          "Tank duvar/temiz alan kullanıp armor azalmasına karşı savunma saklasın.",
          "Tank against knockback and save defensives for armor loss.",
          "Tank gegen Rückstoß positionieren; CDs für Rüstungsverlust."
        ]
      },
      {
        "name": "Izha'Rel and Tor'Rel",
        "wing": "",
        "abilities": "Dual encounter",
        "tip": [
          "Tank iki hedefi kontrol etsin, grup tek hedefe odaklansın.",
          "Tank both; focus one target.",
          "Beide tanken; ein Ziel fokussieren."
        ]
      },
      {
        "name": "Cinder",
        "wing": "",
        "abilities": "15 Red Power Crystal · fire frontal",
        "tip": [
          "Güney sol konsolu aç; ateş konisini dışa çevir.",
          "Activate southwest console; face fire cone away.",
          "Südwestkonsole aktivieren; Feuerkegel wegdrehen."
        ]
      },
      {
        "name": "Bolt",
        "wing": "",
        "abilities": "15 Yellow Power Crystal · Chain Lightning",
        "tip": [
          "Güney sağ konsolu aç; dağıl ve yıldırımı kes.",
          "Activate southeast console; spread and interrupt.",
          "Südostkonsole aktivieren; verteilen und unterbrechen."
        ]
      },
      {
        "name": "Snowtalon",
        "wing": "",
        "abilities": "15 Blue Power Crystal · frost AoE",
        "tip": [
          "Kuzeydoğu şelalesi yakınında çağır; tank etrafından uzak dur, grup iyileştirmesi hazırla.",
          "Summon near northeast waterfall; spread from tank and prepare group heals.",
          "Am nordöstlichen Wasserfall beschwören; Abstand zum Tank und Gruppenheilung."
        ]
      },
      {
        "name": "Vitrix",
        "wing": "",
        "abilities": "15 Green Power Crystal · close-range AoE",
        "tip": [
          "Konsolu aç; 10 yard içindeki hasar nedeniyle ranged odaklı dövüş.",
          "Activate console; favor ranged DPS outside the ten-yard AoE.",
          "Konsole aktivieren; Fernkampf außerhalb der 10-Yard-AoE."
        ]
      },
      {
        "name": "Nanaya",
        "wing": "",
        "abilities": "Four raptor powers",
        "tip": [
          "Dört raptor çağırıldıktan sonra merkez konsolu aç. Sütunlardan yeni güçler kazanmadan önce burst kullan.",
          "Activate center after all four raptors; burst before more pillar powers accumulate.",
          "Mitte nach vier Raptoren aktivieren; Burst vor weiteren Säulenkräften."
        ]
      }
    ],
    "loot": [
      {
        "name": "Titanosaur Scale Pendant",
        "boss": "Titanosaur",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Deeproar Cord",
        "boss": "Titanosaur",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Gargantuan Wristguards",
        "boss": "Titanosaur",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Venomvessel Ring",
        "boss": "Venomridge",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Octoclaw Chain Boots",
        "boss": "Venomridge",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Spiderchitin Wrap",
        "boss": "Venomridge",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Hammer of Thundering Hooves",
        "boss": "Thunderhoof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Deep Jungle Rifle",
        "boss": "Thunderhoof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Dinofrill Casque",
        "boss": "Thunderhoof",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Regal Direhorn Drape",
        "boss": "Direhorn Matriarch",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Scaleguard Scimitar",
        "boss": "Direhorn Matriarch",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Tooth of the Matriarch",
        "boss": "Direhorn Matriarch",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Raptorscale Bulwark",
        "boss": "Izha'Rel and Tor'Rel",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Frostfang Mail Vest",
        "boss": "Izha'Rel and Tor'Rel",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Talon of Tor'Rel",
        "boss": "Izha'Rel and Tor'Rel",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cinderedge Crescent",
        "boss": "Cinder",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Heartflame Gauntlets",
        "boss": "Cinder",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Sparklance Wand",
        "boss": "Bolt",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bolt's Charged Eyeball",
        "boss": "Bolt",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Albinofur Grips",
        "boss": "Snowtalon",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Crownroar Chestplate",
        "boss": "Snowtalon",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Albinofur Grips",
        "boss": "Vitrix",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Crownroar Chestplate",
        "boss": "Vitrix",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Sparklance Wand",
        "boss": "Vitrix",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Bolt's Charged Eyeball",
        "boss": "Vitrix",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cinderedge Crescent",
        "boss": "Vitrix",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Heartflame Gauntlets",
        "boss": "Vitrix",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Nanaya's Control Spire",
        "boss": "Nanaya",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Leggings of Curation",
        "boss": "Nanaya",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Legplates of Reinforced Crystal",
        "boss": "Nanaya",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Blueprint: Arcane Forge",
        "boss": "Nanaya",
        "sample": "",
        "type": "guide"
      }
    ],
    "quests": [
      {
        "name": "Panic at the Digsite",
        "faction": "Alliance",
        "level": null,
        "minLevel": 55,
        "npc": "Curator Thorius",
        "where": "Ironforge · 71.5, 15.7",
        "goal": [
          "Kazı alanı görevini al; hedefi günlüğünde kontrol et.",
          "Pick up the digsite quest; check objective.",
          "Ausgrabungsquest annehmen; Ziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Mapping the Way Forward",
        "faction": "Alliance",
        "level": null,
        "minLevel": 55,
        "npc": "Curator Thorius",
        "where": "Ironforge · 71.5, 15.7",
        "goal": [
          "Aynı NPC'den harita görevini kontrol et.",
          "Check the mapping quest at the same NPC.",
          "Kartierungsquest beim selben NPC prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Digestible Research",
        "faction": "Alliance",
        "level": null,
        "minLevel": 55,
        "npc": "Partially Digested Journal",
        "where": "Ruined camp near pond",
        "goal": [
          "Girişteki gölet yakınında günlüğü bul.",
          "Find the journal near the entrance pond.",
          "Tagebuch am Teich nahe Eingang finden."
        ],
        "rewards": []
      },
      {
        "name": "Crystalline Elements",
        "faction": "Horde",
        "level": null,
        "minLevel": 55,
        "npc": "Mayena Earthseeker",
        "where": "Mulgore · 34.8, 22.2",
        "goal": [
          "Kristal görevini al; hedefi günlükten kontrol et.",
          "Accept crystal quest; check objective.",
          "Kristallquest annehmen; Ziel prüfen."
        ],
        "rewards": []
      },
      {
        "name": "Essence of Seeping Slimes",
        "faction": "Horde",
        "level": null,
        "minLevel": 55,
        "npc": "Chemist Fuely",
        "where": "Undercity · 47.5, 73.3",
        "goal": [
          "Slime görevini al; hedefi günlükten kontrol et.",
          "Accept slime quest; check objective.",
          "Schleimquest annehmen; Ziel prüfen."
        ],
        "rewards": []
      }
    ],
    "extra": [],
    "strategySources": [
      [
        "Mobalytics · alternative guide",
        "https://mobalytics.gg/wow-forever/dungeons/the-shapers-terrace-guide"
      ]
    ],
    "prep": [
      [
        "15 Red Power Crystal hazırla.",
        "Prepare 15 Red Power Crystals.",
        "15 Red Power Crystals vorbereiten."
      ],
      [
        "15 Yellow Power Crystal hazırla.",
        "Prepare 15 Yellow Power Crystals.",
        "15 Yellow Power Crystals vorbereiten."
      ],
      [
        "15 Blue Power Crystal hazırla.",
        "Prepare 15 Blue Power Crystals.",
        "15 Blue Power Crystals vorbereiten."
      ],
      [
        "15 Green Power Crystal hazırla.",
        "Prepare 15 Green Power Crystals.",
        "15 Green Power Crystals vorbereiten."
      ]
    ]
  },
  {
    "id": "wailing-caverns",
    "name": "Wailing Caverns",
    "min": 17,
    "max": 24,
    "entry": null,
    "zone": "The Barrens",
    "coords": "45.5, 35.5",
    "flight": "",
    "clear": null,
    "totalQuests": null,
    "classic": true,
    "source": "https://mobalytics.gg/wow-forever/dungeons/wailing-caverns-dungeon-guide",
    "sourceKind": "guide",
    "note": [
      "Dört Lord of the Fang öldükten sonra girişte Disciple of Naralex ile konuşarak final escort'unu başlat. Sleep ve Healing Touch öncelikli interrupt.",
      "Kill the four Fang leaders before starting the Disciple of Naralex escort at the entrance. Interrupt Sleep then Healing Touch.",
      "Vier Fang-Anführer töten, dann Eskorte am Eingang starten. Sleep vor Healing Touch unterbrechen."
    ],
    "bosses": [
      {
        "name": "Lady Anacondra",
        "wing": "",
        "abilities": "Sleep · Healing Touch",
        "tip": [
          "Dört olası konumu kontrol et; ekleri ayır ve Sleep'i kes.",
          "Check four possible spawns; isolate adds and interrupt Sleep.",
          "Vier Spawnorte prüfen; Adds trennen und Sleep unterbrechen."
        ]
      },
      {
        "name": "Lord Cobrahn",
        "wing": "",
        "abilities": "Sleep · snake form",
        "tip": [
          "Sleep ve heal kes; yılan fazında tank hasarı artar.",
          "Interrupt sleep/heal; expect harder hits in snake form.",
          "Sleep/Heilung unterbrechen; Schlangenform trifft härter."
        ]
      },
      {
        "name": "Kresh",
        "wing": "",
        "abilities": "Daze",
        "tip": [
          "Nehir devriyesini bul; tank sabit tutsun.",
          "Find river patrol; tank steadily.",
          "Flusspatrouille finden; stabil tanken."
        ]
      },
      {
        "name": "Lord Pythas",
        "wing": "",
        "abilities": "Sleep · Healing Touch · Thunder Clap",
        "tip": [
          "Sleep'i öncelikle kes; mana doluyken çek.",
          "Interrupt Sleep first; pull with full mana.",
          "Sleep zuerst unterbrechen; mit vollem Mana ziehen."
        ]
      },
      {
        "name": "Lord Serpentis",
        "wing": "",
        "abilities": "Sleep · Healing Touch",
        "tip": [
          "Cast'leri kes; çevreyi temizle.",
          "Interrupt casts; clear nearby enemies.",
          "Zauber unterbrechen; Umgebung räumen."
        ]
      },
      {
        "name": "Skum",
        "wing": "",
        "abilities": "Chain Lightning",
        "tip": [
          "Tank sabit tutsun; ranged aralıklı dursun.",
          "Tank steadily and spread ranged.",
          "Stabil tanken, Fernkämpfer verteilen."
        ]
      },
      {
        "name": "Verdan the Everliving",
        "wing": "",
        "abilities": "Heavy melee · root",
        "tip": [
          "Tank savunmalarını sakla, healer önceden heal başlatsın, ranged uzak dursun.",
          "Save tank CDs, precast heals and keep ranged away.",
          "Tank-CDs sparen, Heilung vorwirken, Fernkämpfer Abstand."
        ]
      },
      {
        "name": "Mutanus the Devourer",
        "wing": "",
        "abilities": "Escort waves · Sleep · Fear · Thunder Clap",
        "tip": [
          "Escort öncesi yolu temizle; dalgalar arasında mana doldur. Sleep'i kes ve melee AoE'den uzaklaş.",
          "Clear escort path, drink between waves, interrupt Sleep and avoid melee AoE.",
          "Eskortweg räumen, zwischen Wellen trinken, Sleep unterbrechen und Nahkampf-AoE meiden."
        ]
      },
      {
        "name": "Deviate Faerie Dragon (Rare)",
        "wing": "",
        "abilities": "Rare spawn",
        "tip": [
          "Nadir hedefi görürsen çevreyi temizleyip çek; özel mekanik ayrıntısı doğrulanmadı.",
          "If present, isolate and pull; specific mechanics unverified.",
          "Wenn vorhanden, isolieren und ziehen; Mechanik unbestätigt."
        ]
      }
    ],
    "loot": [
      {
        "name": "Serpent's Shoulders",
        "boss": "Lady Anacondra",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Belt of the Fang",
        "boss": "Lady Anacondra",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Snake Eye Kaleidoscope",
        "boss": "Lady Anacondra",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Robe of the Moccasin",
        "boss": "Lord Cobrahn",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cobrahn's Grasp",
        "boss": "Lord Cobrahn",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Leggings of the Fang",
        "boss": "Lord Cobrahn",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Slither Cord",
        "boss": "Lord Pythas",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Stinging Viper",
        "boss": "Lord Pythas",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Armor of the Fang",
        "boss": "Lord Pythas",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Glowing Lizardscale Cloak",
        "boss": "Skum",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Skum's Bucket",
        "boss": "Skum",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Tail Spike",
        "boss": "Skum",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Venomstrike",
        "boss": "Lord Serpentis",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Savage Trodders",
        "boss": "Lord Serpentis",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Serpent Gloves",
        "boss": "Lord Serpentis",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Footpads of the Fang",
        "boss": "Lord Serpentis",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Sporid Cape",
        "boss": "Verdan the Everliving",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Seedcloud Buckler",
        "boss": "Verdan the Everliving",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Worn Turtle Shell Shield",
        "boss": "Kresh",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Kresh's Back",
        "boss": "Kresh",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Cloak of Hermitic Bliss",
        "boss": "Kresh",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Mutant Scale Breastplate",
        "boss": "Mutanus the Devourer",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Slime-encrusted Pads",
        "boss": "Mutanus the Devourer",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Deep Fathom Ring",
        "boss": "Mutanus the Devourer",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Firebelcher",
        "boss": "Deviate Faerie Dragon (Rare)",
        "sample": "",
        "type": "guide"
      },
      {
        "name": "Feyscale Cloak",
        "boss": "Deviate Faerie Dragon (Rare)",
        "sample": "",
        "type": "guide"
      }
    ],
    "quests": [
      {
        "name": "Deviate Eradication",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Ebru",
        "where": "Cave above entrance",
        "goal": [
          "Deviate düşman görevini al.",
          "Accept Deviate enemy quest.",
          "Deviate-Gegnerquest annehmen."
        ],
        "rewards": [
          "Dagmire Gauntlets",
          "Sizzle Stick",
          "Pattern: Deviate Scale Belt"
        ]
      },
      {
        "name": "Glowing Shard",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Mutanus",
        "where": "Final boss",
        "goal": [
          "Glowing Shard'ı kullan.",
          "Use Glowing Shard.",
          "Glowing Shard benutzen."
        ],
        "rewards": [
          "Talbar Mantle",
          "Quagmire Galoshes"
        ]
      },
      {
        "name": "Leaders of the Fang",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Nara Wildmane",
        "where": "Thunder Bluff · Elder Rise",
        "goal": [
          "Dört Fang liderini öldür.",
          "Defeat four Fang leaders.",
          "Vier Fang-Anführer besiegen."
        ],
        "rewards": [
          "Crescent Staff",
          "Wingblade",
          "Hammerbone"
        ]
      },
      {
        "name": "Deviate Hides",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Nalpak",
        "where": "Cave above entrance",
        "goal": [
          "Deviate Hide görevi.",
          "Deviate Hide quest.",
          "Deviate-Hide-Quest."
        ],
        "rewards": [
          "Deviate Hide Pack",
          "Slick Deviate Leggings"
        ]
      },
      {
        "name": "Serpentbloom",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Apothecary Zamah",
        "where": "Thunder Bluff · below Spirit Rise",
        "goal": [
          "Serpentbloom topla.",
          "Collect Serpentbloom.",
          "Serpentbloom sammeln."
        ],
        "rewards": [
          "Apothecary Gloves",
          "Heat Resistant Mitts",
          "Safety Boots"
        ]
      },
      {
        "name": "Trouble at the Docks",
        "faction": "Unknown",
        "level": null,
        "minLevel": null,
        "npc": "Crane Operator Bigglefuzz",
        "where": "Ratchet · docks",
        "goal": [
          "Görevi al; hedefi günlüğünde kontrol et.",
          "Accept quest; check objective.",
          "Quest annehmen; Ziel prüfen."
        ],
        "rewards": []
      }
    ],
    "extra": [],
    "strategySources": [],
    "prep": []
  }
];
export function getDungeonDetail(id:string):DungeonDetail|undefined{
 const wing=wingDefinition(id);
 const d=[...dungeonDetails,...classicDungeonDetails].find(d=>d.id===(wing?.guideSlug??id));
 if(!d)return undefined;
 if(wing?.wing){
  const reviewed=auditedEncounters(d),bosses=reviewed.bosses.filter(b=>b.wing===wing.wing),names=new Set(bosses.map(b=>b.name));
  // Parent-only quest, entrance, prep and generic loot data are not wing-specific.
  return {...reviewed,id,name:wing.name,min:wing.min,max:wing.max,bosses,loot:reviewed.loot.filter(l=>names.has(l.boss)),quests:auditedQuests(d.id,d.quests).filter(q=>wingQuestNames(id).includes(q.name)),totalQuests:null,entry:null,clear:null,coords:"",prep:[],extra:[],note:["Kanat bazlı editoryal kayıtlar. Ana zindan rehberi ayrıca erişilebilir.","Wing-specific editorial records. The parent guide remains separately accessible.","Flügelspezifische redaktionelle Einträge. Der Hauptguide bleibt separat verfügbar."]};
 }
 const quests=auditedQuests(id,d.quests);
 return auditedEncounters(quests===d.quests?d:{...d,quests,totalQuests:null});
}
export function dungeonWing(id:string){return wingDefinition(id)?.wing??""}
