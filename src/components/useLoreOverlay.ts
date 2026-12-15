"use client";
import {useCallback,useEffect,useId,useLayoutEffect,useRef,useState} from "react";
import type {PointerEvent,FocusEvent,MouseEvent} from "react";
import {trackEditorial} from "@/lib/editorial-analytics";

export type LorePreview={id:string;name:string;summary:string;safeSummary?:string;body:string;fields?:[string,string][];href?:string;spoiler?:boolean};
type Active=LorePreview&{anchor:HTMLElement};
const COLD=180,WARM=500,CLOSE=100;
export function useLoreOverlay(world:string){
 const atlasId=useId(),panel=useRef<HTMLDivElement>(null);
 const [tip,setTip]=useState<Active|null>(null);
 const [position,setPosition]=useState({left:0,top:0});
 const active=useRef<Active|null>(null),pinned=useRef(false),warmUntil=useRef(0);
 const openTimer=useRef<ReturnType<typeof setTimeout>|null>(null),closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const cancelOpen=useCallback(()=>{if(openTimer.current!==null)clearTimeout(openTimer.current);openTimer.current=null},[]);
 const cancelClose=useCallback(()=>{if(closeTimer.current!==null)clearTimeout(closeTimer.current);closeTimer.current=null},[]);
 const dismiss=useCallback(()=>{cancelOpen();cancelClose();pinned.current=false;active.current=null;warmUntil.current=0;setTip(null)},[cancelOpen,cancelClose]);
 const show=useCallback((data:LorePreview,anchor:HTMLElement,lock=false)=>{
  cancelOpen();cancelClose();pinned.current=lock;
  if(!anchor.isConnected)return;
  if(active.current?.id===data.id&&active.current.anchor===anchor)return;
  const next={...data,anchor};active.current=next;warmUntil.current=performance.now()+WARM;setTip(next);
  // Analytics must not hold up the first paint of a preview.
  const report=()=>trackEditorial("lore_tooltip_open",{universe_id:world,content_id:data.href?.split("/").pop()??data.id.slice(0,100)},1500);
  if(typeof window.requestIdleCallback==="function")window.requestIdleCallback(report,{timeout:1000});else setTimeout(report,0);
 },[world,cancelOpen,cancelClose]);
 const scheduleClose=useCallback(()=>{
  cancelOpen();cancelClose();if(pinned.current)return;
  closeTimer.current=setTimeout(()=>{closeTimer.current=null;if(pinned.current)return;active.current=null;warmUntil.current=performance.now()+WARM;setTip(null)},CLOSE);
 },[cancelOpen,cancelClose]);
 const bind=(data:LorePreview)=>({
  id:world==="dune"?"dune-"+data.id:undefined,
  onPointerEnter:(e:PointerEvent<HTMLButtonElement>)=>{if(e.pointerType!=="mouse"||pinned.current||e.buttons)return;cancelOpen();cancelClose();const anchor=e.currentTarget;if(active.current||performance.now()<warmUntil.current)show(data,anchor);else openTimer.current=setTimeout(()=>show(data,anchor),COLD)},
  onPointerLeave:(e:PointerEvent<HTMLButtonElement>)=>{if(e.relatedTarget instanceof Node&&panel.current?.contains(e.relatedTarget))return;scheduleClose()},
  onFocus:(e:FocusEvent<HTMLButtonElement>)=>{if(!pinned.current&&e.currentTarget.matches(":focus-visible"))show(data,e.currentTarget)},
  onBlur:(e:FocusEvent<HTMLButtonElement>)=>{if(e.relatedTarget instanceof Node&&panel.current?.contains(e.relatedTarget))return;scheduleClose()},
  onClick:(e:MouseEvent<HTMLButtonElement>)=>{if(pinned.current&&active.current?.id===data.id)dismiss();else show(data,e.currentTarget,true)},
  "aria-expanded":tip?.id===data.id,"aria-controls":tip?.id===data.id?atlasId:undefined
 });
 const place=useCallback(()=>{
  const a=active.current?.anchor,p=panel.current;if(!a||!p)return;if(!a.isConnected){dismiss();return}
  const r=a.getBoundingClientRect(),w=window.innerWidth,h=window.innerHeight,pw=p.offsetWidth,ph=p.offsetHeight,gap=12,pad=12;
  let left=r.right+gap,top=r.top;if(left+pw>w-pad)left=r.left-pw-gap;
  if(left<pad){left=Math.max(pad,Math.min(r.left,w-pw-pad));top=r.bottom+gap;if(top+ph>h-pad&&r.top-ph-gap>=pad)top=r.top-ph-gap}
  const next={left:Math.max(pad,Math.min(left,w-pw-pad)),top:Math.max(pad,Math.min(top,h-ph-pad))};
  setPosition(old=>old.left===next.left&&old.top===next.top?old:next);
 },[dismiss]);
 useLayoutEffect(()=>{if(tip)place()},[tip,place]);
 const opened=!!tip;
 useEffect(()=>{
  if(!opened||!panel.current)return;
  let frame=0;const update=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;place()})};
  const scroll=(e:Event)=>{if(e.target instanceof Node&&panel.current?.contains(e.target))return;if(!pinned.current)dismiss();else update()};
  const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(update):null;observer?.observe(panel.current);
  window.addEventListener("resize",update);window.addEventListener("scroll",scroll,true);
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener("resize",update);window.removeEventListener("scroll",scroll,true)};
 },[opened,place,dismiss]);
 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape"&&active.current){const anchor=active.current.anchor;const inside=panel.current?.contains(document.activeElement);dismiss();if(inside&&anchor){anchor.focus();dismiss()}}};
  const outside=(e:globalThis.PointerEvent)=>{if(e.target instanceof Node&&!active.current?.anchor.contains(e.target)&&!panel.current?.contains(e.target))dismiss()};
  const drag=()=>{if(!pinned.current)dismiss()};
  document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);document.addEventListener("dragstart",drag);window.addEventListener("blur",drag);
  return()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside);document.removeEventListener("dragstart",drag);window.removeEventListener("blur",drag);cancelOpen();cancelClose()};
 },[dismiss,cancelOpen,cancelClose]);
 return {atlasId,tip,position,panel,cancelClose,scheduleClose,dismiss,bind};
}
