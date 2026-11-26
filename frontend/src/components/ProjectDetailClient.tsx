"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
} from "lucide-react";
import type { Profile, Project } from "@/types/portfolio";
import { LogoMark } from "./LogoMark";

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

function parseDescription(text: string): {
  lead: string;
  blocks: FeatureBlock[];
} {
  const rawSections = text
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (rawSections.length === 0) {
    return { lead: "", blocks: [] };
  }

  const lead = rawSections[0];
  const rest = rawSections.slice(1);

  const blocks: FeatureBlock[] = rest.map((section) => {
    const lines = section
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    let heading: string | undefined;
    const paragraphs: string[] = [];
    const bullets: string[] = [];

    lines.forEach((line, idx) => {
      if (line.startsWith("•") || line.startsWith("-") || line.startsWith("*")) {
        bullets.push(line.replace(/^[•\-*]\s*/, ""));
      } else if (idx === 0 && lines.length > 1 && line.length < 70) {
        heading = line;
      } else {
        paragraphs.push(line);
      }
    });

    return { heading, paragraphs, bullets };
  });

  return { lead, blocks };
}

export function ProjectDetailClient({
  project,
  allProjects,
  profile,
}: ProjectDetailClientProps) {
  const prefersReduced = useReducedMotion();
  const { lead, blocks } = useMemo(
    () => parseDescription(project.description || ""),
    [project.description]
  );

  const others = useMemo(
    () => allProjects.filter((p) => p.id !== project.id).slice(0, 4),
    [allProjects, project.id]
  );

  const accentHex = project.featured ? "#0284c7" : "#d97706";
  const glowRgba = project.featured
    ? "rgba(14, 165, 233, 0.28)"
    : "rgba(217, 119, 6, 0.26)";

  return (
    <div className="min-h-screen bg-[#06080c] text-[#f8fafc] relative overflow-x-hidden">
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 62% 32%, ${glowRgba} 0%, rgba(6, 8, 12, 0.45) 55%, #06080c 100%)`,
        }}
      />

      {/* Top Minimal Header */}
      <header className="sticky top-0 z-40 bg-[#06080c]/80 backdrop-blur-xl border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>

          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark
              name={profile?.name || "Portfolio"}
              logoUrl={profile?.logo_url}
              size="sm"
            />
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* ── Hero Detail Stage (Chronoswiss watch detail style) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Info */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 18, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 order-2 lg:order-1"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="chrono-badge">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: accentHex,
                    boxShadow: `0 0 8px ${accentHex}`,
                  }}
                />
                {project.featured
                  ? "Featured Project"
                  : `PRJ // ${String(project.id).padStart(2, "0")}`}
              </span>
            </div>

            <h1
              className="font-extrabold uppercase tracking-tight leading-[1.04] text-white"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.6rem)" }}
            >
              {project.title}
            </h1>

            {lead && (
              <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
                {lead}
              </p>
            )}

            {/* Tech Stack Pills */}
            {project.tech_stack.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="chrono-label">TECH STACK</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.16em] uppercase bg-white/[0.04] border border-white/10 text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="chrono-btn-primary"
                  style={{
                    backgroundColor: accentHex,
                    boxShadow: `0 8px 28px -6px ${glowRgba}`,
                  }}
                >
                  <span>
                    {project.live_url.includes("play.google.com")
                      ? "View on Google Play"
                      : "Open Live App"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="chrono-btn-ghost"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right/Center Visual Showcase */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, filter: "blur(18px)" }
            }
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-full max-w-lg">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-3xl pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${glowRgba} 0%, transparent 68%)`,
                  filter: "blur(32px)",
                }}
              />

              <div className="chrono-card p-3 sm:p-4 relative z-10 overflow-hidden">
                {project.image_url ? (
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full max-h-[460px] object-contain rounded-2xl mx-auto"
                  />
                ) : (
                  <div className="h-72 sm:h-96 rounded-2xl bg-[#090c12] flex flex-col items-center justify-center gap-3">
                    <Layers className="w-12 h-12 text-sky-400" />
                    <span className="chrono-label">{project.title}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Detailed Feature Modules (if multi-section description exists) ── */}
        {blocks.length > 0 && (
          <section className="space-y-8">
            <div className="space-y-2">
              <span className="chrono-label">SPECIFICATIONS // MODULES</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                Key Features &amp; Architecture
              </h2>
            </div>

            <div className="chrono-divider" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {blocks.map((block, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="chrono-card p-6 space-y-4"
                >
                  {block.heading && (
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                      <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                        {block.heading}
                      </h3>
                      <span className="chrono-label">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  {block.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm text-slate-300 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {block.bullets.length > 0 && (
                    <ul className="space-y-2.5">
                      {block.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: accentHex }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── Other Projects Switcher (inspired by video's VARIOUS MODELS bar) ── */}
        {others.length > 0 && (
          <section className="space-y-6 pt-4">
            <div className="chrono-divider" />
            <div className="flex items-center justify-between">
              <span className="chrono-label">EXPLORE // OTHER PROJECTS</span>
              <Link
                href="/#projects"
                className="text-[10px] font-semibold tracking-[0.2em] uppercase text-sky-400 hover:text-sky-300 transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {others.map((other) => (
                <Link
                  key={other.id}
                  href={`/projects/${other.id}`}
                  className="chrono-card p-4 group flex items-center justify-between gap-3 hover:-translate-y-1"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="chrono-label truncate">
                      {other.tech_stack.slice(0, 2).join(" • ") || "PROJECT"}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wide text-white group-hover:text-sky-300 transition-colors truncate">
                      {other.title}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
