import {universeLabels,type Locale} from "./i18n";
export const categories=[
 {id:"bilimkurgu",worlds:[["dune","Dune"],["star-wars","Star Wars"]]},
 {id:"fantastik",worlds:[["warcraft","Warcraft"],["harry-potter","Harry Potter"],["lord-of-the-rings","The Lord of the Rings"]]},
 {id:"anime",worlds:[["frieren","Frieren"],["black-clover","Black Clover"],["delicious-in-dungeon","Delicious in Dungeon"]]}
];
export function categoryTitle(locale:Locale,id:string){
 return universeLabels[locale][1+categories.findIndex(c=>c.id===id)];
}
export const pairs=categories.flatMap(c=>c.worlds.map(([world,name])=>({id:c.id,world,name})));
export function categoryParams(){return categories.map(({id})=>({id}))}
export function worldParams(){return pairs.map(({id,world})=>({id,world}))}

export function worldTitle(locale:Locale,id:string,name:string){
 return id==="lord-of-the-rings"?{tr:"Yüzüklerin Efendisi",en:name,de:"Der Herr der Ringe"}[locale]:name;
}