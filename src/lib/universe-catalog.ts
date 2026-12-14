import {universeLabels,type Locale} from "./i18n";
export const categories=[
 {id:"bilimkurgu",worlds:[["dune","Dune"],["star-wars","Star Wars"]]},
 {id:"fantastik",worlds:[["harry-potter","Harry Potter"],["lord-of-the-rings","The Lord of the Rings"]]},
 {id:"anime",worlds:[["frieren","Frieren"],["black-clover","Black Clover"],["delicious-in-dungeon","Delicious in Dungeon"]]}
];
export function categoryTitle(locale:Locale,id:string){
 return universeLabels[locale][1+categories.findIndex(c=>c.id===id)];
}
export const pairs=categories.flatMap(c=>c.worlds.map(([world,name])=>({id:c.id,world,name})));
export function categoryParams(){return categories.map(({id})=>({id}))}
export function worldParams(){return pairs.map(({id,world})=>({id,world}))}

export function worldTitle(locale:Locale,id:string,name:string){
 return id==="harry-potter"?{tr:"Hogwarts Dünyası",en:"The World of Hogwarts",de:"Die Welt von Hogwarts"}[locale]:id==="lord-of-the-rings"?{tr:"Orta Dünya",en:"Middle-earth",de:"Mittelerde"}[locale]:name;
}