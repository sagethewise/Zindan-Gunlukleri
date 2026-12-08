"use client";
import { useState } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { localeFromPath, localizedPath, switchLocale, switchLocaleLocation, messages, locales, type Section } from "@/lib/i18n";
import LanguageSuggestion from "./LanguageSuggestion";
import { dismissLanguageSuggestion, rememberLanguageChoice } from "@/lib/language-preference";
const sections: Section[] = ["home","games","videos","about","contact"];
export default function Header({ suggestedLocale = null }: { suggestedLocale?: "en" | "de" | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [suggestionDismissed, setSuggestionDismissed] = useState(false);
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const m = messages[locale];
  const links = sections.map(section => <Link key={section} href={localizedPath(locale,section)} onClick={()=>setMenuOpen(false)} className={`dd-nav-link ${pathname===localizedPath(locale,section)||section!=="home"&&pathname.startsWith(localizedPath(locale,section)+"/")?"active":""}`}>{m[section]}</Link>);
  const languages = <nav aria-label={m.language} className="dd-lang">{locales.map(l=><a key={l} href={switchLocale(pathname,l)} hrefLang={l} lang={l} aria-current={l===locale?"true":undefined} onClick={event=>{rememberLanguageChoice(l);setSuggestionDismissed(true);setMenuOpen(false);if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();window.location.assign(switchLocaleLocation(pathname,l,window.location.search,window.location.hash));}}} className={l===locale?"active":""}>{l.toUpperCase()}</a>)}</nav>;
  return <header className="dd-header sticky top-0 z-50"><div className="dd-header-inner">
    <Link href={localizedPath(locale)} className="dd-brand"><BrandMark className="dd-brand-icon"/><span><span lang="en">Dungeon<span className="dd-brand-accent">Diaries</span></span><small>{locale==="tr"?"OYUN GÜNLÜĞÜ":locale==="de"?"SPIELETAGEBUCH":"GAMING JOURNAL"}</small></span></Link>
    <nav className="dd-liquid-nav hidden lg:flex items-center gap-4 text-sm font-medium">{links}</nav>
    <div className="hidden lg:block">{languages}</div>
    <button onClick={()=>setMenuOpen(v=>!v)} aria-label={m.menu} aria-expanded={menuOpen} className="dd-liquid-menu lg:hidden">{menuOpen?<X/>:<Menu/>}</button>
  </div>{menuOpen&&<div className="dd-mobile-nav lg:hidden border-t px-4 py-4 flex flex-col gap-2">{links}{languages}</div>}
    {locale==="tr"&&suggestedLocale&&!suggestionDismissed&&<LanguageSuggestion locale={suggestedLocale} pathname={pathname} onChoose={()=>{rememberLanguageChoice(suggestedLocale);setSuggestionDismissed(true)}} onDismiss={()=>{dismissLanguageSuggestion();setSuggestionDismissed(true)}}/>}
  </header>;
}
