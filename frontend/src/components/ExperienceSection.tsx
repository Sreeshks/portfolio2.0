"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import type { Experience } from "@/types/portfolio";

interface ExperienceSectionProps {
  items: Experience[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="space-y-2">
          <span className="chrono-label">03 // TIMELINE</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
            Experience
          </h2>
        </div>

        <div className="chrono-divider" />

        {items.length === 0 ? (
          <div className="chrono-card p-10 text-center text-sm text-slate-500">
            No experience entries added yet.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-sky-500/60 before:via-white/15 before:to-transparent">
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[22px] sm:-left-[32px] top-6 w-3 h-3 rounded-full border border-sky-400 bg-[#06080c]"
                  style={{ boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)" }}
                />

                <div className="chrono-card p-6 sm:p-7 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-sky-400">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-white">
                          {item.role}
                        </h3>
                        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-sky-400">
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <span className="chrono-badge self-start sm:self-center">
                      {item.start_date} — {item.end_date || "Present"}
                    </span>
                  </div>

                  {item.description && (
                    <p className="text-sm text-slate-400 leading-relaxed pt-1">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
