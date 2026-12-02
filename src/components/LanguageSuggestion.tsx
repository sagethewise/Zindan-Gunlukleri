"use client";

import { X } from "lucide-react";
import { switchLocale } from "@/lib/i18n";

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
      <p>{text.message} <a href={switchLocale(pathname, locale)} hrefLang={locale} onClick={onChoose}>{text.link}</a></p>
      <button type="button" onClick={onDismiss} aria-label={text.close}><X size={16} aria-hidden="true" /></button>
    </div>
  </aside>;
}
