"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { sectionIds, type Dictionary, type Locale, type SectionId } from "@/content/types";
import { withBasePath } from "@/lib/paths";
import { prefersReducedMotion } from "@/lib/scroll";
import { ArrowIcon } from "./Icon";
import { LanguageSwitch } from "./LanguageSwitch";
import { CLOSE_DIALOG_EVENT, SECTION_CHANGE_EVENT } from "./PageEnhancements";

interface Props {
  locale: Locale;
  otherLocale: Locale;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
  availability: string;
}

function navTargetFor(section: SectionId, targets: Set<SectionId>): SectionId | null {
  if (section === "contact") return "contact";
  for (let i = sectionIds.indexOf(section); i >= 0; i--) {
    if (targets.has(sectionIds[i])) return sectionIds[i];
  }
  return null;
}

export function Header({ locale, otherLocale, nav, a11y, availability }: Props) {
  const numberFormat = new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 });
  const [active, setActive] = useState<SectionId | null>(null);
  const [solid, setSolid] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef(0);

  function openMenu() {
    const menu = menuRef.current;
    if (!menu || menu.open) return;
    menu.classList.remove("is-closing");
    menu.showModal();
  }

  function closeMenu() {
    const menu = menuRef.current;
    if (!menu?.open || menu.classList.contains("is-closing")) return;
    if (prefersReducedMotion()) {
      menu.close();
      return;
    }
    menu.classList.add("is-closing");
    closeTimer.current = window.setTimeout(() => {
      menu.close();
      menu.classList.remove("is-closing");
    }, 320);
  }

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    function onCloseRequest(event: Event) {
      event.preventDefault();
      closeMenu();
    }
    menu.addEventListener(CLOSE_DIALOG_EVENT, onCloseRequest);
    return () => {
      menu.removeEventListener(CLOSE_DIALOG_EVENT, onCloseRequest);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    const targets = new Set(nav.items.map((item) => item.target));
    function onSection(event: Event) {
      setActive(navTargetFor((event as CustomEvent<SectionId>).detail, targets));
    }
    window.addEventListener(SECTION_CHANGE_EVENT, onSection);
    return () => window.removeEventListener(SECTION_CHANGE_EVENT, onSection);
  }, [nav.items]);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const hero = document.getElementById("hero");
      const limit = hero ? hero.offsetHeight - 120 : 200;
      setSolid(window.scrollY > Math.max(limit, 40));
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const links = nav.items.map((item) => (
    <li key={item.target}>
      <a
        href={`#${item.target}`}
        className="nav-link"
        aria-current={active === item.target ? "location" : undefined}
      >
        {item.label}
      </a>
    </li>
  ));

  return (
    <>
      <header className={`site-header ${solid ? "is-solid" : ""}`}>
        <div className="container header-inner">
          <a href="#hero" className="header-logo" aria-label={a11y.logoHome}>
            <img src={withBasePath("/brand/novix-wordmark.png")} alt="" width={655} height={97} />
          </a>

          <nav className="header-nav" aria-label={a11y.mainNav}>
            <ul>{links}</ul>
          </nav>

          <div className="header-actions">
            <LanguageSwitch target={otherLocale} label={nav.otherLanguageLabel} ariaLabel={a11y.switchLanguage} />
            <a href="#contact" className={`btn btn-gold btn-sm header-cta ${active === "contact" ? "is-active" : ""}`}>
              {nav.cta}
            </a>
            <button
              type="button"
              className="menu-button"
              aria-label={a11y.openMenu}
              aria-haspopup="dialog"
              onClick={openMenu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menuRef}
        className="mobile-menu"
        aria-label={a11y.mainNav}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="mobile-menu-overlay" aria-hidden="true" onClick={closeMenu} />
        <div className="mobile-menu-panel">
          <span className="mobile-menu-glow" aria-hidden="true" />
          <div className="mobile-menu-top">
            <img src={withBasePath("/brand/novix-wordmark.png")} alt="" width={655} height={97} className="mobile-menu-logo" />
            <button type="button" className="mobile-menu-close" aria-label={a11y.closeMenu} onClick={closeMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M7 7l10 10M17 7L7 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="mobile-menu-status">
            <span className="availability-dot" aria-hidden="true" />
            {availability}
          </p>
          <nav aria-label={a11y.mainNav}>
            <ul className="mobile-menu-links">
              {nav.items.map((item, index) => (
                <li key={item.target} style={{ "--i": index } as CSSProperties}>
                  <a
                    href={`#${item.target}`}
                    className="mobile-link"
                    aria-current={active === item.target ? "location" : undefined}
                  >
                    <span className="mobile-link-index" aria-hidden="true">
                      {numberFormat.format(index + 1)}
                    </span>
                    <span className="mobile-link-label">{item.label}</span>
                    <ArrowIcon className="mobile-link-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu-bottom">
            <a href="#contact" className="btn btn-gold mobile-menu-cta">
              {nav.cta}
              <ArrowIcon />
            </a>
            <LanguageSwitch target={otherLocale} label={nav.otherLanguageLabel} ariaLabel={a11y.switchLanguage} />
          </div>
        </div>
      </dialog>
    </>
  );
}
