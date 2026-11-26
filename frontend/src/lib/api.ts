import type {
  Experience,
  MessagePayload,
  Profile,
  Project,
  Skill,
} from "@/types/portfolio";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: "no-store",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `API error (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const portfolioApi = {
  getProfile: () => fetchJson<Profile>("/api/profile"),
  getProjects: () => fetchJson<Project[]>("/api/projects"),
  getProject: (id: number | string) => fetchJson<Project>(`/api/projects/${id}`),
  getSkills: () => fetchJson<Skill[]>("/api/skills"),
  getExperience: () => fetchJson<Experience[]>("/api/experience"),
  sendMessage: (payload: MessagePayload) =>
    fetchJson<{ id: number }>("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
};
