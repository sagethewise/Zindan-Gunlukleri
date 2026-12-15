"use client";
import Image from "next/image";
import {useState} from "react";
import s from "./DuneDiscover.module.css";

export const planetPreviewSizes="(max-width:760px) 50vw, (max-width:1280px) 25vw, 200px";
export const planetDirectorySizes="(max-width:620px) 50vw, (max-width:900px) 220px, 200px";
export const houseArtSizes="(max-width:620px) 33vw, (max-width:1050px) 33vw, 260px";

type Props={src?:string;fallbackSrc?:string;sizes:string;position?:string;shade?:"planet"|"house"|"faction"};
export default function RealmCardArt({src,fallbackSrc,sizes,position="center",shade="planet"}:Props){
 const [failed,setFailed]=useState<string[]>([]);
 const current=[src,fallbackSrc].find(url=>url&&!failed.includes(url));
 return <span className={s.cardArtLayer} data-shade={shade} aria-hidden="true">
 {current&&<Image src={current} fill sizes={sizes} alt="" draggable={false} loading="lazy" style={{objectFit:"cover",objectPosition:position}} onError={()=>setFailed(old=>old.includes(current)?old:[...old,current])}/>}
 </span>;
}
