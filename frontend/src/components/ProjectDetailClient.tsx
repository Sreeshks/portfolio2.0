"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import type { Profile, Project } from "@/types/portfolio";
import { splitTitle } from "@/lib/hooks";
import { SubHeader } from "./cinema/SubHeader";
import { CropMarks, EASE, Magnetic, MaskLine } from "./cinema/ui";

interface ProjectDetailClientProps {
  project: Project;
  allProjects: Project[];
  profile: Profile | null;
}

interface FeatureBlock {
  heading?: string;
  paragraphs: string[];
  bullets: string[];
}

function parseDescription(text: string): { lead: string; blocks: FeatureBlock[] } {
  const rawSections = text
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (rawSections.length === 0) return { lead: "", blocks: [] };

  const [lead, ...rest] = rawSections;
  const blocks = rest.map((section) => {
    const lines = section
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    let heading: string | undefined;
    const paragraphs: string[] = [];
    const bullets: string[] = [];
    lines.forEach((line, idx) => {
      if (/^[•\-*]/.test(line)) bullets.push(line.replace(/^[•\-*]\s*/, ""));
      else if (idx === 0 && lines.length > 1 && line.length < 70) heading = line;
      else paragraphs.push(line);
    });
    return { heading, paragraphs, bullets };
  });
  return { lead, blocks };
}

export function ProjectDetailClient({ project, allProjects, profile }: ProjectDetailClientProps) {
  const { lead, blocks } = useMemo(() => parseDescription(project.description || ""), [project.description]);
  const { main, sub } = splitTitle(project.title);
  const index = allProjects.findIndex((p) => p.id === project.id);
  const next = allProjects.length > 1 ? allProjects[(index + 1) % allProjects.length] : null;
  const nextTitle = next ? splitTitle(next.title) : null;

  const { scrollY } = useScroll();
  const posterRotate = useTransform(scrollY, [0, 700], [18, 0]);
  const posterScale = useTransform(scrollY, [0, 700], [0.9, 1]);
  const titleY = useTransform(scrollY, [0, 600], [0, -80]);

  return (
    <>
      <SubHeader name={profile?.name || "Portfolio"} backHref="/projects" backLabel="All productions" />

      <main className="relative px-5 pb-20 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-7xl">
          {/* Title card */}
          <motion.div style={{ y: titleY }}>
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <span className="slate text-gold">Production No. {String(index + 1).padStart(2, "0")}</span>
              <span className="h-px w-10 bg-gold/40" />
              {project.featured && <span className="slate">Featured presentation</span>}
            </motion.div>
            <h1 className="mt-6 font-display text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.9] tracking-[-0.02em]">
              <MaskLine animateNow delay={0.05}>
                {main}
              </MaskLine>
              {sub && (
                <MaskLine animateNow delay={0.15} className="pr-3 text-[0.42em] italic leading-[1.1] text-ember-grad">
                  {sub}
                </MaskLine>
              )}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              {project.live_url && (
                <Magnetic>
                  <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-ember">
                    <Globe className="h-4 w-4" /> Watch it live
                  </a>
                </Magnetic>
              )}
              {project.github_url && (
                <Magnetic>
                  <a href={project.github_url} target="_blank" rel="noreferrer" className="btn-ghost">
                    <Github className="h-4 w-4 text-gold" /> Source
                  </a>
                </Magnetic>
              )}
            </motion.div>
          </motion.div>

          {/* Poster on a tilted screen */}
          {project.image_url && (
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
              className="mt-16 [perspective:1600px]"
            >
              <motion.div
                style={{ rotateX: posterRotate, scale: posterScale, transformOrigin: "50% 100%" }}
                className="relative overflow-hidden rounded-[30px] border border-ivory/10 bg-ink-800 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.95),0_0_120px_-40px_rgba(255,122,61,0.4)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image_url} alt={project.title} className="max-h-[78vh] w-full object-contain" />
                <CropMarks className="inset-5" />
              </motion.div>
            </motion.div>
          )}

          {/* Body */}
          <div className="mt-24 grid grid-cols-1 gap-14 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-32">
                <div>
                  <span className="slate text-gold">Credits &mdash; Stack</span>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech_stack.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {profile && (
                  <div>
                    <span className="slate text-gold">Directed by</span>
                    <p className="mt-3 font-display text-2xl">{profile.name}</p>
                    <p className="text-sm text-mist">{profile.role}</p>
                  </div>
                )}
              </div>
            </aside>

            <article className="space-y-14 lg:col-span-8">
              {lead && (
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EASE }}
                  className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.25] text-ivory"
                >
                  {lead}
                </motion.p>
              )}

              {blocks.map((b, i) => (
                <motion.section
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1, ease: EASE }}
                  className="space-y-5 border-t border-ivory/10 pt-10"
                >
                  {b.heading && (
                    <h2 className="flex items-baseline gap-4 font-display text-3xl">
                      <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                      {b.heading}
                    </h2>
                  )}
                  {b.paragraphs.map((p, j) => (
                    <p key={j} className="leading-relaxed text-mist">
                      {p}
                    </p>
                  ))}
                  {b.bullets.length > 0 && (
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {b.bullets.map((x, j) => (
                        <li key={j} className="glass flex gap-3 rounded-2xl p-4 text-sm leading-relaxed text-ivory/85">
                          <span className="text-ember">&#10022;</span>
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.section>
              ))}
            </article>
          </div>

          {/* Next production */}
          {next && nextTitle && (
            <Link href={`/projects/${next.id}`} className="group relative mt-36 block overflow-hidden rounded-[30px] border border-ivory/10">
              {next.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={next.image_url}
                  alt=""
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-[2px] transition-all duration-[1.2s] ease-out group-hover:scale-100 group-hover:opacity-40 group-hover:blur-0"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
              <div className="relative flex flex-col gap-6 p-8 sm:p-14 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="slate text-gold">Up next</span>
                  <p className="mt-4 font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.9]">{nextTitle.main}</p>
                  {nextTitle.sub && <p className="mt-3 italic text-mist">{nextTitle.sub}</p>}
                </div>
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-ember text-ink transition-transform duration-500 group-hover:scale-110">
                  <ArrowRight className="h-7 w-7 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          <div className="mt-16 flex justify-center">
            <Link href="/projects" className="slate inline-flex items-center gap-2 hover:text-gold">
              Browse the full archive <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
