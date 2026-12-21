"use client";
import {useEffect,useState} from "react";
import type {InstanceBundle,InstanceSummary,InstanceKind} from "@/lib/forever/instance-model";
import type {QuestRow} from "@/lib/forever/catalogue-model";
export function useInstanceCatalogue(){
 const [rows,setRows]=useState<InstanceSummary[]>([]);
 useEffect(()=>{const ac=new AbortController();fetch("/api/forever/instances",{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.source==="supabase-archive"&&Array.isArray(r.rows))setRows(r.rows)}).catch(()=>{});return()=>ac.abort()},[]);
 return rows;
}
export function useInstanceArchive(slug:string,kind:InstanceKind,enabled=true){
 const [state,setState]=useState<{slug:string;data:InstanceBundle|null}>({slug:"",data:null});
 useEffect(()=>{if(!enabled)return;const ac=new AbortController();
  fetch("/api/forever/instances?"+new URLSearchParams({slug,kind}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json() as Promise<InstanceBundle>}).then(data=>{if(!ac.signal.aborted)setState({slug,data})}).catch(()=>{});return()=>ac.abort()
 },[slug,kind,enabled]);
 return state.slug===slug?state.data:null;
}
export function useInstanceQuestRows(slug:string,enabled=true){
 const [state,setState]=useState<{slug:string;rows:QuestRow[]}>({slug:"",rows:[]});
 useEffect(()=>{if(!enabled)return;const ac=new AbortController();
 fetch("/api/forever/quests?"+new URLSearchParams({slug}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.source==="supabase-archive"&&r.slug===slug&&Array.isArray(r.rows))setState({slug,rows:r.rows})}).catch(()=>{});return()=>ac.abort()
 },[slug,enabled]);
 return state.slug===slug?state.rows:[];
}
export type EntryRecord={key:string;scope:string;requirement:string;note:[string,string,string];quest:{id:number;name:string}|null;item:{id:string;name:string}|null;faction:string};
export function useInstanceAccessRows(slug:string,kind:InstanceKind,enabled=true){
 const [state,setState]=useState<{slug:string;rows:EntryRecord[]}>({slug:"",rows:[]});
 useEffect(()=>{if(!enabled)return;const ac=new AbortController();
 fetch("/api/forever/instances?"+new URLSearchParams({slug,kind,access:"1"}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.source==="supabase-archive"&&r.slug===slug&&Array.isArray(r.rows))setState({slug,rows:r.rows})}).catch(()=>{});return()=>ac.abort()
 },[slug,kind,enabled]);
 return state.slug===slug?state.rows:[];
}
