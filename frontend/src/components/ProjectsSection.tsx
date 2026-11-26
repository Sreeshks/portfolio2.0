"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: Project[];
  limit?: number;
}

type CategoryFilter = "ALL" | "MOBILE APP" | "WEBSITES" | "AI";

const FILTERS: CategoryFilter[] = ["ALL", "MOBILE APP", "WEBSITES", "AI"];

const CARD_GLOWS = [
  "rgba(14, 165, 233, 0.22)", // Sapphire
  "rgba(217, 119, 6, 0.22)",  // Copper Amber
  "rgba(20, 184, 166, 0.20)", // Deep Teal
];

function matchesCategory(project: Project, filter: CategoryFilter): boolean {
  if (filter === "ALL") return true;

  const tech = project.tech_stack.map((t) => t.toLowerCase()).join(" ");
  const text = `${project.title} ${project.description} ${tech}`.toLowerCase();

  if (filter === "MOBILE APP") {
    return (
      tech.includes("flutter") ||
      tech.includes("ios") ||
      tech.includes("android") ||
      tech.includes("mobile") ||
      tech.includes("pos billing") ||
      text.includes("play.google.com")
    );
  }

  if (filter === "WEBSITES") {
    return (
      tech.includes("react") ||
      tech.includes("next") ||
      tech.includes("web") ||
      tech.includes("html") ||
      tech.includes("fastapi") ||
      tech.includes("ecosystem") ||
      text.includes("vercel.app") ||
      text.includes("website")
    );
  }

  if (filter === "AI") {
    return (
      project.tech_stack.some((t) =>
        ["ai", "ai agents", "computer vision", "llm", "ml"].includes(
          t.toLowerCase()
        )
      ) ||
      text.includes("ai-powered") ||
      text.includes("autonomous ai") ||
      text.includes("gait recognition") ||
      text.includes("ai salon")
    );
  }

  return true;
}

export function ProjectsSection({ projects, limit = 9 }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>("ALL");

  const filtered = useMemo(
    () => projects.filter((p) => matchesCategory(p, filter)),
    [projects, filter]
  );

  const visible = useMemo(
    () => (limit > 0 ? filtered.slice(0, limit) : filtered),
    [filtered, limit]
  );

  const hasMore = limit > 0 && filtered.length > limit;

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header + Total Count + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="chrono-label">04 // SELECTED WORKS</span>
              <span className="chrono-badge">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-sky-400"
                  style={{ boxShadow: "0 0 8px #38bdf8" }}
                />
                {projects.length} Total Projects
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
              Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className="px-4 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.18em] uppercase transition-all duration-300"
                  style={{
                    backgroundColor: active
                      ? "rgba(2, 132, 199, 0.22)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: active
                      ? "1px solid rgba(56, 189, 248, 0.65)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    color: active ? "#ffffff" : "#64748b",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="chrono-divider" />

        {/* 3-Column Dark Luxury Catalog Grid */}
        {visible.length === 0 ? (
          <div className="chrono-card p-12 text-center text-sm text-slate-500">
            No projects in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project, idx) => {
              const glow = CARD_GLOWS[idx % CARD_GLOWS.length];
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                >
                  <Link
                    href={`/projects/${project.id}`}
                    className="chrono-card group cursor-pointer overflow-hidden relative flex flex-col justify-between min-h-[340px] p-6 hover:-translate-y-1.5"
                  >
                    {/* Top-center ambient radial glow */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 35%, ${glow} 0%, transparent 65%)`,
                      }}
                    />

                    {/* Top Row: Badge + Inspect Arrow */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="chrono-badge">
                        {project.featured
                          ? "Featured"
                          : `PRJ // ${String(idx + 1).padStart(2, "0")}`}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-white/30 transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Center Visual Stage — object-contain so portrait phone mockups & wide banners never crop */}
                    <div className="relative z-10 my-5 flex items-center justify-center h-56 rounded-2xl bg-[#070a0f]/70 border border-white/[0.05] p-3 overflow-hidden">
                      {project.image_url ? (
                        <img
                          src={project.image_url}
                          alt={project.title}
                          className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-28 h-28 rounded-full border border-white/15 bg-[#090c12]/90 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-500">
                          <Layers className="w-10 h-10 text-slate-400 group-hover:text-sky-400 transition-colors" />
                        </div>
                      )}
                    </div>

                    {/* Bottom Metadata */}
                    <div className="relative z-10 space-y-2 pt-3 border-t border-white/[0.06]">
                      <p className="chrono-label truncate">
                        {project.tech_stack.slice(0, 3).join(" • ") ||
                          "ENGINEERING"}
                      </p>
                      <h3 className="text-lg font-bold tracking-wide uppercase text-white group-hover:text-sky-300 transition-colors truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* View All Projects CTA when limited to 9 */}
        {hasMore && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <p className="chrono-label">
              Showing {visible.length} of {filtered.length} Projects
            </p>
            <Link
              href="/projects"
              className="chrono-btn-primary bg-sky-600"
              style={{ boxShadow: "0 8px 28px -6px rgba(14,165,233,0.4)" }}
            >
              <span>View All {projects.length} Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
