"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, MotionValue, useInView, useScroll, useTransform } from "framer-motion";
import type { Experience, Profile, Project, Skill } from "@/types/portfolio";
import { AWARDS } from "@/lib/awards";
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

function CountUp({ to, from = 0, suffix = "" }: { to: number; from?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [val, setVal] = useState(from);
  useEffect(() => {
    if (!inView) return;
    const c = animate(from, to, { duration: 2.2, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, from, to]);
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
    { value: <CountUp to={AWARDS.length} />, label: "Awards & honors" },
    { value: <CountUp to={skills.length} />, label: "Tools in the kit" },
    { value: <CountUp from={since - 24} to={since} />, label: "Building since" },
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

        <div className="mt-24 grid grid-cols-2 border-t border-ivory/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
              className={`space-y-3 py-10 pr-6 ${i > 0 ? "lg:border-l lg:border-ivory/10 lg:pl-8" : ""} ${i % 2 ? "border-l border-ivory/10 pl-6 lg:pl-8" : ""}`}
            >
              <div className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none text-ivory">{s.value}</div>
              <div className="slate">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
