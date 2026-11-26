"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  Layers,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import type { Experience, Profile, Project, Skill } from "@/types/portfolio";

const LightRays = dynamic(() => import("./LightRays"), { ssr: false });

interface HeroSectionProps {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  ready: boolean;
}

interface HeroSlide {
  id: string;
  badge: string;
  code: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  accentHex: string;
  glowRgba: string;
  imageUrl?: string;
  isProfile?: boolean;
  techStack?: string[];
}

const SLIDE_THEMES = [
  { accentHex: "#0284c7", glowRgba: "rgba(14, 165, 233, 0.30)" }, // Sapphire Blue
  { accentHex: "#d97706", glowRgba: "rgba(217, 119, 6, 0.28)" },  // Warm Copper Amber
  { accentHex: "#0d9488", glowRgba: "rgba(20, 184, 166, 0.25)" }, // Deep Teal
];

export function HeroSection({
  profile,
  projects,
  skills,
  experience,
  ready,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const slides: HeroSlide[] = useMemo(() => {
    const base: HeroSlide[] = [
      {
        id: "profile",
        badge: "PORTFOLIO // 01",
        code: profile.role || "CREATIVE DEVELOPER",
        title: profile.name,
        subtitle:
          profile.tagline ||
          "Crafting high-precision digital products with clean architecture and fluid motion.",
        ctaLabel: "Explore Work",
        ctaHref: "#projects",
        accentHex: SLIDE_THEMES[0].accentHex,
        glowRgba: SLIDE_THEMES[0].glowRgba,
        imageUrl: profile.avatar_url || undefined,
        isProfile: true,
      },
    ];

    const featured = projects.filter((p) => p.featured).slice(0, 2);
    const extraProjects =
      featured.length > 0 ? featured : projects.slice(0, 2);

    extraProjects.forEach((proj, idx) => {
      const theme = SLIDE_THEMES[(idx + 1) % SLIDE_THEMES.length];
      base.push({
        id: `proj-${proj.id}`,
        badge: `FEATURED // 0${idx + 2}`,
        code: proj.tech_stack.slice(0, 3).join(" • ") || "FEATURED PROJECT",
        title: proj.title,
        subtitle: proj.description,
        ctaLabel: "View Project",
        ctaHref: `/projects/${proj.id}`,
        accentHex: theme.accentHex,
        glowRgba: theme.glowRgba,
        imageUrl: proj.image_url,
        techStack: proj.tech_stack,
      });
    });

    return base;
  }, [profile, projects]);

  const current = slides[activeIndex % slides.length] || slides[0];

  useEffect(() => {
    setFlipped(false);
  }, [activeIndex]);

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * -14;
      setMouseTilt({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const initials =
    (profile.name || "PF")
      .replace(/[^a-zA-Z\s]/g, "")
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "PF";

  const latestExp = experience[0];

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-8 pb-10 px-6 overflow-hidden"
    >
      {/* Dynamic Atmospheric Radial Glow (morphs color per slide, no bg image) */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 58% 52% at 54% 44%, ${current.glowRgba} 0%, rgba(6, 8, 12, 0.35) 55%, #06080c 100%)`,
        }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Subtle WebGL LightRays matched to slide accent */}
      {!prefersReduced && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
          <LightRays
            raysOrigin="top-center"
            raysColor={current.accentHex}
            raysSpeed={0.5}
            lightSpread={0.45}
            rayLength={2.4}
            rayDensity={1.1}
            raySharpness={0.28}
            glow={0.45}
            haze={0.28}
            atmosphere={0.75}
            intensity={0.55}
            pulsating={false}
            followMouse={true}
            mouseInfluence={0.07}
            cursorShadow={true}
            clickPulse={true}
            opacity={0.4}
            intro={true}
            saturation={0.6}
            style={{}}
          />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between gap-8">
        {/* Top Micro-Status Row */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <span className="chrono-badge">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: current.accentHex,
                boxShadow: `0 0 8px ${current.accentHex}`,
              }}
            />
            {current.badge}
          </span>

          <span
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: current.accentHex }}
          >
            Available for Hire
          </span>
        </motion.div>

        {/* ── Main 3-Column Luxury Stage ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-4">
          {/* Left: Typography + CTA */}
          <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: 18, filter: "blur(8px)" }
                }
                animate={
                  ready
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : {}
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -14, filter: "blur(8px)" }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <p className="chrono-label">{current.code}</p>

                <h1
                  className="font-extrabold tracking-tight uppercase leading-[1.02] text-white"
                  style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.85rem)" }}
                >
                  {current.title}
                </h1>

                <p className="text-sm leading-relaxed text-slate-400 max-w-md line-clamp-3">
                  {current.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={current.ctaHref}
                    className="chrono-btn-primary"
                    style={{
                      backgroundColor: current.accentHex,
                      boxShadow: `0 8px 28px -6px ${current.glowRgba}`,
                    }}
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  {profile.resume_url && (
                    <a
                      href={profile.resume_url}
                      target="_blank"
                      rel="noreferrer"
                      className="chrono-btn-ghost"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Resume</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center: Blur-to-Sharp Floating Showcase Centerpiece */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.88,
                        rotateY: -16,
                        filter: "blur(18px)",
                      }
                }
                animate={
                  ready
                    ? {
                        opacity: 1,
                        scale: 1,
                        rotateY: 0,
                        filter: "blur(0px)",
                      }
                    : {}
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 1.06,
                        rotateY: 16,
                        filter: "blur(18px)",
                      }
                }
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ perspective: 1200 }}
                className="relative"
              >
                {/* Radial halo behind centerpiece */}
                <div
                  className="absolute -inset-8 rounded-full pointer-events-none transition-colors duration-700"
                  style={{
                    background: `radial-gradient(circle, ${current.glowRgba} 0%, transparent 68%)`,
                    filter: "blur(28px)",
                  }}
                />

                {/* Interactive Tilt + Flip Container */}
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          rotateX: mouseTilt.y * 0.45,
                          rotateY: mouseTilt.x * 0.45 + (flipped ? 180 : 0),
                          y: [0, -8, 0],
                        }
                  }
                  transition={{
                    rotateX: { type: "spring", stiffness: 120, damping: 18 },
                    rotateY: { type: "spring", stiffness: 90, damping: 16 },
                    y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
                  }}
                  onClick={() => setFlipped((f) => !f)}
                  className="relative cursor-pointer select-none"
                  style={{
                    width: "clamp(240px, 28vw, 340px)",
                    height: "clamp(240px, 28vw, 340px)",
                    transformStyle: "preserve-3d",
                  }}
                  title="Click to flip showcase"
                >
                  {/* Precision outer bezel ring */}
                  <div
                    className="absolute inset-0 rounded-full p-[1.5px]"
                    style={{
                      background: `conic-gradient(from 0deg, ${current.accentHex}88, rgba(255,255,255,0.12) 35%, rgba(255,255,255,0.4) 65%, rgba(255,255,255,0.08) 85%, ${current.accentHex}88)`,
                      boxShadow: `0 25px 60px -15px rgba(0,0,0,0.85), 0 0 40px -10px ${current.glowRgba}`,
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-[#090c12] p-3 flex items-center justify-center overflow-hidden relative">
                      {!flipped ? (
                        current.imageUrl ? (
                          <img
                            src={current.imageUrl}
                            alt={current.title}
                            className={`w-full h-full rounded-full ${
                              current.isProfile ? "object-cover" : "object-contain p-4"
                            }`}
                            style={current.isProfile ? { objectPosition: "50% 22%" } : undefined}
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800/80 to-[#06080c] flex flex-col items-center justify-center gap-2">
                            <span className="text-5xl font-extrabold tracking-wider text-white">
                              {initials}
                            </span>
                            <span className="chrono-label">{current.badge}</span>
                          </div>
                        )
                      ) : (
                        <div
                          className="w-full h-full rounded-full bg-[#0b1018] flex flex-col items-center justify-center p-6 text-center gap-3"
                          style={{ transform: "rotateY(180deg)" }}
                        >
                          <Sparkles
                            className="w-6 h-6"
                            style={{ color: current.accentHex }}
                          />
                          <p className="chrono-label">SPECIFICATIONS</p>
                          <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                            {current.isProfile
                              ? profile.about || profile.tagline
                              : current.subtitle}
                          </p>
                          <span className="text-[10px] tracking-[0.2em] uppercase text-slate-500">
                            Click to return
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Mini Atelier / Quick Info Card (inspired by video's right preview card) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.55 }}
            className="lg:col-span-3 flex flex-col gap-4 order-3"
          >
            <a
              href="#about"
              className="chrono-card p-4 group block relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="chrono-label">ATELIER // INFO</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div className="space-y-2">
                {profile.location && (
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <MapPin
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: current.accentHex }}
                    />
                    <span>{profile.location}</span>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/[0.06]">
                  <div>
                    <p className="text-lg font-bold text-white leading-none">
                      {projects.length || "0"}
                    </p>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-slate-500 mt-1">
                      Projects
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white leading-none">
                      {skills.length || "0"}
                    </p>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-slate-500 mt-1">
                      Skills
                    </p>
                  </div>
                </div>
              </div>
            </a>
          </motion.div>
        </div>

        {/* ── Carousel Control Bar (Prev — Dots — Next) ── */}
        {slides.length > 1 && (
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-slate-400 hover:text-white transition-colors"
            >
              <span className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 transition-colors">
                <ArrowLeft className="w-3 h-3" />
              </span>
              <span className="hidden sm:inline">Prev</span>
            </button>

            <div className="flex items-center gap-2">
              {slides.map((s, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 26 : 8,
                      backgroundColor: isActive
                        ? current.accentHex
                        : "rgba(255,255,255,0.2)",
                    }}
                  />
                );
              })}
            </div>

            <button
              onClick={handleNext}
              className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-slate-400 hover:text-white transition-colors"
            >
              <span className="hidden sm:inline">Next</span>
              <span className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 transition-colors">
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        )}

        {/* ── Bottom 3-Card Bento Strip (like video 00:01) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <a
            href="#about"
            className="chrono-card p-5 group flex items-center justify-between gap-4 hover:-translate-y-1"
          >
            <div className="space-y-1 min-w-0">
              <span className="chrono-label">01 // BIOGRAPHY</span>
              <p className="text-sm font-bold text-white truncate">
                About {profile.name}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {profile.about || "Background & engineering philosophy"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-sky-400/40 transition-colors">
              <User className="w-4 h-4 text-slate-300" />
            </div>
          </a>

          <a
            href="#skills"
            className="chrono-card p-5 group flex items-center justify-between gap-4 hover:-translate-y-1"
          >
            <div className="space-y-1 min-w-0">
              <span className="chrono-label">02 // CAPABILITIES</span>
              <p className="text-sm font-bold text-white truncate">
                Technical Arsenal
              </p>
              <p className="text-xs text-slate-400 truncate">
                {skills
                  .slice(0, 3)
                  .map((s) => s.name)
                  .join(" • ") || "Core frameworks & tools"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-amber-400/40 transition-colors">
              <Code2 className="w-4 h-4 text-slate-300" />
            </div>
          </a>

          <a
            href="#experience"
            className="chrono-card p-5 group flex items-center justify-between gap-4 hover:-translate-y-1"
          >
            <div className="space-y-1 min-w-0">
              <span className="chrono-label">03 // TIMELINE</span>
              <p className="text-sm font-bold text-white truncate">
                {latestExp ? latestExp.company : "Experience"}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {latestExp
                  ? `${latestExp.role} (${latestExp.start_date} – ${latestExp.end_date || "Present"})`
                  : "Career milestones & roles"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-teal-400/40 transition-colors">
              <Layers className="w-4 h-4 text-slate-300" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
