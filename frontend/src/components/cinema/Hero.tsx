"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/motion";
import { ArrowDownRight, Award, FileText, Github, Layers, Linkedin, MapPin, Sparkles } from "lucide-react";
import type { Profile, Project } from "@/types/portfolio";
import { AWARDS } from "@/lib/awards";
import { scrollToId } from "@/lib/scroll";
import { CropMarks, EASE, Magnetic, TiltCard } from "./ui";

function Letters({ text, ready, delay, className = "", letterClassName = "" }: { text: string; ready: boolean; delay: number; className?: string; letterClassName?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className={`inline-block will-change-transform ${letterClassName}`}
          initial={reduced ? { opacity: 0 } : { y: "105%", rotateZ: 8, opacity: 0 }}
          animate={ready ? { y: "0%", rotateZ: 0, opacity: 1 } : undefined}
          transition={{ duration: 1.2, delay: delay + i * 0.045, ease: EASE }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function DepthChip({
  icon: Icon,
  label,
  value,
  className,
  z,
  ready,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  className: string;
  z: number;
  ready: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={ready ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={`glass absolute z-30 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ${className}`}
      style={{ transform: `translateZ(${z}px)` }}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold/25 to-ember/10 ring-1 ring-gold/30">
        <Icon className="h-4 w-4 text-gold" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl">{value}</span>
        <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">{label}</span>
      </span>
    </motion.div>
  );
}

export function Hero({ profile, projects, ready }: { profile: Profile; projects: Project[]; ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const cardRotX = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const cardOpacity = useTransform(scrollYProgress, [0.4, 0.95], [1, 0]);

  const [first, ...restParts] = profile.name.split(" ");
  const rest = restParts.join(" ");
  const initials = profile.name
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center px-5 pb-24 pt-28 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* ─── Title block ─── */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: EASE }}
            className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/[0.06] px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">Available for work</span>
            </span>
            {profile.location && (
              <span className="slate inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3" /> {profile.location}
              </span>
            )}
          </motion.div>

          <h1 className="font-display text-[clamp(4.2rem,12.5vw,11rem)] leading-[0.86] tracking-[-0.02em]">
            <Letters text={first} ready={ready} delay={0.1} />
            {rest && <Letters text={rest} ready={ready} delay={0.35} className="italic pr-3" letterClassName="text-ember-grad pr-[0.04em]" />}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, delay: 0.85, ease: EASE }}
            className="mt-8 max-w-xl space-y-8"
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-gold">{profile.role}</span>
            </div>
            {profile.tagline && <p className="text-lg leading-relaxed text-mist sm:text-xl">{profile.tagline}</p>}

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <button onClick={() => scrollToId("work")} className="btn-ember">
                  Watch the work <ArrowDownRight className="h-4 w-4" />
                </button>
              </Magnetic>
              {profile.resume_url && (
                <Magnetic>
                  <a href={profile.resume_url} target="_blank" rel="noreferrer" className="btn-ghost">
                    <FileText className="h-4 w-4 text-gold" /> R&eacute;sum&eacute;
                  </a>
                </Magnetic>
              )}
              <div className="ml-1 flex items-center gap-1">
                {profile.github && (
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full text-mist transition-colors hover:text-gold">
                    <Github className="h-[18px] w-[18px]" />
                  </a>
                )}
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full text-mist transition-colors hover:text-gold">
                    <Linkedin className="h-[18px] w-[18px]" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ─── Portrait in a floating 3D frame ─── */}
        <motion.div
          style={{ rotateX: cardRotX, y: cardY, scale: cardScale, opacity: cardOpacity, transformPerspective: 1200 }}
          className="relative lg:col-span-5"
        >
          <motion.div
            initial={{ opacity: 0, rotateY: -35, rotateX: 12, y: 60 }}
            animate={ready ? { opacity: 1, rotateY: 0, rotateX: 0, y: 0 } : undefined}
            transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
            style={{ transformPerspective: 1200 }}
            className="relative mx-auto w-[min(76vw,390px)]"
          >
            <TiltCard max={11} className="rounded-[30px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border border-ivory/10 bg-ink-700 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.95),0_0_80px_-20px_rgba(255,122,61,0.35)]">
                {profile.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatar_url}
                    alt={profile.name}
                    className="h-full w-full scale-[1.04] object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.09]"
                    style={{ objectPosition: "50% 22%", filter: "saturate(0.88) contrast(1.06)" }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-8xl italic text-gold">{initials}</div>
                )}
                {/* Teal/orange grade + floor shadow */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ember/20 via-transparent to-teal/15 mix-blend-soft-light" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <CropMarks />
                <div className="absolute left-6 right-6 top-6 z-10 flex items-center justify-between">
                  <span className="slate text-ivory/70">Fig. 01</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-ivory/70">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> REC
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <p className="font-display text-3xl italic leading-none">{profile.name}</p>
                  <p className="slate mt-2 text-ivory/60">{profile.role}</p>
                </div>
              </div>

              <DepthChip icon={Layers} value={`${projects.length}+`} label="Projects shipped" className="-left-4 top-14 sm:-left-14" z={70} ready={ready} delay={1.2} />
              <DepthChip icon={Award} value={String(AWARDS.length)} label="Awards & honors" className="-right-3 bottom-28 sm:-right-12" z={95} ready={ready} delay={1.35} />
              <DepthChip icon={Sparkles} value="AI" label="On-device LLMs" className="-left-2 bottom-36 hidden sm:-left-10 sm:flex" z={50} ready={ready} delay={1.5} />
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollToId("story")}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
        aria-label="Scroll to story"
      >
        <span className="slate">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/10">
          <span className="absolute inset-0 animate-scrollcue bg-gold" />
        </span>
      </motion.button>
    </section>
  );
}
