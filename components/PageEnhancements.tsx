"use client";

import { useEffect } from "react";
import { SELECT_SERVICE_EVENT, prefersReducedMotion, scrollToSection } from "@/lib/scroll";

export const SECTION_CHANGE_EVENT = "novix:section";
export const CLOSE_DIALOG_EVENT = "novix:close-dialog";

export function PageEnhancements() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const element = event.target as Element | null;

      const opener = element?.closest<HTMLElement>("[data-open-dialog]");
      if (opener) {
        const dialog = document.getElementById(opener.dataset.openDialog ?? "");
        if (dialog instanceof HTMLDialogElement) {
          event.preventDefault();
          dialog.showModal();
        }
        return;
      }

      const anchor = element?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;

      event.preventDefault();
      const navigate = () => {
        if (anchor.dataset.service) {
          window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: anchor.dataset.service }));
        }
        scrollToSection(id);
      };
      const dialog = anchor.closest("dialog");
      if (dialog?.open) {
        dialog.addEventListener("close", navigate, { once: true });
        if (!dialog.dispatchEvent(new Event(CLOSE_DIALOG_EVENT, { cancelable: true }))) return;
        dialog.removeEventListener("close", navigate);
        dialog.close();
      }
      navigate();
    }

    document.addEventListener("click", onClick);

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).id;
          document.documentElement.dataset.section = id;
          window.dispatchEvent(new CustomEvent(SECTION_CHANGE_EVENT, { detail: id }));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((section) => spy.observe(section));

    const showNow = (el: Element) => {
      el.classList.add("is-visible", "is-instant");
      reveal.unobserve(el);
    };
    const reveal = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => {
            const dy = a.boundingClientRect.top - b.boundingClientRect.top;
            if (Math.abs(dy) > 24) return dy;
            return a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
          });
        let order = 0;
        for (const { target } of entering) {
          const el = target as HTMLElement;
          reveal.unobserve(el);
          if (!el.classList.contains("reveal-media") && !el.classList.contains("reveal-shell")) {
            el.style.setProperty("--delay", `${Math.min(order, 5) * 80}ms`);
            order++;
          }
          el.classList.add("is-visible");
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );
    const reduceMotion = prefersReducedMotion();
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
      if (reduceMotion || el.getBoundingClientRect().bottom < 0) showNow(el);
      else reveal.observe(el);
    });

    function onFocusIn(event: FocusEvent) {
      let el = (event.target as Element | null)?.closest(".reveal");
      while (el) {
        if (!el.classList.contains("is-visible")) showNow(el);
        el = el.parentElement?.closest(".reveal");
      }
    }
    document.addEventListener("focusin", onFocusIn);

    function onPointerMove(event: PointerEvent) {
      const target = (event.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    const counter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          counter.unobserve(entry.target);
          if (!prefersReducedMotion()) countUp(entry.target as HTMLElement);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

    const timeline = document.querySelector<HTMLElement>("[data-timeline]");
    const steps = timeline ? Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-step]")) : [];
    let frame = 0;
    function updateTimeline() {
      frame = 0;
      if (!timeline) return;
      const rect = timeline.getBoundingClientRect();
      const reach = window.innerHeight * 0.62 - rect.top;
      timeline.style.setProperty("--progress", String(Math.min(1, Math.max(0, reach / rect.height))));
      for (const step of steps) step.classList.toggle("is-lit", step.offsetTop + 36 <= reach);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateTimeline);
    }
    if (timeline) {
      updateTimeline();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      spy.disconnect();
      reveal.disconnect();
      counter.disconnect();
    };
  }, []);

  return null;
}

const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

function countUp(element: HTMLElement) {
  const original = element.textContent ?? "";
  const usesPersian = /[۰-۹]/.test(original);
  const latin = original.replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)));
  const match = latin.match(/\d+/);
  if (!match) return;

  const target = Number(match[0]);
  const duration = 1800;
  const start = performance.now();
  const format = (n: number) => {
    const text = latin.replace(match[0], String(n));
    return usesPersian ? text.replace(/\d/g, (d) => persianDigits[Number(d)]) : text;
  };

  function tick(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    element.textContent = t === 1 ? original : format(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
