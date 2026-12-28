import {hubForGuide} from "./game-hubs";
import type {Locale} from "./i18n";
import type {PostSummary} from "./types";

// Editorial connections take precedence over recency within the same game.
export const guideConnections: Record<string, readonly string[]> = {
"wow-forever-alchemy-guide": ["wow-forever-herbalism-guide","wow-forever-cooking-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-blacksmithing-guide": ["wow-forever-mining-guide","wow-forever-engineering-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-enchanting-guide": ["wow-forever-tailoring-guide","wow-forever-leatherworking-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-engineering-guide": ["wow-forever-mining-guide","wow-forever-blacksmithing-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-leatherworking-guide": ["wow-forever-skinning-guide","wow-forever-tailoring-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-tailoring-guide": ["wow-forever-enchanting-guide","wow-forever-first-aid-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-herbalism-guide": ["wow-forever-alchemy-guide","wow-forever-cooking-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-mining-guide": ["wow-forever-blacksmithing-guide","wow-forever-engineering-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-skinning-guide": ["wow-forever-leatherworking-guide","wow-forever-cooking-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-cooking-guide": ["wow-forever-fishing-guide","wow-forever-herbalism-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-first-aid-guide": ["wow-forever-tailoring-guide","wow-forever-cooking-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-fishing-guide": ["wow-forever-cooking-guide","wow-forever-alchemy-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide","wow-forever-camping-guide"],
"wow-forever-professions-starter-guide": ["wow-forever-alchemy-guide","wow-forever-blacksmithing-guide","wow-forever-leatherworking-guide"],
"wow-forever-poisons-guide": ["wow-forever-lockpicking-guide","wow-forever-professions-starter-guide","wow-forever-legacy-system-guide"],
"wow-forever-lockpicking-guide": ["wow-forever-poisons-guide","wow-forever-professions-starter-guide","wow-forever-dungeon-overview-guide","wow-forever-legacy-system-guide"],
"wow-forever-leveling-class-analysis": ["wow-forever-class-population-december-2026","wow-forever-casual-class-analysis","wow-forever-hybrid-class-comparison","wow-forever-endgame-class-outlook"],
"wow-forever-casual-class-analysis": ["wow-forever-class-population-december-2026","wow-forever-leveling-class-analysis","wow-forever-hybrid-class-comparison","wow-forever-endgame-class-outlook"],
"wow-forever-hybrid-class-comparison": ["wow-forever-class-population-december-2026","wow-forever-leveling-class-analysis","wow-forever-casual-class-analysis","wow-forever-endgame-class-outlook"],
"wow-forever-endgame-class-outlook": ["wow-forever-class-population-december-2026","wow-forever-leveling-class-analysis","wow-forever-casual-class-analysis","wow-forever-hybrid-class-comparison"],
  "wow-forever-class-population-december-2026": ["wow-forever-rogue-mage-warlock-analysis","wow-forever-hunter-level-60-paradox","wow-forever-endgame-class-outlook","wow-forever-hybrid-class-comparison"],
  "wow-forever-rogue-mage-warlock-analysis": ["wow-forever-class-population-december-2026","wow-forever-hunter-level-60-paradox"],
  "wow-forever-hunter-level-60-paradox": ["wow-forever-class-population-december-2026","wow-forever-rogue-mage-warlock-analysis"],
  "azeroth-warcraft-universe-lore-guide": ["wow-forever-al-aketh-rising-2026", "wow-midnight-echoes-worldcore-december-2026", "wow-forever-legacy-system-guide"],
  "warcraft-2028-2029-roadmap-gossip": ["wow-new-executive-producer-ion-hazzikostas-2026", "wow-forever-legacy-system-guide", "wow-forever-al-aketh-rising-2026"],
  "wow-forever-camping-guide": ["wow-forever-crafted-raid-gear-professions-2026", "wow-forever-legacy-system-guide", "wow-forever-pouch-violet-dust-december-2026"],
  "wow-forever-crafted-raid-gear-professions-2026": ["wow-forever-camping-guide", "wow-forever-hotfixes-december-1-2026", "wow-forever-december-calendar-2026"],
  "wow-forever-legacy-system-guide": ["wow-forever-camping-guide", "wow-forever-al-aketh-rising-2026", "wow-forever-december-calendar-2026"],
  "wow-forever-december-calendar-2026": ["wow-forever-crafted-raid-gear-professions-2026", "wow-forever-camping-guide", "wow-forever-pouch-violet-dust-december-2026"],
  "wow-forever-hotfixes-december-1-2026": ["wow-forever-crafted-raid-gear-professions-2026", "wow-forever-camping-guide", "wow-forever-hotfixes-november-25-2026"],
  "wow-forever-hotfixes-november-25-2026": ["wow-forever-hotfixes-december-1-2026", "wow-forever-camping-guide", "wow-forever-crafted-raid-gear-professions-2026"],
  "wow-forever-pouch-violet-dust-december-2026": ["wow-forever-camping-guide", "wow-forever-december-calendar-2026", "wow-forever-legacy-system-guide"],
  "wow-forever-al-aketh-rising-2026": ["azeroth-warcraft-universe-lore-guide", "wow-forever-legacy-system-guide", "wow-forever-camping-guide"],
  "wow-forever-ptr-battle-net-2026": ["wow-forever-hotfixes-december-1-2026", "wow-forever-hotfixes-november-25-2026", "wow-forever-december-calendar-2026"],
  "sorcerer-ball-lightning-endgame-s16": ["sorcerer-static-field-blizzard-leveling-s16", "sorcerer-meteor-endgame-s16", "sorcerer-firewall-endgame-s16"],
  "sorcerer-meteor-endgame-s16": ["sorcerer-ball-lightning-endgame-s16", "sorcerer-firewall-endgame-s16", "sorcerer-incinerate-leveling-s16"],
  "sorcerer-firewall-endgame-s16": ["sorcerer-incinerate-leveling-s16", "sorcerer-meteor-endgame-s16", "sorcerer-ball-lightning-endgame-s16"],
  "sorcerer-incinerate-leveling-s16": ["sorcerer-incinerate-endgame-s16", "sorcerer-ball-lightning-endgame-s16", "sorcerer-firewall-endgame-s16"],
  "warlock-dread-claws-endgame-s16": ["warlock-dread-claws-leveling-s16", "warlock-umbral-chains-endgame-s16", "warlock-succubus-endgame-s16"],
  "warlock-umbral-chains-endgame-s16": ["warlock-dread-claws-endgame-s16", "warlock-succubus-endgame-s16", "warlock-dread-claws-leveling-s16"],
  "warlock-succubus-endgame-s16": ["warlock-dread-claws-endgame-s16", "warlock-umbral-chains-endgame-s16", "warlock-dread-claws-leveling-s16"],
  "warlock-dread-claws-leveling-s16": ["warlock-dread-claws-endgame-s16", "warlock-blazing-scream-leveling-s16", "warlock-umbral-chains-endgame-s16"],
  "rogue-flurry-dance-of-knives-endgame-s16": ["rogue-dance-of-knives-leveling-s16", "rogue-rain-of-arrows-endgame-s16"],
  "rogue-rain-of-arrows-endgame-s16": ["rogue-flurry-dance-of-knives-endgame-s16", "rogue-dance-of-knives-leveling-s16"],
  "barbarian-flay-endgame-s16": ["barbarian-whirlwind-endgame-s16", "barbarian-whirlwind-leveling-s16"],
  "spiritborn-evade-endgame-s16": ["spiritborn-stinger-leveling-s16", "spiritborn-rock-splitter-leveling-s16"],
  "spiritborn-rock-splitter-leveling-s16": ["spiritborn-evade-endgame-s16", "spiritborn-stinger-leveling-s16"],
  "paladin-blessed-shield-thorns-endgame-s16": ["paladin-blessed-shield-thorns-leveling-s16", "paladin-blessed-hammer-leveling-s16"],
  "paladin-blessed-shield-thorns-leveling-s16": ["paladin-blessed-shield-thorns-endgame-s16", "paladin-blessed-hammer-leveling-s16"],
  "paladin-blessed-hammer-leveling-s16": ["paladin-blessed-shield-thorns-endgame-s16", "paladin-blessed-shield-thorns-leveling-s16"],
  "rogue-shadow-dance-of-knives-endgame-s16": ["rogue-dance-of-knives-leveling-s16", "rogue-flurry-dance-of-knives-endgame-s16", "rogue-rapid-fire-endgame-s16"],
  "rogue-rapid-fire-endgame-s16": ["rogue-rain-of-arrows-endgame-s16", "rogue-shadow-dance-of-knives-endgame-s16", "rogue-dance-of-knives-leveling-s16"],
  "rogue-death-trap-endgame-s16": ["rogue-rain-of-arrows-endgame-s16", "rogue-shadow-dance-of-knives-endgame-s16", "rogue-dance-of-knives-leveling-s16"],
  "barbarian-double-swing-endgame-s16": ["barbarian-whirlwind-leveling-s16", "barbarian-flay-endgame-s16", "barbarian-frenzy-endgame-s16"],
  "barbarian-frenzy-endgame-s16": ["barbarian-double-swing-endgame-s16", "barbarian-whirlwind-leveling-s16", "barbarian-whirlwind-endgame-s16"],
  "paladin-divine-lance-endgame-s16": ["paladin-blessed-hammer-leveling-s16", "paladin-advance-endgame-s16", "paladin-zeal-endgame-s16"],
  "paladin-advance-endgame-s16": ["paladin-blessed-hammer-leveling-s16", "paladin-divine-lance-endgame-s16", "paladin-zeal-endgame-s16"],
  "paladin-zeal-endgame-s16": ["paladin-blessed-hammer-leveling-s16", "paladin-divine-lance-endgame-s16", "paladin-advance-endgame-s16"],
  "paladin-shield-charge-endgame-s16": ["paladin-blessed-shield-thorns-leveling-s16", "paladin-blessed-shield-thorns-endgame-s16", "paladin-advance-endgame-s16"],
  "necromancer-bone-spirit-endgame-s16": ["necromancer-minion-leveling-s16", "necromancer-corpse-explosion-endgame-s16", "necromancer-minion-endgame-s16"],
  "necromancer-minion-endgame-s16": ["necromancer-minion-leveling-s16", "necromancer-golem-endgame-s16", "necromancer-corpse-explosion-endgame-s16"],
  "necromancer-golem-endgame-s16": ["necromancer-minion-leveling-s16", "necromancer-minion-endgame-s16", "necromancer-corpse-explosion-endgame-s16"],
  "necromancer-corpse-explosion-endgame-s16": ["necromancer-minion-leveling-s16", "necromancer-bone-spirit-endgame-s16", "necromancer-golem-endgame-s16"],
  "druid-companion-endgame-s16": ["druid-lightning-storm-claw-leveling-s16", "druid-leap-trample-endgame-s16"],
  "sorcerer-incinerate-endgame-s16": ["sorcerer-incinerate-leveling-s16", "sorcerer-ball-lightning-endgame-s16", "sorcerer-firewall-endgame-s16"],
  "sorcerer-blizzard-endgame-s16": ["sorcerer-static-field-blizzard-leveling-s16", "sorcerer-meteor-endgame-s16", "sorcerer-ball-lightning-endgame-s16"],
  "spiritborn-razor-wings-endgame-s16": ["spiritborn-stinger-leveling-s16", "spiritborn-evade-endgame-s16", "spiritborn-pestilent-swarm-endgame-s16"],
  "spiritborn-pestilent-swarm-endgame-s16": ["spiritborn-stinger-leveling-s16", "spiritborn-evade-endgame-s16", "spiritborn-razor-wings-endgame-s16"],
  "spiritborn-stinger-endgame-s16": ["spiritborn-stinger-leveling-s16", "spiritborn-evade-endgame-s16", "spiritborn-razor-wings-endgame-s16"],
  "warlock-abyssal-colossus-endgame-s16": ["warlock-dread-claws-leveling-s16", "warlock-dread-claws-endgame-s16", "warlock-blazing-scream-endgame-s16"],
  "warlock-blazing-scream-endgame-s16": ["warlock-blazing-scream-leveling-s16", "warlock-dread-claws-endgame-s16", "warlock-umbral-chains-endgame-s16"],
  "barbarian-whirlwind-leveling-s16": ["barbarian-whirlwind-endgame-s16", "diablo-iv-season-16-tyraels-gambit"],
  "barbarian-whirlwind-endgame-s16": ["barbarian-whirlwind-leveling-s16", "diablo-iv-season-16-tyraels-gambit"],
  "druid-lightning-storm-claw-leveling-s16": ["druid-leap-trample-endgame-s16", "diablo-iv-season-16-tyraels-gambit"],
  "wow-burning-crusade-pvp-season-3-end-january-2027": ["wow-burning-crusade-fury-of-the-sunwell-january-2027", "wow-retail-lore-quelthalas-sunwell"],
  "wow-burning-crusade-fury-of-the-sunwell-january-2027": ["wow-retail-lore-quelthalas-sunwell", "wow-burning-crusade-pvp-season-3-end-january-2027"],
  "druid-leap-trample-endgame-s16": ["druid-lightning-storm-claw-leveling-s16", "diablo-iv-season-16-tyraels-gambit"],
};

const genericTags = new Set(["News", "Guide", "World of Warcraft", "Diablo IV", "Diablo 4"]);

export function relatedGuides(current: PostSummary, posts: PostSummary[], limit = 3): PostSummary[] {
  if (limit <= 0) return [];
  const hub = hubForGuide(current.slug)?.id;
  const season = current.metadata.tags?.find(tag => /^Season \d+$/.test(tag));
  const ordered = guideConnections[current.slug] ?? [];
  // The Classic hub is still small, so its stories also draw on general Warcraft posts.
  const classic = hub === "world-of-warcraft-classic";
  const inHub = (slug: string) => {
    const other = hubForGuide(slug)?.id;
    return !hub || other === hub || (classic && (other === "world-of-warcraft" || ordered.includes(slug)));
  };
  const candidates = Array.from(new Map(posts.map(post => [post.slug, post])).values())
    .filter(post => post.slug !== current.slug && inHub(post.slug) && (!season || post.metadata.tags?.includes(season)));
  const tags = new Set(current.metadata.tags?.filter(tag => !genericTags.has(tag)));
  function score(post: PostSummary) {
    return (post.metadata.tags ?? []).reduce((value, tag) => value + (tags.has(tag) ? 1 : 0), 0);
  }
  candidates.sort((a, b) => {
    const aIndex = ordered.indexOf(a.slug), bIndex = ordered.indexOf(b.slug);
    if (aIndex >= 0 || bIndex >= 0) return (aIndex < 0 ? Infinity : aIndex) - (bIndex < 0 ? Infinity : bIndex);
    return score(b) - score(a) || (Date.parse(b.metadata.date) || 0) - (Date.parse(a.metadata.date) || 0) || a.slug.localeCompare(b.slug);
  });
  return candidates.slice(0, limit);
}

const tools = {
  professions: {
    path: "professions",
    tr: ["Tariflerini ve gerekli malzemeleri planlamak için", "Everpath meslek araçlarını aç"],
    en: ["Plan recipes and required materials with", "Everpath’s profession tools"],
    de: ["Plane Rezepte und benötigte Materialien mit", "den Berufswerkzeugen von Everpath"],
  },
  pets: {
    path: "pets",
    tr: ["Evcil hayvan koleksiyonunu takip etmek için", "Everpath Pets’i aç"],
    en: ["Keep track of your pet collection with", "Everpath Pets"],
    de: ["Behalte deine Begleitersammlung im Blick mit", "Everpath Pets"],
  },
  atlas: {
    path: "atlas",
    tr: ["Keşif rotanı hazırlarken", "Everpath Living Atlas’a göz at"],
    en: ["Plan your exploration with", "Everpath’s Living Atlas"],
    de: ["Plane deine Erkundung mit", "dem Living Atlas von Everpath"],
  },
} as const;
const toolForGuide: Record<string, keyof typeof tools> = {
  "wow-forever-camping-guide": "professions",
  "wow-forever-crafted-raid-gear-professions-2026": "professions",
  "wow-forever-legacy-system-guide": "pets",
  "wow-forever-december-calendar-2026": "atlas",
};

export function guideTool(slug: string, locale: Locale) {
  const key = toolForGuide[slug];
  if (!key) return null;
  const tool = tools[key], [lead, label] = tool[locale];
  return {href: `https://everpath.zindangunlukleri.com/#/${tool.path}`, lead, label};
}
