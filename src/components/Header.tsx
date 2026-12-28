"use client";
import {trackEditorial} from "@/lib/editorial-analytics";
import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { usePathname } from "next/navigation";
import { Menu, X, Compass, ArrowUpRight } from "lucide-react";
import { localeFromPath, localizedPath, switchLocale, switchLocaleLocation, messages, locales } from "@/lib/i18n";
import { DesktopMenus, MobileMenus } from "./SiteMenu";
import LanguageSuggestion from "./LanguageSuggestion";
import { browserSuggestedLanguage, dismissLanguageSuggestion, rememberLanguageChoice } from "@/lib/language-preference";
import styles from "./Universe.module.css";
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [suggestionDismissed, setSuggestionDismissed] = useState(false);
  // Read in the browser: a server read would make every page uncacheable.
  const [suggestedLocale, setSuggestedLocale] = useState<"en" | "de" | null>(null);
  useEffect(() => setSuggestedLocale(browserSuggestedLanguage()), []);
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const m = messages[locale];
  const close=()=>setMenuOpen(false);
  const home=localizedPath(locale);
  const homeLink=<Link href={home} onClick={close} className={"dd-nav-link "+(pathname===home?"active":"")}>{m.home}</Link>;
  const everpath=<a className={"dd-nav-link "+styles.ever} href="https://everpath.zindangunlukleri.com/" target="_blank" rel="noopener noreferrer" onClick={close}><Compass aria-hidden/>Everpath<ArrowUpRight aria-hidden className={styles.small}/></a>;
  const languages = <nav aria-label={m.language} className="dd-lang">{locales.map(l=><a key={l} href={switchLocale(pathname,l)} hrefLang={l} lang={l} aria-current={l===locale?"true":undefined} onClick={event=>{if(l!==locale)trackEditorial("language_switch",{from_language:locale,to_language:l},750);rememberLanguageChoice(l);setSuggestionDismissed(true);setMenuOpen(false);if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();window.location.assign(switchLocaleLocation(pathname,l,window.location.search,window.location.hash));}}} className={l===locale?"active":""}>{l.toUpperCase()}</a>)}</nav>;
  return <header className={"dd-header sticky top-0 z-50 "+styles.header}><div className="dd-header-inner">
    <Link href={localizedPath(locale)} className="dd-brand"><BrandMark className="dd-brand-icon"/><span><span lang="en">Dungeon<span className="dd-brand-accent">Diaries</span></span><small>{locale==="tr"?"OYUN GÜNLÜĞÜ":locale==="de"?"SPIELETAGEBUCH":"GAMING JOURNAL"}</small></span></Link>
    <nav className="dd-liquid-nav hidden xl:flex items-center gap-6 text-sm font-medium">{homeLink}<DesktopMenus locale={locale} pathname={pathname}/>{everpath}</nav>
    <div className="hidden xl:block">{languages}</div>
    <button onClick={()=>setMenuOpen(v=>!v)} aria-label={m.menu} aria-expanded={menuOpen} className="dd-liquid-menu xl:hidden">{menuOpen?<X/>:<Menu/>}</button>
  </div>{menuOpen&&<div className="dd-mobile-nav xl:hidden border-t px-4 py-4 flex flex-col gap-2">{homeLink}<MobileMenus locale={locale} pathname={pathname} onNavigate={close}/>{everpath}{languages}</div>}
    {locale==="tr"&&suggestedLocale&&!suggestionDismissed&&<LanguageSuggestion locale={suggestedLocale} pathname={pathname} onChoose={()=>{trackEditorial("language_switch",{from_language:locale,to_language:suggestedLocale},750);rememberLanguageChoice(suggestedLocale);setSuggestionDismissed(true)}} onDismiss={()=>{dismissLanguageSuggestion();setSuggestionDismissed(true)}}/>}
  </header>;
}
