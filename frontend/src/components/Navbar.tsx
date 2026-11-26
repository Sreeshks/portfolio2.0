"use client";

import React, { useEffect, useState } from "react";
import { LogoMark } from "./LogoMark";

const SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  name: string;
  logoUrl?: string;
  showLogo: boolean;
}

export function Navbar({ name, logoUrl, showLogo }: NavbarProps) {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(6, 8, 12, 0.84)"
          : "rgba(6, 8, 12, 0.25)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.07)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand + Logo */}
        <a href="#hero" className="flex items-center gap-3 shrink-0 group">
          {showLogo ? (
            <LogoMark name={name} logoUrl={logoUrl} size="sm" />
          ) : (
            <div style={{ width: 42, height: 42 }} />
          )}
          <span className="hidden sm:block text-[11px] font-bold tracking-[0.26em] uppercase text-slate-200 group-hover:text-white transition-colors">
            {name}
          </span>
        </a>

        {/* Center: Minimal uppercase nav links */}
        <nav className="hidden md:flex items-center gap-6">
          {SECTIONS.map((s) => {
            const isActive = active === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="relative py-1 text-[10px] font-semibold tracking-[0.22em] uppercase transition-colors duration-300"
                style={{ color: isActive ? "#ffffff" : "#64748b" }}
              >
                {s.label}
                <span
                  className="absolute left-0 right-0 -bottom-0.5 h-px transition-all duration-300"
                  style={{
                    background: "linear-gradient(90deg, transparent, #38bdf8, transparent)",
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Availability pill + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.18em] uppercase border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-sky-400/40 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
            Available
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-xl border border-white/10 bg-white/[0.03]"
            aria-label="Toggle navigation"
          >
            <span
              className="block w-5 h-px bg-slate-300 transition-all duration-300"
              style={{
                transform: mobileOpen ? "rotate(45deg) translate(4px,4px)" : "none",
              }}
            />
            <span
              className="block w-5 h-px bg-slate-300 transition-all duration-300"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="block w-5 h-px bg-slate-300 transition-all duration-300"
              style={{
                transform: mobileOpen ? "rotate(-45deg) translate(4px,-4px)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#06080c]/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-2">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold tracking-[0.2em] uppercase transition-all"
              style={{
                color: active === s.id ? "#ffffff" : "#64748b",
                background: active === s.id ? "rgba(255,255,255,0.06)" : "transparent",
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
