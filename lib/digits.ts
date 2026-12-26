import type { Locale } from "@/content/types";

export function toLocaleDigits(value: number | string, locale: Locale): string {
  const text = String(value);
  return locale === "fa" ? text.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : text;
}
