"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/motion";
import type { Skill } from "@/types/portfolio";
import { Chapter, EASE, TiltCard } from "./ui";

/** A rotating sphere of skill names, projected in JS so text always faces the viewer. */
function TagSphere({ skills }: { skills: Skill[] }) {
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const points = useMemo(() => {
    const n = skills.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return skills.map((_, i) => {
      const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * golden;
      return { x: Math.cos(phi) * r, y, z: Math.sin(phi) * r };
    });
  }, [skills]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const pts = points.map((p) => ({ ...p }));
    let radius = box.clientWidth * 0.44;
    const ro = new ResizeObserver(() => (radius = box.clientWidth * 0.44));
    ro.observe(box);

    let vx = 0.0025;
    let vy = 0.004;
    let tvx = vx;
    let tvy = vy;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      if (dragging) {
        tvy = (e.clientX - lastX) * 0.004;
        tvx = -(e.clientY - lastY) * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tvy = nx * 0.02;
      tvx = -ny * 0.02;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => (dragging = false);
    const onLeave = () => {
      tvx = 0.0025;
      tvy = 0.004;
    };
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerup", onUp);

    let raf = 0;
    const frame = () => {
      vx += (tvx - vx) * 0.06;
      vy += (tvy - vy) * 0.06;
      const ax = reduced ? 0 : vx;
      const ay = reduced ? 0 : vy;
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      pts.forEach((p, i) => {
        // rotate around X then Y
        const y1 = p.y * cx - p.z * sx;
        const z1 = p.y * sx + p.z * cx;
        const x2 = p.x * cy + z1 * sy;
        const z2 = -p.x * sy + z1 * cy;
        p.x = x2;
        p.y = y1;
        p.z = z2;
        const el = tagRefs.current[i];
        if (!el) return;
        const depth = (p.z + 1) / 2; // 0 back .. 1 front
        const scale = 0.62 + depth * 0.58;
        el.style.transform = `translate3d(${p.x * radius}px, ${p.y * radius}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = String(0.16 + depth * 0.84);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 4}px)` : "none";
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerup", onUp);
    };
  }, [points, reduced]);

  return (
    <div ref={boxRef} className="relative mx-auto aspect-square w-full max-w-[520px] cursor-grab touch-pan-y select-none active:cursor-grabbing" data-cursor="hover">
      {/* Orbit rings for depth */}
      <div aria-hidden="true" className="absolute inset-0 [perspective:800px]">
        <div className="absolute inset-[9%] rounded-full border border-gold/15 [transform:rotateX(72deg)]" />
        <div className="absolute inset-[9%] rounded-full border border-teal/10 [transform:rotateY(72deg)]" />
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(255,122,61,0.18),transparent_65%)] blur-2xl" />
      </div>
      {skills.map((s, i) => (
        <span
          key={s.id}
          ref={(el) => {
            tagRefs.current[i] = el;
          }}
          className={`absolute left-1/2 top-1/2 whitespace-nowrap font-display will-change-transform ${
            s.level >= 90 ? "text-xl italic text-gold sm:text-2xl" : "text-base text-ivory sm:text-lg"
          }`}
        >
          {s.name}
        </span>
      ))}
      <span className="slate absolute bottom-0 left-1/2 -translate-x-1/2 text-dim">Drag to orbit</span>
    </div>
  );
}

export function Skills({ skills }: { skills: Skill[] }) {
  const groups = useMemo(() => {
    const map = new Map<string, Skill[]>();
    skills.forEach((s) => {
      const k = s.category || "Other";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(s);
    });
    return Array.from(map.entries());
  }, [skills]);

  if (skills.length === 0) return null;

  return (
    <section id="toolkit" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Chapter
          index="02"
          kicker="The Toolkit"
          title="Tools of"
          italic="the craft."
          aside={
            <p className="text-mist leading-relaxed">
              {skills.length} instruments across {groups.length} disciplines, from pixel-perfect Flutter UIs to on-device AI.
            </p>
          }
        />

        <div className="mt-20 grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <TagSphere skills={skills} />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {groups.map(([cat, list], gi) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 40, rotateX: -18 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 1, delay: (gi % 2) * 0.1, ease: EASE }}
                style={{ transformPerspective: 1000 }}
              >
                <TiltCard max={6} className="glass h-full rounded-3xl p-6">
                  <div className="mb-6 flex items-baseline justify-between">
                    <h3 className="font-display text-3xl">{cat}</h3>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-gold/80">
                      {String(gi + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {list.map((s, i) => (
                      <li key={s.id}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="text-ivory/90">{s.name}</span>
                          <span className="font-mono text-[11px] text-mist">{s.level}</span>
                        </div>
                        <div className="relative h-[3px] overflow-hidden rounded-full bg-ivory/[0.07]">
                          <motion.div
                            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold to-ember"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.6, delay: 0.2 + i * 0.08, ease: EASE }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
