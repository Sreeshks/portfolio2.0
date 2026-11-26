"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { firstSentence, splitTitle, useMediaQuery } from "@/lib/hooks";
import { Chapter, CropMarks, EASE } from "./ui";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function Poster({ project, index }: { project: Project; index: number }) {
  const { main } = splitTitle(project.title);
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] border border-ivory/10 bg-ink-700 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95)]">
      {project.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image_url}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.08]"
          style={{ filter: "saturate(0.9) contrast(1.04)" }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-600 to-ink-900 font-display text-7xl italic text-gold/80">
          {main.slice(0, 2)}
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-ink/30" />
      <CropMarks className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
        <span className="slate text-ivory/80">Reel 03.{String(index + 1).padStart(2, "0")}</span>
        {project.live_url && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/60 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-teal backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" /> Live
          </span>
        )}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-24 w-24 scale-50 items-center justify-center rounded-full bg-gradient-to-br from-gold to-ember text-ink opacity-0 shadow-[0_20px_50px_-10px_rgba(255,122,61,0.7)] transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">View</span>
        </span>
      </div>
    </div>
  );
}

function CardBody({ project, index }: { project: Project; index: number }) {
  const { main, sub } = splitTitle(project.title);
  return (
    <>
      <Poster project={project} index={index} />
      <div className="mt-6 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h3 className="font-display text-[clamp(2rem,3vw,2.9rem)] leading-none transition-colors group-hover:text-gold">{main}</h3>
          {sub && <p className="mt-2 text-sm text-mist">{sub}</p>}
        </div>
        <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-dim">{firstSentence(project.description)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech_stack.slice(0, 4).map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

/** Desktop card whose rotation is driven by its distance from the centre of the frame. */
function ReelCard({ project, index, x }: { project: Project; index: number; x: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const geo = useRef({ left: 0, w: 1 });

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (ref.current) geo.current = { left: ref.current.offsetLeft, w: ref.current.offsetWidth };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const offset = (v: number) => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
    return (geo.current.left + geo.current.w / 2 + v - vw / 2) / vw;
  };
  const rotateY = useTransform(x, (v) => Math.max(-42, Math.min(42, offset(v) * 46)));
  const scale = useTransform(x, (v) => 1 - Math.min(0.18, Math.abs(offset(v)) * 0.22));
  const z = useTransform(x, (v) => -Math.min(260, Math.abs(offset(v)) * 320));
  const opacity = useTransform(x, (v) => 1 - Math.min(0.55, Math.abs(offset(v)) * 0.6));

  return (
    <motion.div
      ref={ref}
      style={{ rotateY, scale, z, opacity, transformPerspective: 1400 }}
      className="w-[min(42vw,600px)] shrink-0"
    >
      <Link href={`/projects/${project.id}`} className="group block">
        <CardBody project={project} index={index} />
      </Link>
    </motion.div>
  );
}

function EndCard({ total }: { total: number }) {
  return (
    <Link
      href="/projects"
      className="group flex aspect-[16/10] w-[min(82vw,420px)] shrink-0 flex-col items-center justify-center gap-6 rounded-[26px] border border-dashed border-gold/30 text-center transition-colors hover:border-gold/70 hover:bg-gold/[0.03] lg:w-[min(32vw,440px)]"
    >
      <span className="slate text-gold">The full archive</span>
      <span className="font-display text-5xl leading-none">
        All <span className="italic text-ember-grad">{total}</span>
        <br />
        productions
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </Link>
  );
}

function PinnedReel({ items, total }: { items: Project[]; total: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dist = useRef(0);
  const [height, setHeight] = useState("300vh");

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      dist.current = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setHeight(`${dist.current + window.innerHeight}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items.length]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * dist.current);
  const counter = useTransform(scrollYProgress, (v) => String(Math.min(items.length, Math.floor(v * items.length) + 1)).padStart(2, "0"));

  return (
    <div ref={outer} style={{ height }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x, transformStyle: "preserve-3d" }} className="flex items-center gap-[5vw] pl-[8vw] pr-[10vw] will-change-transform">
          {items.map((p, i) => (
            <ReelCard key={p.id} project={p} index={i} x={x} />
          ))}
          <EndCard total={total} />
        </motion.div>

        <div className="absolute bottom-8 left-[8vw] right-[8vw] flex items-center gap-6">
          <span className="font-mono text-xs text-gold">
            <motion.span>{counter}</motion.span> / {String(items.length).padStart(2, "0")}
          </span>
          <div className="relative h-px flex-1 bg-ivory/10">
            <motion.div className="absolute inset-0 origin-left bg-gradient-to-r from-gold to-ember" style={{ scaleX: scrollYProgress }} />
          </div>
          <span className="slate">Scroll to roll film</span>
        </div>
      </div>
    </div>
  );
}

function SwipeReel({ items, total }: { items: Project[]; total: number }) {
  return (
    <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
      {items.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, rotateY: -25, x: 60 }}
          whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ transformPerspective: 1000 }}
          className="w-[84vw] max-w-[520px] shrink-0 snap-center"
        >
          <Link href={`/projects/${p.id}`} className="group block">
            <CardBody project={p} index={i} />
          </Link>
        </motion.div>
      ))}
      <div className="flex shrink-0 snap-center items-center">
        <EndCard total={total} />
      </div>
    </div>
  );
}

export function Work({ projects }: { projects: Project[] }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)", true);
  const featured = projects.filter((p) => p.featured);
  const items = (featured.length ? featured : projects).slice(0, 8);

  if (projects.length === 0) return null;

  return (
    <section id="work" className="relative pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Chapter
          index="03"
          kicker="Selected Work"
          title="Now"
          italic="showing."
          aside={
            <p className="text-mist leading-relaxed">
              {projects.length} productions shipped to the Play Store, the App Store and the open web. Here are the headliners.
            </p>
          }
        />
      </div>
      <div className="mt-10 lg:mt-0">{isDesktop ? <PinnedReel items={items} total={projects.length} /> : <SwipeReel items={items} total={projects.length} />}</div>
    </section>
  );
}
