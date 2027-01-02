/**
 * How each cover sits in the 3:1 reader banner.
 * Artwork drawn at 3:1 fills it untouched. Other art is cropped top and bottom, never at the
 * sides: `focus` is the vertical object-position that keeps the subject in view. Logos, book
 * covers and screenshots that lose their meaning when cropped are shown whole instead.
 */
const focus:Record<string,number>={
 "/images/bg3.8.jpg":80,"/images/bg3.jpg":60,"/images/pathofexile.jpg":28,"/images/d4-s11.png":0,"/images/diablo4.jpg":37,
 "/images/builds/necromancer-minion-leveling-s16.webp":8,"/images/builds/rogue-dance-of-knives-leveling-s16.webp":18,
 "/images/builds/sorcerer-static-field-blizzard-leveling-s16.webp":10,"/images/builds/spiritborn-stinger-leveling-s16.webp":26,
 "/images/builds/warlock-blazing-scream-leveling-s16.webp":12,"/images/oblivion.jpeg":15,"/images/worldofdarkness.webp":90,
 "/images/quill-volley-spiritborn-endgame.jpg":35,"/images/sorcerer.png":15,"/images/wow1.jpeg":35,"/images/wow-forever-raid-night-one.webp":0,
 "G15MK5CTEFNZ1691526628513":60,"6IOXC42AUBHX1789319298469":65,"LTGRRLFRUDS21788460872853":60,
 "b55ba3a732acd8bdc4128c361d688c71":60,"2BzzL39yxYU":50,
 "poe2-launch-hotfixes":20,
 "apps.4974.13550459053619040":12,
 "/covers/warcraft-iii-battle.webp":25,"/covers/diablo-iv-barbarian-battle.webp":50,"/covers/diablo-iv-bear-companions.webp":35,"/covers/diablo-iv-werebear-storm.webp":45,"/covers/diablo-ii-resurrected-22-nights-of-terror.webp":0,"/covers/divinity-town.webp":30,"/covers/divinity-burning-idol.webp":30,"/covers/divinity-logo.webp":45,"/covers/wow-forever-campfire.webp":55,"/covers/wow-forever-alliance-party.webp":38,"/covers/wow-forever-horde-party.webp":50,"/covers/wow-forever-three-heroes.webp":27,"/covers/wow-forever-horde-trio.webp":32,"/covers/wow-midnight-season-rewards.webp":30,"/covers/wow-fury-of-the-sunwell.webp":38,"/covers/wow-winter-veil-greench.webp":40,"/covers/wow-trading-post-january-2027.webp":42,"/covers/wow-midnight-season-2-mount.webp":48,"/covers/diablo-iii-darkening-of-tristram.webp":35,"/covers/wow-forever-talents.webp":45,"/covers/diablo-iv-war-against-death.webp":55,
};
const whole=["/images/dnd-cover.jpg","/images/mtg-ranked.webp","/images/oblivion2.jpg","/images/poe2-death-recap.webp","/images/wow-forever-cover.webp",
 "/images/wow-midnight-logo.webp","/images/wow-classic-logo.webp","/covers/wow-world-map-blizzard.webp","G9O3NIE6LBWG1789320167615","STYGBO236XGJ1789168924426","bfa293e6b05b93e49b8c47c25f278eb9",
 "bSw8rW7fZ5c","hlsH0ivB-6c","kuB1dkCGJjg","xT4l30ptgx0","9798217298518"];

export function coverFit(src:string):{whole:boolean;position:string}{
 const key=Object.keys(focus).find(k=>src.includes(k));
 return {whole:whole.some(k=>src.includes(k)),position:"50% "+(key?focus[key]:40)+"%"};
}

const titleCase=(slug:string)=>slug.split("-").map(w=>w==="of"?w:w[0].toUpperCase()+w.slice(1)).join(" ");

/** Profession and Diablo build banners carry their name as lettering; the alt text repeats it. */
export function bannerLettering(src:string):string|undefined{
 const profession=src.match(/\/profession-([a-z-]+)-cover\.webp$/)?.[1];
 if(profession)return titleCase(profession);
 const build=src.match(/\/builds\/covers\/([a-z]+)-([a-z-]+)-(endgame|leveling)-s\d+\.webp$/);
 return build?`${titleCase(build[2])}, ${titleCase(build[1])}, ${titleCase(build[3])}`:undefined;
}
