"use client";

import type { Locale } from "@/content/types";
import { cookiePath, localePath } from "@/lib/paths";

interface Props {
  target: Locale;
  label: string;
  ariaLabel: string;
  className?: string;
}

export function LanguageSwitch({ target, label, ariaLabel, className }: Props) {
  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    document.cookie = `NEXT_LOCALE=${target}; path=${cookiePath()}; max-age=31536000; samesite=lax`;
    const section = document.documentElement.dataset.section;
    if (section && section !== "hero") {
      event.currentTarget.href = `${localePath(target)}#${section}`;
    }
  }

  return (
    <a
      href={localePath(target)}
      hrefLang={target}
      className={`lang-switch ${className ?? ""}`}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span lang={target}>{label}</span>
    </a>
  );
}
