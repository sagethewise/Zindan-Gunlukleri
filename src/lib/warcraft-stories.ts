import type {Locale} from "./i18n";
export const warcraftLoreGuide="azeroth-warcraft-universe-lore-guide";
/** Former Warcraft realm pages and the heading ids of their sections in the Azeroth lore guide. */
export const warcraftStories:Record<string,Record<Locale,string>>={
 stratholme:{tr:"stratholmea-iki-kez-girmek",en:"entering-stratholme-twice",de:"zweimal-nach-stratholme"},
 sylvanas:{tr:"sylvanasın-iki-silvermoonu",en:"the-two-silvermoons-of-sylvanas",de:"sylvanas-und-die-zwei-gesichter-von-silbermond"},
 books:{tr:"arthasın-hikâyesi-nereden-okunur",en:"reading-arthass-story",de:"arthas-zum-nachlesen"},
 film:{tr:"warcraft-filmi-bu-anlatının-neresinde",en:"where-does-the-warcraft-film-fit",de:"wohin-gehört-der-warcraft-film"},
 midnight:{tr:"midnightta-quelthalasa-dönüş",en:"returning-to-quelthalas-in-midnight",de:"rückkehr-nach-quelthalas-in-midnight"},
};
/** Section id for an old realm path, or "" when the path is not one of the five stories. */
export function warcraftStorySection(path:string,locale:Locale){
 const slug=path.split("/").filter(Boolean).pop()??"";
 return Object.hasOwn(warcraftStories,slug)?warcraftStories[slug][locale]:"";
}
