"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe replacement for framer-motion's useReducedMotion.
 * Framer reads the OS setting during the first client render, which differs
 * from the server render (it can't know) and causes a hydration mismatch.
 * This always returns false on the first render, then the real value.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}
