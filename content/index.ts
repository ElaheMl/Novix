import en from "./en";
import fa from "./fa";
import { locales, type Dictionary, type Locale } from "./types";

const dictionaries: Record<Locale, Dictionary> = { fa, en };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fa" ? "en" : "fa";
}

export function copyrightYear(locale: Locale, date = new Date()): string {
  if (locale === "fa") {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(date);
  }
  return String(date.getFullYear());
}

export { toLocaleDigits } from "@/lib/digits";
export * from "./types";
