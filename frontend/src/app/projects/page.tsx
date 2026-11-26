import React from "react";
import { portfolioApi } from "@/lib/api";
import { ProjectsIndexClient } from "@/components/ProjectsIndexClient";

export default async function AllProjectsPage() {
  const [projects, profile] = await Promise.all([
    portfolioApi.getProjects(),
    portfolioApi.getProfile().catch(() => null),
  ]);

  return <ProjectsIndexClient projects={projects} profile={profile} />;
}
