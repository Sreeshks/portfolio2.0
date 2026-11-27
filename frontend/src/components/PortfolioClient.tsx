"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { portfolioApi } from "@/lib/api";
import type { Experience, Profile, Project, Skill } from "@/types/portfolio";
import { IntroOverlay } from "./IntroOverlay";
import { LogoMark } from "./LogoMark";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { AwardsSection } from "./AwardsSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";

function Skeleton() {
  return (
    <div className="min-h-screen bg-[#06080c]">
      <div className="h-16 border-b border-white/[0.05] bg-white/[0.02]" />
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="h-5 w-32 rounded-full bg-white/[0.05] animate-pulse" />
          <div className="h-16 w-4/5 rounded-2xl bg-white/[0.05] animate-pulse" />
          <div className="h-5 w-2/3 rounded-xl bg-white/[0.04] animate-pulse" />
        </div>
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-72 h-72 rounded-full bg-white/[0.04] animate-pulse" />
        </div>
        <div className="lg:col-span-3">
          <div className="h-36 rounded-2xl bg-white/[0.04] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioClient() {
  const prefersReduced = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [showIntro, setShowIntro] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setShowIntro(false);
      setHeroReady(true);
    } else {
      setShowIntro(true);
      setHeroReady(false);
    }

    Promise.all([
      portfolioApi.getProfile(),
      portfolioApi.getProjects(),
      portfolioApi.getSkills(),
      portfolioApi.getExperience(),
    ])
      .then(([p, pr, s, ex]) => {
        setProfile(p);
        setProjects(pr);
        setSkills(s);
        setExperience(ex);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load portfolio");
      })
      .finally(() => setLoading(false));
  }, [prefersReduced]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHeroReady(true);
  }, []);

  if (loading) return <Skeleton />;

  if (error || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#06080c]">
        <div className="chrono-card p-10 max-w-md text-center space-y-4">
          <h1 className="text-xl font-bold text-white">Unable to load portfolio</h1>
          <p className="text-sm text-slate-400">
            {error || "Make sure the FastAPI backend is running on http://localhost:8000."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <LayoutGroup>
      <div className="relative min-h-screen bg-[#06080c] text-[#f8fafc] overflow-x-hidden">
        {/* Intro backdrop */}
        <AnimatePresence>
          {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}
        </AnimatePresence>

        {/* Centered Intro Logo kept outside AnimatePresence so layoutId flies smoothly to Navbar */}
        {showIntro && (
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ rotateY: -180, scale: 0.7, opacity: 0 }}
              animate={{ rotateY: [-180, 0, 360], scale: [0.7, 1.05, 1], opacity: 1 }}
              transition={{
                duration: 1.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ perspective: 1100, transformStyle: "preserve-3d" }}
            >
              <LogoMark
                name={profile.name}
                logoUrl={profile.logo_url}
                size="lg"
                animateDraw
              />
            </motion.div>
          </div>
        )}

        <div className="relative z-20">
          <Navbar
            name={profile.name}
            logoUrl={profile.logo_url}
            showLogo={!showIntro}
          />

          <main>
            <HeroSection
              profile={profile}
              projects={projects}
              skills={skills}
              experience={experience}
              ready={heroReady}
            />
            <AboutSection profile={profile} />
            <SkillsSection skills={skills} />
            <ProjectsSection projects={projects} />
            <AwardsSection />
            <ExperienceSection items={experience} />
            <ContactSection profile={profile} />
          </main>
        </div>
      </div>
    </LayoutGroup>
  );
}
