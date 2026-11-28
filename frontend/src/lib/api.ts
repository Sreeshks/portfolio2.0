import type {
  Experience,
  MessagePayload,
  Profile,
  Project,
  Skill,
} from "@/types/portfolio";

function normalizeBaseUrl(raw: string | undefined): string {
  const trimmed = (raw || "").trim().replace(/\/$/, "");
  if (!trimmed) return "http://localhost:8000";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (
    trimmed.startsWith("localhost") ||
    trimmed.startsWith("127.0.0.1") ||
    trimmed.endsWith(".sslip.io")
  ) {
    return `http://${trimmed}`;
  }
  return `https://${trimmed}`;
}

const PUBLIC_API_URL = normalizeBaseUrl(process.env.NEXT_PUBLIC_API_URL);

const SERVER_API_URL = normalizeBaseUrl(
  process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL
);

function resolveUrl(path: string): string {
  if (typeof window === "undefined") {
    return `${SERVER_API_URL}${path}`;
  }
  // If the page is HTTPS and the configured API URL is plain HTTP (non-localhost),
  // browsers block it as mixed-content — route via Next.js same-origin proxy instead.
  const isHttpsPage = window.location.protocol === "https:";
  const isHttpApi = PUBLIC_API_URL.startsWith("http://");
  if (isHttpsPage && isHttpApi) {
    return `/api/backend${path.replace(/^\/api/, "")}`;
  }
  return `${PUBLIC_API_URL}${path}`;
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(resolveUrl(path), {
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
