import type {
  Experience,
  MessagePayload,
  Profile,
  Project,
  Skill,
} from "@/types/portfolio";

const SERVER_API_URL = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000"
).replace(/\/$/, "");

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  // In the browser, route through the same-origin Next.js proxy (/api/backend/...)
  // so HTTPS sites never hit mixed-content or CORS errors when talking to the backend.
  const isBrowser = typeof window !== "undefined";
  const url = isBrowser
    ? `/api/backend${path.replace(/^\/api/, "")}`
    : `${SERVER_API_URL}${path}`;

  const res = await fetch(url, {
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
