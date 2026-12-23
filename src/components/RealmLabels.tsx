import type {Locale} from "@/lib/i18n";
import {sources,storyTypes} from "./dune-registry";
export function storyType(slug:string){
 if(["republic","numenor","stratholme","eregion"].includes(slug))return 2;
 if(["beren-luthien","meteor"].includes(slug))return 4;
 if(["rebellion","ainulindale","silmarils"].includes(slug))return 3;
 return 1;
}
export function RealmLabels({locale,world,section,slug}:{locale:Locale;world:string;section:string;slug:string}){
 const screen=["films","series","animation","arcs","anime","news"].includes(section);
 const game=section==="games"||world==="warcraft"&&!screen&&section!=="books";
 const expanded=section==="other"||world==="star-wars"&&section==="books"||world==="warcraft"&&section==="books";
 const anime=["frieren","black-clover","delicious-in-dungeon"].includes(world);
 const animeLabel={tr:"Anime Uyarlaması",en:"Anime adaptation",de:"Anime-Adaption"};
 const ids=slug==="visions"?[2,4]:screen?[2]:game?[3]:expanded?[1]:[0];
 return <div className="dd-reader-tags">{ids.map(i=><span key={i} style={{border:"1px solid "+["#e5b966","#83b9fc","#cd9cf9","#8bd3b1","#c7cbd2"][i]}}>{i===2&&anime?animeLabel[locale]:sources(locale)[i]}</span>)}{section==="lore"&&<span>{storyTypes(locale)[storyType(slug)]}</span>}</div>
}