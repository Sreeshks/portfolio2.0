"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ───────────── 3D tilt card with specular glare ───────────── */

interface TiltCardProps {
  className?: string;
  max?: number;
  glare?: boolean;
  children: React.ReactNode;
}

export function TiltCard({ max = 9, glare = true, className = "", children }: TiltCardProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const sx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sy = useSpring(ry, { stiffness: 160, damping: 18 });
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,236,210,0.18), transparent 55%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative ${className}`}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 1100, transformStyle: "preserve-3d" }}
    >
      {children}
      {glare && !reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glareBg }}
        />
      )}
    </motion.div>
  );
}

/* ───────────── Masked line reveal (titles rise out of a slit) ───────────── */

export function MaskLine({
  children,
  delay = 0,
  className = "",
  animateNow,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** When provided, animates on this flag instead of when scrolled into view. */
  animateNow?: boolean;
}) {
  const reduced = useReducedMotion();
  const hidden = reduced ? { opacity: 0 } : { y: "110%", rotate: 3 };
  const shown = reduced ? { opacity: 1 } : { y: "0%", rotate: 0 };
  const trigger =
    animateNow === undefined
      ? { whileInView: shown, viewport: { once: true, margin: "-12% 0px" } }
      : { animate: animateNow ? shown : hidden };

  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className={`block origin-bottom-left ${className}`}
        initial={hidden}
        transition={{ duration: 1.15, delay, ease: EASE }}
        {...trigger}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ───────────── Chapter heading ───────────── */

export function Chapter({
  index,
  kicker,
  title,
  italic,
  aside,
}: {
  index: string;
  kicker: string;
  title: string;
  italic?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="slate text-gold">Chapter {index}</span>
          <span className="h-px w-12 bg-gold/40" />
          <span className="slate">{kicker}</span>
        </motion.div>
        <h2 className="font-display text-[clamp(2.9rem,8vw,7.25rem)] leading-[0.92] tracking-[-0.015em]">
          <MaskLine>{title}</MaskLine>
          {italic && (
            <MaskLine delay={0.08} className="italic text-ember-grad pr-2">
              {italic}
            </MaskLine>
          )}
        </h2>
      </div>
      {aside && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="max-w-sm md:pb-3"
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
}

/* ───────────── Magnetic wrapper for CTAs ───────────── */

export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });

  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Image that always shows in full ─────────────
   Tall phone screenshots and wide banners both fit inside any frame:
   the full image is contained, and a blurred copy of itself fills the
   letterbox space behind it. */

export function FramedImage({
  src,
  alt,
  className = "",
  lazy = true,
}: {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <div className={`absolute inset-0 overflow-hidden bg-ink-800 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={lazy ? "lazy" : undefined}
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-45 blur-2xl"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={lazy ? "lazy" : undefined}
        className="relative h-full w-full object-contain transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
      />
    </div>
  );
}

/* ───────────── Corner crop marks (film frame) ───────────── */

export function CropMarks({ className = "" }: { className?: string }) {
  const base = "absolute h-4 w-4 border-gold/70";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-3 z-10 ${className}`}>
      <span className={`${base} left-0 top-0 border-l border-t`} />
      <span className={`${base} right-0 top-0 border-r border-t`} />
      <span className={`${base} bottom-0 left-0 border-b border-l`} />
      <span className={`${base} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}
