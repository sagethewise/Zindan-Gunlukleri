"use client";
import {useState} from "react";
import styles from "./Universe.module.css";
export type Entry={label:string;title:string;body:string;href?:string;link?:string};
export default function WorldTabs({entries}:{entries:Entry[]}){
 const [index,select]=useState(0);
 const current=entries[index]??entries[0];
 return <>
 <div className={styles.tabs} role="group" aria-label={entries.map(e=>e.label).join(", ")}>
 {entries.map((e,i)=><button type="button" key={e.label} aria-pressed={i===index} aria-controls="world-content" onClick={()=>select(i)}>{e.label}</button>)}
 </div>
 <article id="world-content" className={styles.content} aria-live="polite">
 <h2>{current.title}</h2><p>{current.body}</p>
 {current.href&&<a className="dd-text-link" href={current.href}>{current.link} →</a>}
 </article></>
}