"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "./ui";

/**
 * Opening titles. Counts toward 100 while data loads, then the two
 * letterbox halves split apart to reveal the first scene.
 */
export function Preloader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const [value, setValue] = useState(0);
  const readyRef = useRef(ready);
  readyRef.current = ready;

  useEffect(() => {
    let raf = 0;
    let doneAt = 0;
    const start = performance.now();
    const DURATION = 2.1;
    const tick = (now: number) => {
      // Time-based (not frame-based) so slow devices finish on the same beat.
      const t = Math.min(1, (now - start) / 1000 / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.min(readyRef.current ? 100 : 92, Math.round(eased * 100));
      setValue(current);
      if (current >= 100) {
        if (!doneAt) doneAt = now;
        if (now - doneAt > 280) {
          onDone();
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const panel = "absolute left-0 right-0 h-1/2 bg-ink-900";

  return (
    <motion.div className="fixed inset-0 z-[90]" exit={{ opacity: 1 }} transition={{ duration: 1.3 }}>
      <motion.div className={`${panel} top-0 border-b border-gold/10`} exit={{ y: "-100%" }} transition={{ duration: 1.2, ease: EASE }} />
      <motion.div className={`${panel} bottom-0 border-t border-gold/10`} exit={{ y: "100%" }} transition={{ duration: 1.2, ease: EASE }} />

      <motion.div
        className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10"
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="flex items-center justify-between">
          <span className="slate">Portfolio &mdash; Vol. II</span>
          <span className="slate hidden sm:inline">Reel 01 / Take {String(new Date().getFullYear()).slice(2)}</span>
        </div>

        <div className="flex flex-col items-center gap-4">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="slate text-gold"
          >
            Now loading the reel
          </motion.span>
          <span className="font-display text-[clamp(5rem,18vw,13rem)] leading-none tabular-nums text-ivory">
            {String(value).padStart(3, "0")}
          </span>
        </div>

        <div className="space-y-3">
          <div className="relative h-px w-full bg-ivory/10">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-ember"
              style={{ width: `${value}%` }}
            />
          </div>
          <div className="flex justify-between">
            <span className="slate">Directed &amp; developed</span>
            <span className="slate">{value}%</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
