"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Skill } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category))).filter(Boolean);
    return ["ALL", ...unique];
  }, [skills]);

  const [activeCategory, setActiveCategory] = useState("ALL");

  const visible = useMemo(() => {
    if (activeCategory === "ALL") return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="chrono-label">02 // CAPABILITIES</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-3.5 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.18em] uppercase transition-all duration-300"
                  style={{
                    backgroundColor: active
                      ? "rgba(217, 119, 6, 0.2)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: active
                      ? "1px solid rgba(245, 158, 11, 0.6)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    color: active ? "#ffffff" : "#64748b",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="chrono-divider" />

        {visible.length === 0 ? (
          <div className="chrono-card p-10 text-center text-sm text-slate-500">
            No skills added yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((skill, idx) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="chrono-card p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="chrono-label">{skill.category}</p>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-white mt-0.5">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-sm font-bold text-amber-400 tabular-nums">
                    {skill.level}%
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #0284c7 0%, #38bdf8 60%, #f59e0b 100%)",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
