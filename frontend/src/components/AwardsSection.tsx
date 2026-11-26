"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, MapPin, Trophy, X } from "lucide-react";

interface AwardItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  imageUrl: string;
  accentHex: string;
  glowRgba: string;
}

const AWARDS: AwardItem[] = [
  {
    id: "eqsoft-performer",
    badge: "AWARD // 01",
    title: "Best Performer of the Month",
    organization: "EQSOFT Business Solutions Pvt. Ltd.",
    location: "Infopark, Kochi, Kerala",
    description:
      "Honored to receive the Best Performer of the Month award for delivering 10+ production ERP Flutter applications across Google Play Store and Apple App Store.",
    imageUrl: "https://i.ibb.co/nNYcqTXV/eqsoft-performer-of-the-month.jpg",
    accentHex: "#0284c7",
    glowRgba: "rgba(14, 165, 233, 0.24)",
  },
  {
    id: "techplus-2nd",
    badge: "2ND PRIZE // 02",
    title: "TechPlus Hackathon – Best Idea Ignitor",
    organization: "UL Cyberpark",
    location: "Kozhikode, Kerala",
    description:
      "Won 2nd Prize ('Best Idea Ignitor') for Movemark, an AI-powered attendance system using GAIT recognition and computer vision.",
    imageUrl: "https://i.ibb.co/sJPxVb32/techplus-idea-ignitor.jpg",
    accentHex: "#d97706",
    glowRgba: "rgba(217, 119, 6, 0.24)",
  },
  {
    id: "hackefx-3rd",
    badge: "3RD PRIZE // 03",
    title: "Hackefx Hackathon – Top Performer",
    organization: "Conducted by Electrifex • FISAT College",
    location: "Angamaly, Ernakulam, Kerala",
    description:
      "Awarded 3rd Prize (Top Performer) for DevExy Developer Ecosystem, a collaborative platform streamlining developer workflows.",
    imageUrl: "https://i.ibb.co/mrr2mH1f/hackefx-fisat-3rd-prize.jpg",
    accentHex: "#0d9488",
    glowRgba: "rgba(20, 184, 166, 0.22)",
  },
  {
    id: "bnb-global",
    badge: "GLOBAL MENTION // 04",
    title: "BNB Hackathon – Global Honourable Mention",
    organization: "BNB Chain",
    location: "Fort Kochi, Kerala",
    description:
      "Recognised globally with an Honourable Mention for AI Chronicle (AIC), an autonomous AI news platform with agentic fact-checking and publishing on BNB Chain.",
    imageUrl: "https://i.ibb.co/TM8ZDVrn/bnb-hack-ai-chronicle.jpg",
    accentHex: "#eab308",
    glowRgba: "rgba(234, 179, 8, 0.22)",
  },
];

export function AwardsSection() {
  const [selected, setSelected] = useState<AwardItem | null>(null);

  return (
    <section id="awards" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="chrono-label">05 // HONORS &amp; RECOGNITION</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
              Awards &amp; Hackathons
            </h2>
          </div>

          <span className="chrono-badge self-start sm:self-auto">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>{AWARDS.length} Honors</span>
          </span>
        </div>

        <div className="chrono-divider" />

        {/* 2x2 / 4-card Luxury Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AWARDS.map((award, idx) => (
            <motion.article
              key={award.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => setSelected(award)}
              className="chrono-card group cursor-pointer overflow-hidden relative p-6 flex flex-col sm:flex-row gap-5 items-center hover:-translate-y-1"
            >
              {/* Ambient radial glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 20% 50%, ${award.glowRgba} 0%, transparent 65%)`,
                }}
              />

              {/* Photo Thumbnail */}
              <div className="relative z-10 w-full sm:w-40 h-44 sm:h-40 shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#090c12]">
                <img
                  src={award.imageUrl}
                  alt={award.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Details */}
              <div className="relative z-10 flex-1 space-y-2.5 min-w-0">
                <span className="chrono-badge">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: award.accentHex,
                      boxShadow: `0 0 8px ${award.accentHex}`,
                    }}
                  />
                  {award.badge}
                </span>

                <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-white group-hover:text-amber-300 transition-colors">
                  {award.title}
                </h3>

                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-sky-400">
                  {award.organization}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {award.description}
                </p>

                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                  <span>{award.location}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Blur-to-Sharp Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="chrono-card max-w-xl w-full p-6 sm:p-8 relative overflow-hidden space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="chrono-badge">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    {selected.badge}
                  </span>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">
                    {selected.title}
                  </h3>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-sky-400">
                    {selected.organization} • {selected.location}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-full border border-white/10 bg-white/[0.04] text-slate-400 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="w-full max-h-80 object-contain rounded-2xl border border-white/10 bg-[#090c12]"
              />

              <p className="text-sm text-slate-300 leading-relaxed">
                {selected.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
