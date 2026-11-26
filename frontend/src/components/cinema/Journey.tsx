"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import type { Experience } from "@/types/portfolio";
import { Chapter, EASE, TiltCard } from "./ui";

const isEducation = (e: Experience) => /college|university|school|institute|bachelor|degree/i.test(`${e.company} ${e.role}`);

export function Journey({ items }: { items: Experience[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  if (items.length === 0) return null;

  return (
    <section id="journey" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Chapter index="05" kicker="The Journey" title="Scenes from" italic="the road." />

        <div ref={ref} className="relative mt-20">
          {/* Spine */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-ivory/10 md:left-1/2" />
          <motion.div
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-gradient-to-b from-gold via-ember to-teal md:left-1/2"
            style={{ scaleY: line }}
          />

          <div className="space-y-16 md:space-y-24">
            {items.map((e, i) => {
              const left = i % 2 === 0;
              const Icon = isEducation(e) ? GraduationCap : Briefcase;
              return (
                <div key={e.id} className="relative grid grid-cols-1 md:grid-cols-2 md:gap-20">
                  {/* Node */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-30%" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="absolute left-4 top-8 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-ink ring-1 ring-gold/50 md:left-1/2"
                  >
                    <Icon className="h-4 w-4 text-gold" />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: left ? -70 : 70, rotateY: left ? 28 : -28 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, margin: "-15%" }}
                    transition={{ duration: 1.2, ease: EASE }}
                    style={{ transformPerspective: 1200 }}
                    className={`pl-12 md:pl-0 ${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}
                  >
                    <TiltCard max={5} className="glass rounded-3xl p-7 sm:p-9">
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
                        {e.start_date} &mdash; {e.end_date || "Present"}
                      </span>
                      <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05]">{e.role}</h3>
                      <p className="mt-2 text-sm font-medium text-ivory/70">{e.company}</p>
                      {e.description && <p className="mt-5 leading-relaxed text-mist">{e.description}</p>}
                    </TiltCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
