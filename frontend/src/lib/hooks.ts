"use client";

import { useEffect, useState } from "react";

export function useMediaQuery(query: string, initial = false) {
  const [matches, setMatches] = useState(initial);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** "BeautySync - AI Salon Billing" → { main: "BeautySync", sub: "AI Salon Billing" } */
export function splitTitle(title: string) {
  const idx = title.search(/\s[-–—]\s/);
  if (idx === -1) return { main: title, sub: "" };
  return { main: title.slice(0, idx).trim(), sub: title.slice(idx + 3).trim() };
}

export function firstSentence(text: string, max = 180) {
  const flat = text.replace(/\s+/g, " ").trim();
  const m = flat.match(/^(.+?[.!?])(\s|$)/);
  const s = m ? m[1] : flat;
  return s.length > max ? `${s.slice(0, max).trimEnd()}…` : s;
}
