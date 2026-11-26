"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced]);

  if (!mounted || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden md:block"
      style={{
        background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px,
          rgba(80,95,115,0.1) 0%,
          rgba(60,75,95,0.06) 40%,
          transparent 70%)`,
        transition: "background 0.08s ease",
      }}
    />
  );
}
