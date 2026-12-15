// Public Storage assets uploaded by the editorial team, 2026-12-15.
const base="https://sabqnocmojsvqchufplj.supabase.co/storage/v1/object/public/universes/harry-potter/";
export const hogwartsMedia={
 crest:base+"hogwarts-crest.webp",
 gryffindor:base+"gryffindor-crest.webp",
 hufflepuff:base+"hufflepuff-crest.webp",
 ravenclaw:base+"ravenclaw-crest.webp",
 slytherin:base+"slytherin-crest.webp",
 deathEaters:base+"death-eaters.webp",
 phoenix:base+"order-of-the-phoenix.webp",
 army:base+"dumbledors-army.webp",
 ministry:base+"ministry-of-magic.webp",
 hallows:base+"deathly-hallow.webp",
 greatHall:base+"great-hall.webp?v=20261215-125231",
 wandlore:base+"wandlore.webp",
 creatures:base+"fantastic-beat.webp",
 war:base+"wizardy-war.webp",
 characters:base+"characters.webp",
} as const;
export const hogwartsArticleImages:Record<string,string>={
 "hogwarts":hogwartsMedia.greatHall,
 "buyu-sistemi":hogwartsMedia.wandlore,
 "sihirli-yaratiklar":hogwartsMedia.creatures,
 "kronoloji":hogwartsMedia.war,
 "karakterler":hogwartsMedia.characters,
 "hbo":hogwartsMedia.greatHall,
 "harry-potter-series":hogwartsMedia.greatHall,
};
export const hogwartsEmblems:Record<string,string>={
 "Gryffindor":hogwartsMedia.gryffindor,
 "Hufflepuff":hogwartsMedia.hufflepuff,
 "Ravenclaw":hogwartsMedia.ravenclaw,
 "Slytherin":hogwartsMedia.slytherin,
 "Ölüm Yiyenler / Death Eaters":hogwartsMedia.deathEaters,
 "Zümrüdüanka Yoldaşlığı / Order of the Phoenix":hogwartsMedia.phoenix,
 "Dumbledore’un Ordusu / Dumbledore’s Army":hogwartsMedia.army,
 "Sihir Bakanlığı / Ministry of Magic":hogwartsMedia.ministry,
 "Ölüm Yadigârları / Deathly Hallows":hogwartsMedia.hallows,
};
export const isHogwartsStorageImage=(url:string)=>url.startsWith(base);
