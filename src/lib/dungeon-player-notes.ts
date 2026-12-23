import type {Locale} from "./i18n";
import type {LocalText} from "./dungeon-details";
export const DUNGEON_GENERAL_SOURCE="https://raiddex.com/en/wow-forever/guides/dungeon-guide";
export const DUNGEON_HOTFIX_SOURCE="https://worldofwarcraft.blizzard.com/en-us/news/24315281/wow-forever-hotfixes-november-13-2026";
export const DUNGEON_XP_SOURCE="https://www.wofwforever.com/en/updates/";
export const DUNGEON_GROUP_SOURCE="https://www.warcrafttavern.com/forever/guides/dungeons";
export const DUNGEON_WEEKLY_SOURCE="https://www.wofwforever.com/en/guides/wow-forever-weekly-dungeon-quest/";
export const dungeonTravelNotes:Record<string,LocalText>={
  "hall-of-thanes": [
    "Alliance görevleri: giriş, dungeon içi, Gol'Bolar Quarry. Horde görevleri bildirilmedi.",
    "Alliance quests: entrance, interior, Gol'Bolar Quarry. No Horde quests reported.",
    "Allianz-Quests: Eingang, Instanz, Gol'Bolar-Steinbruch. Keine Horde-Quests gemeldet."
  ],
  "ruins-of-lordaeron": [
    "The Baron'dan düşen Abominable Head, Horde için Unending Torment (min. 15) başlatır.",
    "The Baron's Abominable Head starts Unending Torment for Horde (minimum 15).",
    "Abominable Head von The Baron startet Unending Torment für die Horde (ab 15)."
  ],
  "excavation-wetlands": [
    "Alliance: Lakeshire, Menethil Harbor, Ironforge. Horde: Orgrimmar, Hammerfall. Thelgen Rock yakınında yaklaşık 48, 56 bildiriliyor; kesin portal doğrulanmadı.",
    "Alliance: Lakeshire, Menethil Harbor, Ironforge. Horde: Orgrimmar, Hammerfall. Around 48, 56 near Thelgen Rock is reported; exact portal unverified.",
    "Allianz: Seenhain, Hafen von Menethil, Eisenschmiede. Horde: Orgrimmar, Hammerfall. Nahe Thelgenfelsen etwa 48, 56 gemeldet; exaktes Portal unbestätigt."
  ],
  "city-of-dalaran": [
    "Alliance: Stormwind ve Southshore; Horde: Undercity ve Tarren Mill. Giriş zincirini tamamla.",
    "Alliance: Stormwind and Southshore; Horde: Undercity and Tarren Mill. Complete access quests.",
    "Allianz: Sturmwind und Süderstade; Horde: Unterstadt und Tarrens Mühle. Zugangskette abschließen."
  ],
  "drowned-city": [
    "Vile Reef civarında yaklaşık 21, 28; su altı yolculuğu için nefes süreni planla.",
    "Around 21, 28 off Vile Reef; plan for underwater breathing.",
    "Etwa 21, 28 bei Vile Reef; Atemzeit einplanen."
  ],
  "kroldok-stronghold": [
    "Riverglades ön görevlerini tamamla. Kalenin batı mağarası yaklaşık 37, 37.",
    "Finish Riverglades prerequisites. Western cave near 37, 37.",
    "Vorquests in den Flusslanden abschließen. Westliche Höhle etwa 37, 37."
  ],
  "alcaz-prison": [
    "Mathias Shaw (Stormwind) veya Eitrigg (Orgrimmar) ile görev zincirini kontrol et. Adadaki büyük binanın alt katı yaklaşık 75, 15.",
    "Check quest chains with Mathias Shaw (Stormwind) or Eitrigg (Orgrimmar). Basement of the large island building, around 75, 15.",
    "Questketten bei Mathias Shaw (Sturmwind) oder Eitrigg (Orgrimmar) prüfen. Keller des großen Inselgebäudes, etwa 75, 15."
  ],
  "blackmaw-hold": [
    "Ana görev için Timbermaw Neutral gerekir; bu genel giriş şartı olarak doğrulanmadı.",
    "The main quest requires Timbermaw Neutral; not confirmed as a general entry requirement.",
    "Hauptquest benötigt neutralen Timbermaw-Ruf; kein bestätigter allgemeiner Zugangszwang."
  ],
  "shapers-terrace": [
    "Marshal's Refuge kuzeyindeki yükseltide yaklaşık 48, 6. Nanaya'ya ulaşmak için dört kristal istasyonu etkinleştirip Cinder, Snowtalon, Vitrix ve Bolt'u yen.",
    "Around 48, 6 above Marshal's Refuge. Activate four crystal stations and defeat Cinder, Snowtalon, Vitrix and Bolt to reach Nanaya.",
    "Etwa 48, 6 oberhalb von Marshal's Refuge. Vier Kristallstationen aktivieren und Cinder, Snowtalon, Vitrix und Bolt besiegen, um Nanaya zu erreichen."
  ]
};
const itemEffects:Record<string,Record<string,LocalText>>={
  "drowned-city": {
    "Heart of the Primeval": [
      "Trinket · 30 sn büyü hasarı ve healing en fazla +19.",
      "Trinket · up to +19 spell damage and healing for 30 sec.",
      "Schmuckstück · bis zu +19 Zauberschaden und Heilung für 30 Sek."
    ]
  },
  "alcaz-prison": {
    "Fingerbreaker Stamp": [
      "Trinket · Bleed etkisindeyken +38 Strength.",
      "Trinket · +38 Strength while bleeding.",
      "Schmuckstück · +38 Stärke unter Blutung."
    ],
    "Zarla's Snack Pouch": [
      "Trinket · geçici koruyucu Black Dragon Whelp çağırır.",
      "Trinket · summons a temporary protective Black Dragon Whelp.",
      "Schmuckstück · beschwört kurzzeitig einen schützenden Black Dragon Whelp."
    ]
  },
  "blackmaw-hold": {
    "Scalding Flamehoof": [
      "Trinket · 20 sn +%14 hareket hızı; %14 daha fazla Fire hasarı alınır.",
      "Trinket · +14% movement speed for 20 sec; +14% Fire damage taken.",
      "Schmuckstück · +14 % Bewegungstempo für 20 Sek.; +14 % erlittener Feuerschaden."
    ],
    "Behemoth Bones": [
      "Trinket · 480–530 can yeniler.",
      "Trinket · heals 480–530 health.",
      "Schmuckstück · heilt 480–530 Gesundheit."
    ]
  }
};
export function dungeonItemEffect(id:string,name:string,locale:Locale){return itemEffects[id]?.[name]?.[locale==="tr"?0:locale==="en"?1:2]}
