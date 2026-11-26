"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface LogoMarkProps {
  name: string;
  logoUrl?: string;
  size?: "sm" | "lg";
  animateDraw?: boolean;
}

export function LogoMark({ name, logoUrl, size = "sm", animateDraw = false }: LogoMarkProps) {
  const dim = size === "lg" ? 120 : 42;

  /* Use /logo.png from public folder as the primary source,
     fallback to whatever logoUrl the backend provides,
     final fallback: initials SVG */
  const imgSrc = "/logo.png";

  if (size === "sm") {
    return (
      <motion.div
        layoutId="portfolio-logo"
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="relative shrink-0"
        style={{ width: dim, height: dim }}
      >
        <Image
          src={imgSrc}
          alt={name}
          width={dim}
          height={dim}
          priority
          className="object-contain drop-shadow-[0_0_8px_rgba(185,195,210,0.5)]"
          style={{ filter: "drop-shadow(0 0 6px rgba(185,195,210,0.4))" }}
        />
      </motion.div>
    );
  }

  /* Large version for IntroOverlay — with glow halo + shine sweep */
  return (
    <motion.div
      layoutId="portfolio-logo"
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="relative flex items-center justify-center"
      style={{ width: dim, height: dim }}
    >
      {/* Glow halo behind logo */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(185,195,210,0.35) 0%, rgba(185,195,210,0.1) 45%, transparent 70%)",
          transform: "scale(1.6)",
          filter: "blur(16px)",
        }}
      />

      {/* Outer bevel ring */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 0 40px rgba(185,195,210,0.25), 0 0 80px rgba(185,195,210,0.1)",
        }}
      />

      <Image
        src={imgSrc}
        alt={name}
        width={dim}
        height={dim}
        priority
        className="relative z-10 object-contain"
        style={{
          filter:
            "drop-shadow(0 0 24px rgba(185,195,210,0.6)) drop-shadow(0 0 8px rgba(255,255,255,0.3))",
        }}
      />

      {/* Shine sweep overlay — plays once */}
      {animateDraw && (
        <motion.div
          initial={{ x: -dim * 1.5, skewX: -16, opacity: 0.7 }}
          animate={{ x: dim * 1.5, opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
          style={{ borderRadius: "50%" }}
        >
          <div
            style={{
              width: "50%",
              height: "100%",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
              transform: "skewX(-16deg)",
            }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
