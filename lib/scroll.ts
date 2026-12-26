export const SELECT_SERVICE_EVENT = "novix:select-service";

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "hero" ? window.location.pathname : `#${id}`);
  target.focus({ preventScroll: true });
}
