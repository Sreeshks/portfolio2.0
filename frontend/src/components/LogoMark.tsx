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

export function LogoMark({ name, size = "sm" }: LogoMarkProps) {
  const dim = size === "lg" ? 140 : 42;

  return (
    <motion.div
      layoutId="portfolio-logo"
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="relative shrink-0 flex items-center justify-center"
      style={{ width: dim, height: dim }}
    >
      <Image
        src="/logo.png"
        alt={name}
        width={dim}
        height={dim}
        priority
        className="object-contain"
      />
    </motion.div>
  );
}
