"use client";

import React from "react";

function Row({ items, reverse, outline }: { items: string[]; reverse?: boolean; outline?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex shrink-0 items-center gap-10 pr-10 ${reverse ? "animate-marquee-slow [animation-direction:reverse]" : "animate-marquee"}`}
      >
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span
              className={`font-display text-[clamp(2.4rem,6vw,5rem)] leading-none ${
                outline ? "text-outline italic" : i % 2 ? "italic text-gold" : "text-ivory"
              }`}
            >
              {t}
            </span>
            <span className="text-xl text-ember">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  const half = Math.ceil(items.length / 2);
  return (
    <div aria-hidden="true" className="relative select-none overflow-hidden py-16 [perspective:900px]">
      <div className="space-y-5 [transform:rotateX(18deg)_rotateZ(-2.5deg)]">
        <Row items={items.slice(0, half)} />
        <Row items={items.slice(half)} reverse outline />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent sm:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent sm:w-48" />
    </div>
  );
}
