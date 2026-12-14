import {universeLabels,type Locale} from "./i18n";
export const categories=[
 {id:"bilimkurgu",worlds:[["dune","Dune"],["star-wars","Star Wars"],["warhammer-40k","Warhammer 40K"]]},
 {id:"fantastik",worlds:[["warcraft","Warcraft"]]},
 {id:"anime",worlds:[["frieren","Frieren"]]}
];
export function categoryTitle(locale:Locale,id:string){
 return universeLabels[locale][1+categories.findIndex(c=>c.id===id)];
}
export const pairs=categories.flatMap(c=>c.worlds.map(([world,name])=>({id:c.id,world,name})));
export function categoryParams(){return categories.map(({id})=>({id}))}
export function worldParams(){return pairs.map(({id,world})=>({id,world}))}
