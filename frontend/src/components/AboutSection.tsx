"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Cpu, Layers, Zap } from "lucide-react";
import type { Profile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: Profile;
}

const PILLARS = [
  {
    icon: Cpu,
    code: "01",
    title: "Architecture",
    desc: "Clean, modular systems engineered for long-term scalability.",
  },
  {
    icon: Zap,
    code: "02",
    title: "Performance",
    desc: "Silky 60fps interactions and fast, lean runtime execution.",
  },
  {
    icon: Layers,
    code: "03",
    title: "Precision UI",
    desc: "Thoughtful typography, spatial hierarchy, and tactile motion.",
  },
  {
    icon: Compass,
    code: "04",
    title: "End-to-End",
    desc: "From backend APIs and databases to polished user interfaces.",
  },
];

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="chrono-label">01 // BIOGRAPHY</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
              Craft &amp; Philosophy
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-400">
              {profile.about ||
                "Passionate software engineer focused on crafting reliable, high-craft applications with modern architectures and refined user experiences."}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {profile.location && (
                <span className="chrono-badge">{profile.location}</span>
              )}
              {profile.role && (
                <span className="chrono-badge">{profile.role}</span>
              )}
            </div>
          </motion.div>

          {/* Right 2x2 Precision Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="chrono-card p-6 space-y-3 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="chrono-label">PILLAR // {item.code}</span>
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-sky-400 group-hover:border-sky-400/40 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
