import type Lenis from "lenis";

/** Shared handle to the Lenis instance so any component can drive smooth scrolling. */
export const lenisRef: { current: Lenis | null } = { current: null };

export function scrollToId(id: string) {
  const target = id.startsWith("#") ? id : `#${id}`;
  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;
  if (lenisRef.current) {
    lenisRef.current.scrollTo(el, { offset: -10, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 2 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export function lockScroll(locked: boolean) {
  if (lenisRef.current) {
    if (locked) lenisRef.current.stop();
    else lenisRef.current.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
