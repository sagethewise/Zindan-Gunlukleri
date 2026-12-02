import { isLocale, type Locale } from "./i18n";

export const LANGUAGE_CHOICE_COOKIE = "dd-language-choice";
export const LANGUAGE_DISMISSED_COOKIE = "dd-language-suggestion-dismissed";

export function suggestedLanguage(acceptLanguage: string | null, choice?: string, dismissed?: string): "en" | "de" | null {
  if (choice && isLocale(choice) || dismissed === "1") return null;
  const preferred = (acceptLanguage ?? "").split(",").map((entry, order) => {
    const [tag, ...parameters] = entry.trim().toLowerCase().split(";");
    const quality = parameters.find(value => value.trim().startsWith("q="));
    return { language: tag.split("-")[0], quality: quality ? Number(quality.trim().slice(2)) : 1, order };
  }).filter(entry => isLocale(entry.language) && entry.quality > 0 && entry.quality <= 1)
    .sort((a, b) => b.quality - a.quality || a.order - b.order)[0]?.language;
  return preferred === "en" || preferred === "de" ? preferred : null;
}

function rememberCookie(name: string, value: string, days: number) {
  try {
    document.cookie = `${name}=${value}; Max-Age=${days * 86400}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  } catch { /* Language links still work when preference storage is unavailable. */ }
}

export function rememberLanguageChoice(locale: Locale) {
  rememberCookie(LANGUAGE_CHOICE_COOKIE, locale, 365);
}

export function dismissLanguageSuggestion() {
  rememberCookie(LANGUAGE_DISMISSED_COOKIE, "1", 90);
}
