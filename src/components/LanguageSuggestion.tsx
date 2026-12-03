"use client";

import { X } from "lucide-react";
import { switchLocale, switchLocaleLocation } from "@/lib/i18n";

const copy = {
  en: { message: "Prefer English?", link: "Read in English", close: "Dismiss language suggestion", label: "Language suggestion" },
  de: { message: "Lieber auf Deutsch?", link: "Auf Deutsch lesen", close: "Sprachhinweis schließen", label: "Sprachhinweis" },
};

export default function LanguageSuggestion({ locale, pathname, onChoose, onDismiss }: {
  locale: "en" | "de";
  pathname: string;
  onChoose: () => void;
  onDismiss: () => void;
}) {
  const text = copy[locale];
  return <aside className="dd-language-suggestion" lang={locale} aria-label={text.label}>
    <div className="dd-language-suggestion-inner">
      <p>{text.message} <a href={switchLocale(pathname, locale)} hrefLang={locale} onClick={event=>{onChoose();if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();window.location.assign(switchLocaleLocation(pathname,locale,window.location.search,window.location.hash));}}}>{text.link}</a></p>
      <button type="button" onClick={onDismiss} aria-label={text.close}><X size={16} aria-hidden="true" /></button>
    </div>
  </aside>;
}
