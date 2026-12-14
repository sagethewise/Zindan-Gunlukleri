import content from "./hogwarts-content.json";
export const hogwartsHub=content.hub;
export const hogwartsArticles=content.articles;
export const hogwartsNewSlugs=hogwartsArticles.filter(a=>a.slug!=="hogwarts").map(a=>a.slug);
export const hogwartsArticle=(slug:string)=>hogwartsArticles.find(a=>a.slug===slug);
