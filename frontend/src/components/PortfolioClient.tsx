"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/lib/motion";
import { portfolioApi } from "@/lib/api";
import { lockScroll } from "@/lib/scroll";
import type { Experience, Profile, Project, Skill } from "@/types/portfolio";
import { Preloader } from "./cinema/Preloader";
import { Navbar } from "./cinema/Navbar";
import { Hero } from "./cinema/Hero";
import { Marquee } from "./cinema/Marquee";
import { About } from "./cinema/About";
import { Skills } from "./cinema/Skills";
import { Work } from "./cinema/Work";
import { Awards } from "./cinema/Awards";
import { Journey } from "./cinema/Journey";
import { Contact } from "./cinema/Contact";

export function PortfolioClient() {
  const reduced = useReducedMotion();
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [intro, setIntro] = useState(true);

  useEffect(() => {
    Promise.all([portfolioApi.getProfile(), portfolioApi.getProjects(), portfolioApi.getSkills(), portfolioApi.getExperience()])
      .then(([p, pr, s, ex]) => {
        setProfile(p);
        setProjects(pr);
        setSkills(s);
        setExperience(ex);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load portfolio"))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (reduced && loaded) setIntro(false);
  }, [reduced, loaded]);

  // Hold the page still while the opening titles play.
  useEffect(() => {
    lockScroll(intro);
    if (intro) window.scrollTo(0, 0);
  }, [intro]);

  const finishIntro = useCallback(() => setIntro(false), []);

  const marqueeItems = useMemo(() => skills.map((s) => s.name), [skills]);
  const ready = loaded && !intro;

  return (
    <>
      <AnimatePresence>{intro && !reduced && <Preloader ready={loaded} onDone={finishIntro} />}</AnimatePresence>

      {loaded && (error || !profile) ? (
        <div className="flex min-h-screen items-center justify-center p-6">
          <div className="glass max-w-md space-y-4 rounded-3xl p-10 text-center">
            <span className="slate text-ember">Projection error</span>
            <h1 className="font-display text-4xl">The reel didn&rsquo;t load</h1>
            <p className="text-sm text-mist">{error || "Make sure the FastAPI backend is running on http://localhost:8000."}</p>
          </div>
        </div>
      ) : profile ? (
        <>
          <Navbar name={profile.name} show={ready} />
          <main>
            <Hero profile={profile} projects={projects} ready={ready} />
            <Marquee items={marqueeItems} />
            <About profile={profile} projects={projects} skills={skills} experience={experience} />
            <Skills skills={skills} />
            <Work projects={projects} />
            <Awards />
            <Journey items={experience} />
            <Contact profile={profile} />
          </main>
        </>
      ) : null}
    </>
  );
}
