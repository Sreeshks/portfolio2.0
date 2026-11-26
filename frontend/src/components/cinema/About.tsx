"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useInView, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/motion";
import type { Experience, Profile, Project, Skill } from "@/types/portfolio";
import { AWARDS, HACKATHONS_PARTICIPATED } from "@/lib/awards";
import { Chapter, EASE } from "./ui";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  const y = useTransform(progress, range, [6, 0]);
  const accent = /\d|Flutter|AI|Architecture|award/i.test(word);
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.26em] inline-block ${accent ? "italic text-gold" : ""}`}>
      {word}
    </motion.span>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setVal(to);
      return;
    }
    // Time-based count, independent of the animation library and frame rate.
    let raf = 0;
    const start = performance.now();
    const DURATION = 1800;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setVal(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export function About({
  profile,
  projects,
  skills,
  experience,
}: {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = (profile.about || "").split(/\s+/).filter(Boolean);

  const years = experience
    .map((e) => parseInt((e.start_date.match(/\d{4}/) || [""])[0], 10))
    .filter((n) => !Number.isNaN(n));
  const since = years.length ? Math.min(...years) : new Date().getFullYear();

  const stats = [
    { value: <CountUp to={projects.length} suffix="+" />, label: "Projects shipped" },
    { value: <CountUp to={HACKATHONS_PARTICIPATED} />, label: "Hackathons" },
    { value: <CountUp to={AWARDS.length} />, label: "Awards & honors" },
    { value: <CountUp to={skills.length} />, label: "Tools in the kit" },
    { value: <span className="tabular-nums">{since}</span>, label: "Building since" },
  ];

  return (
    <section id="story" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Chapter
          index="01"
          kicker="The Story"
          title="Behind"
          italic="the frame."
          aside={<p className="text-mist leading-relaxed">A developer who treats every release like a premiere: fast, polished, and built to last.</p>}
        />

        <div ref={ref} className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-2 lg:block">
            <div className="sticky top-32 space-y-2">
              <span className="slate block text-gold">Logline</span>
              <span className="slate block">Scene 01.A</span>
            </div>
          </div>
          <p className="font-display text-[clamp(1.75rem,3.4vw,3.1rem)] leading-[1.18] text-ivory lg:col-span-10">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
            ))}
          </p>
        </div>

        <div className="mt-24 grid grid-cols-2 border-t border-ivory/10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
              className={`space-y-3 border-b border-ivory/10 py-10 pl-6 first:pl-0 lg:border-b-0 ${
                i > 0 ? "border-l" : ""
              } ${i === 2 ? "max-sm:border-l-0 max-sm:pl-0" : ""} ${i === 3 ? "sm:max-lg:border-l-0 sm:max-lg:pl-0" : ""} ${
                i === 4 ? "max-sm:col-span-2 max-sm:border-l-0 max-sm:pl-0" : ""
              }`}
            >
              <div className="font-display text-[clamp(3rem,5.5vw,5rem)] leading-none text-ivory">{s.value}</div>
              <div className="slate">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
