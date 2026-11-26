"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { lenisRef } from "@/lib/scroll";
import { Cursor } from "./Cursor";

const Scene = dynamic(() => import("./Scene").then((m) => m.Scene), {
  ssr: false,
  loading: () => null,
});

/** If WebGL is unavailable the site still works — the scene just disappears. */
class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function CinemaShell({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  return (
    <>
      {/* Deep backdrop: warm key light + teal counter light */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 78% 18%, rgba(255,122,61,0.10), transparent 60%), radial-gradient(ellipse 60% 50% at 8% 85%, rgba(79,209,197,0.06), transparent 60%), #0a0907",
        }}
      />

      {mounted && (
        <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
          <SceneBoundary>
            <Scene reduced={Boolean(reduced)} />
          </SceneBoundary>
        </div>
      )}

      <div aria-hidden="true" className="vignette" />
      <div aria-hidden="true" className="grain animate-grain" />

      {mounted && !reduced && <Cursor />}

      <div className="relative z-10">{children}</div>
    </>
  );
}
