"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Soft trailing ring + dot. Only on fine pointers; the native cursor stays visible. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);
    if (!mq.matches) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const t = e.target as HTMLElement | null;
      setHover(Boolean(t?.closest("a, button, [data-cursor='hover'], input, textarea")));
    };
    const leave = () => setHidden(true);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[80] pointer-events-none rounded-full"
        style={{
          x: rx,
          y: ry,
          translateX: "-50%",
          translateY: "-50%",
          border: "1px solid rgba(242,181,107,0.55)",
          mixBlendMode: "difference",
        }}
        animate={{
          width: hover ? 56 : 30,
          height: hover ? 56 : 30,
          opacity: hidden ? 0 : 1,
          backgroundColor: hover ? "rgba(242,181,107,0.12)" : "rgba(242,181,107,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[80] h-1.5 w-1.5 pointer-events-none rounded-full bg-gold"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden ? 0 : 1 }}
      />
    </>
  );
}
