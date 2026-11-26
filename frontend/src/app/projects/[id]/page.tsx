import React from "react";
import { notFound } from "next/navigation";
import { portfolioApi } from "@/lib/api";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";

export default async function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  try {
    const [project, allProjects, profile] = await Promise.all([
      portfolioApi.getProject(params.id),
      portfolioApi.getProjects(),
      portfolioApi.getProfile().catch(() => null),
    ]);

    return (
      <ProjectDetailClient
        project={project}
        allProjects={allProjects}
        profile={profile}
      />
    );
  } catch {
    notFound();
  }
}
