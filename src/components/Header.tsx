"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { usePathname } from "next/navigation";
import { Menu, X, House, Gamepad2, Orbit, ScrollText, Mail, Compass, ArrowUpRight, ChevronDown, Rocket, WandSparkles, BookOpen } from "lucide-react";
import { localeFromPath, localizedPath, switchLocale, switchLocaleLocation, messages, locales, universeLabels, universePaths } from "@/lib/i18n";
import LanguageSuggestion from "./LanguageSuggestion";
import { dismissLanguageSuggestion, rememberLanguageChoice } from "@/lib/language-preference";
import styles from "./Universe.module.css";
const sections = [["home",House],["games",Gamepad2],["about",ScrollText],["contact",Mail]] as const;
const worlds = [["dune",Rocket],["warcraft",WandSparkles],["frieren",BookOpen]] as const;
function Worlds({path,close}:{path:string;close:()=>void}) {
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const locale=localeFromPath(path);
  const labels=universeLabels[locale];
  const url=universePaths[locale];
  useEffect(()=>{
    if(!open)return;
    function outside(e:Event){if(!root.current?.contains(e.target as Node))setOpen(false)}
    document.addEventListener("pointerdown",outside);
    document.addEventListener("focusin",outside);
    return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("focusin",outside)};
  },[open]);
  function select(){setOpen(false);close()}
  return <div ref={root} className={styles.wrap} onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);root.current?.querySelector("button")?.focus()}}}>
    <button className={"dd-nav-link "+(open||path===url?"active":"")} aria-expanded={open} onClick={()=>setOpen(!open)}>
      <Orbit aria-hidden/>{labels[0]}<ChevronDown aria-hidden className={styles.small}/>
    </button>
    {open&&<div className={styles.panel}>
      <div>{worlds.map(([id,Icon],i)=><Link key={id} href={url+"#"+id} onClick={select}><Icon aria-hidden/>{labels[i+1]}</Link>)}</div>
      <Link href={url+"#dune"} className={styles.desert} onClick={select}><small>{labels[4]}</small><strong>Dune</strong></Link>
    </div>}
  </div>
}
export default function Header({ suggestedLocale = null }: { suggestedLocale?: "en" | "de" | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [suggestionDismissed, setSuggestionDismissed] = useState(false);
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const m = messages[locale];
  const close=()=>setMenuOpen(false);
  const links = <>
    {sections.map(([section,Icon])=>{
      const url=localizedPath(locale,section);
      const active=pathname===url || (section!=="home"&&pathname.startsWith(url+"/"));
      return <span key={section} className={styles.group}>
        <Link href={url} onClick={close} className={"dd-nav-link "+(active?"active":"")}><Icon aria-hidden/>{m[section]}</Link>
        {section==="games"&&<Worlds path={pathname} close={close}/>}
      </span>
    })}
    <a className={"dd-nav-link "+styles.ever} href="https://everpath.zindangunlukleri.com/" target="_blank" rel="noopener noreferrer" onClick={close}><Compass aria-hidden/>Everpath<ArrowUpRight aria-hidden className={styles.small}/></a>
  </>;
  const languages = <nav aria-label={m.language} className="dd-lang">{locales.map(l=><a key={l} href={switchLocale(pathname,l)} hrefLang={l} lang={l} aria-current={l===locale?"true":undefined} onClick={event=>{rememberLanguageChoice(l);setSuggestionDismissed(true);setMenuOpen(false);if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();window.location.assign(switchLocaleLocation(pathname,l,window.location.search,window.location.hash));}}} className={l===locale?"active":""}>{l.toUpperCase()}</a>)}</nav>;
  return <header className={"dd-header sticky top-0 z-50 "+styles.header}><div className="dd-header-inner">
    <Link href={localizedPath(locale)} className="dd-brand"><BrandMark className="dd-brand-icon"/><span><span lang="en">Dungeon<span className="dd-brand-accent">Diaries</span></span><small>{locale==="tr"?"OYUN GÜNLÜĞÜ":locale==="de"?"SPIELETAGEBUCH":"GAMING JOURNAL"}</small></span></Link>
    <nav className="dd-liquid-nav hidden xl:flex items-center gap-4 text-sm font-medium">{links}</nav>
    <div className="hidden xl:block">{languages}</div>
    <button onClick={()=>setMenuOpen(v=>!v)} aria-label={m.menu} aria-expanded={menuOpen} className="dd-liquid-menu xl:hidden">{menuOpen?<X/>:<Menu/>}</button>
  </div>{menuOpen&&<div className="dd-mobile-nav xl:hidden border-t px-4 py-4 flex flex-col gap-2">{links}{languages}</div>}
    {locale==="tr"&&suggestedLocale&&!suggestionDismissed&&<LanguageSuggestion locale={suggestedLocale} pathname={pathname} onChoose={()=>{rememberLanguageChoice(suggestedLocale);setSuggestionDismissed(true)}} onDismiss={()=>{dismissLanguageSuggestion();setSuggestionDismissed(true)}}/>}
  </header>;
}
