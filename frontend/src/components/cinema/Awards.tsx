"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Trophy, X } from "lucide-react";
import { AWARDS, type AwardItem } from "@/lib/awards";
import { lockScroll } from "@/lib/scroll";
import { Chapter, CropMarks, EASE, TiltCard } from "./ui";

function Lightbox({ award, onClose }: { award: AwardItem; onClose: () => void }) {
  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      role="dialog"
      aria-modal="true"
      aria-label={award.title}
    >
      <div className="absolute inset-0 bg-ink-900/90 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, rotateX: 25, y: 80, scale: 0.92 }}
        animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        exit={{ opacity: 0, rotateX: -15, y: 40, scale: 0.95 }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ transformPerspective: 1200 }}
        className="glass relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] md:grid-cols-5"
        data-lenis-prevent
      >
        <div className="relative bg-ink-900 md:col-span-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={award.imageUrl} alt={award.title} className="h-full max-h-[50vh] w-full object-contain md:max-h-[90vh]" />
          <CropMarks />
        </div>
        <div className="flex flex-col justify-center gap-5 overflow-y-auto p-7 sm:p-10 md:col-span-2">
          <span className="slate text-gold">{award.badge}</span>
          <h3 className="font-display text-4xl leading-[1.02]">{award.title}</h3>
          <div className="space-y-1 text-sm">
            <p className="text-ivory/90">{award.organization}</p>
            <p className="inline-flex items-center gap-1.5 text-mist">
              <MapPin className="h-3.5 w-3.5" /> {award.location}
            </p>
          </div>
          <div className="hairline" />
          <p className="leading-relaxed text-mist">{award.description}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-ivory ring-1 ring-ivory/15 transition-colors hover:bg-gold hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export function Awards() {
  const [selected, setSelected] = useState<AwardItem | null>(null);

  return (
    <section id="honors" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Chapter
          index="04"
          kicker="Honors"
          title="The"
          italic="accolades."
          aside={
            <p className="inline-flex items-center gap-2 text-mist">
              <Trophy className="h-4 w-4 text-gold" /> {AWARDS.length} recognitions from hackathons to the workplace.
            </p>
          }
        />

        <div className="mt-20 grid grid-cols-1 gap-6 [perspective:1600px] sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, rotateX: 55, y: 80 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, delay: i * 0.12, ease: EASE }}
              style={{ transformOrigin: "50% 100%" }}
              className={i % 2 ? "lg:mt-16" : ""}
            >
              <TiltCard max={10} className="rounded-[26px]">
                <button
                  onClick={() => setSelected(a)}
                  className="relative block aspect-[3/4] w-full overflow-hidden rounded-[26px] border border-ivory/10 bg-ink-700 text-left shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.imageUrl}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                    style={{ filter: "saturate(0.85)" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/20" />
                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="font-display text-5xl italic leading-none text-gold/90">0{i + 1}</span>
                    <span className="chip bg-ink/50 backdrop-blur">{a.badge}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 space-y-2 p-6" style={{ transform: "translateZ(40px)" }}>
                    <h3 className="font-display text-[1.75rem] leading-[1.05]">{a.title}</h3>
                    <p className="text-xs text-mist">{a.organization}</p>
                    <span className="slate inline-block pt-2 text-gold opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      Open still &rarr;
                    </span>
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>{selected && <Lightbox award={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
