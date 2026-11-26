"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Profile, Project } from "@/types/portfolio";
import { firstSentence, splitTitle } from "@/lib/hooks";
import { SubHeader } from "./cinema/SubHeader";
import { CropMarks, EASE, MaskLine, TiltCard } from "./cinema/ui";

const FILTERS: { key: string; label: string; test: (p: Project) => boolean }[] = [
  { key: "all", label: "All", test: () => true },
  { key: "mobile", label: "Mobile", test: (p) => p.tech_stack.some((t) => /flutter|ios|android|mobile/i.test(t)) },
  { key: "web", label: "Web", test: (p) => p.tech_stack.some((t) => /web|next|react/i.test(t)) },
  { key: "ai", label: "AI", test: (p) => p.tech_stack.some((t) => /\bai\b|vision|llm|yolo|agent/i.test(t)) },
];

export function ProjectsIndexClient({ projects, profile }: { projects: Project[]; profile: Profile | null }) {
  const [filter, setFilter] = useState("all");
  const active = FILTERS.find((f) => f.key === filter) ?? FILTERS[0];
  const list = useMemo(() => projects.filter(active.test), [projects, active]);

  return (
    <>
      <SubHeader name={profile?.name || "Portfolio"} backHref="/#work" backLabel="Back to the film" />
      <main className="relative px-5 pb-32 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-7xl">
          <span className="slate text-gold">The complete filmography</span>
          <h1 className="mt-6 font-display text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.02em]">
            <MaskLine animateNow>The</MaskLine>
            <MaskLine animateNow delay={0.1} className="italic text-ember-grad pr-3">
              archive.
            </MaskLine>
          </h1>

          <div className="mt-12 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const count = projects.filter(f.test).length;
              const on = f.key === filter;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`relative rounded-full px-5 py-2.5 text-sm transition-colors ${on ? "text-ink" : "text-mist ring-1 ring-ivory/15 hover:text-ivory"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold to-ember"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {f.label} <span className="ml-1 font-mono text-[11px] opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => {
                const { main, sub } = splitTitle(p.title);
                return (
                  <motion.div
                    layout
                    key={p.id}
                    initial={{ opacity: 0, rotateX: 35, y: 60 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                    transition={{ duration: 0.9, delay: Math.min(i, 8) * 0.05, ease: EASE }}
                    style={{ transformPerspective: 1200, transformOrigin: "50% 100%" }}
                  >
                    <Link href={`/projects/${p.id}`} className="block">
                      <TiltCard max={8} className="rounded-[22px]">
                        <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] border border-ivory/10 bg-ink-700 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
                          {p.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.image_url} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.08]" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-display text-6xl italic text-gold/70">{main.slice(0, 2)}</div>
                          )}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                          <CropMarks className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                          <span className="slate absolute left-5 top-5 text-ivory/80">No. {String(i + 1).padStart(2, "0")}</span>
                          {p.featured && <span className="chip absolute right-4 top-4 bg-ink/60 text-gold backdrop-blur">Featured</span>}
                        </div>
                        <div className="mt-5 flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <h2 className="font-display text-3xl leading-none transition-colors group-hover:text-gold">{main}</h2>
                            {sub && <p className="mt-2 text-sm text-mist">{sub}</p>}
                          </div>
                          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </div>
                        <p className="mt-3 line-clamp-2 text-sm text-dim">{firstSentence(p.description, 140)}</p>
                      </TiltCard>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
    </>
  );
}
