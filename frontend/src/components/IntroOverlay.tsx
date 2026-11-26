"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";

interface IntroOverlayProps {
  onComplete: () => void;
}

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
      style={{ background: "#0a0a0b" }}
    >
      {/* Animated radial spotlight */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.65, 0.45], scale: [0.5, 1.4, 1.2] }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(140,160,185,0.22) 0%, rgba(80,100,120,0.1) 40%, transparent 70%)",
        }}
      />

      {/* Concentric ring 1 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: [0, 0.18, 0], scale: [0.3, 1.8, 2.5] }}
        transition={{ delay: 0.25, duration: 1.8, ease: "easeOut" }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 300,
          height: 300,
          border: "1px solid rgba(185,195,210,0.4)",
        }}
      />

      {/* Concentric ring 2 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: [0, 0.12, 0], scale: [0.3, 2.2, 3.0] }}
        transition={{ delay: 0.45, duration: 2.0, ease: "easeOut" }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 300,
          height: 300,
          border: "1px solid rgba(185,195,210,0.25)",
        }}
      />
    </motion.div>
  );
}
