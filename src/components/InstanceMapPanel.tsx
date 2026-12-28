"use client";
import {useEffect,useState} from "react";
import type {Locale} from "@/lib/i18n";
import type {InstanceExtra} from "@/lib/instance-extra";
import {InstanceMaps,type InstanceMapRecord} from "./InstanceMaps";
export default function InstanceMapPanel({slug,kind,locale,interior}:{interior?:InstanceExtra["interior"];slug:string;kind:"dungeon"|"raid";locale:Locale}){
 const [state,setState]=useState<{slug:string;record:InstanceMapRecord|null}>({slug:"",record:null});
 useEffect(()=>{const ac=new AbortController();fetch("/api/forever/instances?"+new URLSearchParams({slug,kind,maps:"1"}),{signal:ac.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(r=>{if(!ac.signal.aborted&&r.slug===slug&&r.record?.kind===kind)setState({slug,record:r.record})}).catch(()=>{if(!ac.signal.aborted)setState({slug,record:null})});return()=>ac.abort()},[slug,kind]);
 const record=state.slug===slug?state.record:null;
 if(!record)return state.slug===slug?null:<p role="status">{locale==="tr"?"Harita yükleniyor…":locale==="de"?"Karte wird geladen…":"Loading map…"}</p>;
 return <InstanceMaps key={slug} record={record} locale={locale} interior={interior} assetBase="https://everpath.zindangunlukleri.com"/>;
}
