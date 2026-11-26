import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioApi } from "@/lib/api";
import { LogoMark } from "@/components/LogoMark";
import { ProjectsSection } from "@/components/ProjectsSection";

export default async function AllProjectsPage() {
  const [projects, profile] = await Promise.all([
    portfolioApi.getProjects(),
    portfolioApi.getProfile().catch(() => null),
  ]);

  return (
    <div className="min-h-screen bg-[#06080c] text-[#f8fafc] relative overflow-x-hidden">
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 10%, rgba(14, 165, 233, 0.16) 0%, rgba(6, 8, 12, 0.5) 55%, #06080c 100%)",
        }}
      />

      <header className="sticky top-0 z-40 bg-[#06080c]/85 backdrop-blur-xl border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark
              name={profile?.name || "Portfolio"}
              logoUrl={profile?.logo_url}
              size="sm"
            />
          </Link>
        </div>
      </header>

      <main className="relative z-10">
        <ProjectsSection projects={projects} limit={0} />
      </main>
    </div>
  );
}
