"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { lockScroll, scrollToId, scrollToTop } from "@/lib/scroll";
import { EASE } from "./ui";

export const NAV_LINKS = [
  { id: "story", label: "Story" },
  { id: "toolkit", label: "Toolkit" },
  { id: "work", label: "Work" },
  { id: "honors", label: "Honors" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ name, show }: { name: string; show: boolean }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setScrolled(y > 40);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  const [first, ...rest] = name.split(" ");

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: show && !hidden ? 0 : -110, opacity: show ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-6 rounded-full px-4 py-2.5 transition-all duration-500 sm:mx-6 xl:mx-auto ${
            scrolled ? "glass shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]" : "border border-transparent"
          }`}
        >
          <button onClick={scrollToTop} className="flex items-center gap-3 pl-1" aria-label="Back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" className="h-8 w-8 object-contain" />
            <span className="font-display text-xl leading-none">
              {first} <span className="italic text-gold">{rest.join(" ")}</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l, i) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`group relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  active === l.id ? "text-ivory" : "text-mist hover:text-ivory"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] text-gold/70">0{i + 1}</span>
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-ivory/[0.06] ring-1 ring-ivory/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => go("contact")} className="btn-ember hidden !px-5 !py-2.5 sm:inline-flex">
              Let&rsquo;s talk
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-gold via-ember to-transparent"
          style={{ scaleX: progress, opacity: scrolled ? 0.7 : 0 }}
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink-900 px-6 pb-12 pt-28 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <div key={l.id} className="overflow-hidden">
                  <motion.button
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.05, ease: EASE }}
                    onClick={() => go(l.id)}
                    className="flex w-full items-baseline gap-4 py-1 text-left"
                  >
                    <span className="font-mono text-xs text-gold/70">0{i + 1}</span>
                    <span className="font-display text-5xl sm:text-6xl">{l.label}</span>
                  </motion.button>
                </div>
              ))}
            </nav>
            <div className="hairline my-8" />
            <Link href="/projects" onClick={() => setOpen(false)} className="slate text-gold">
              View the full archive &rarr;
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
