import type {
  Experience,
  ExperienceCreate,
  Message,
  Profile,
  ProfileUpdate,
  Project,
  ProjectCreate,
  Skill,
  SkillCreate,
  UploadResponse,
} from "@/types/portfolio";

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const headers: HeadersInit = isFormData
    ? { ...(options.headers || {}) }
    : { "Content-Type": "application/json", ...(options.headers || {}) };

  const res = await fetch(`/api/proxy${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (res.status === 401 && typeof window !== "undefined") {
    window.location.href = "/login";
    throw new ApiError("Session expired", 401);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data.detail || "Request failed", res.status);
  }
  return data as T;
}

export const api = {
  // Auth
  async login(username: string, password: string): Promise<void> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ApiError(data.detail || "Login failed", res.status);
    }
  },

  async logout(): Promise<void> {
    await fetch("/api/auth/logout", { method: "POST" });
  },

  // Profile
  getProfile: () => request<Profile>("/profile"),
  updateProfile: (payload: ProfileUpdate) =>
    request<Profile>("/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  // Projects
  getProjects: () => request<Project[]>("/projects?include_hidden=true"),
  createProject: (payload: ProjectCreate) =>
    request<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProject: (id: number, payload: Partial<ProjectCreate>) =>
    request<Project>(`/projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  reorderProjects: (items: { id: number; order: number }[]) =>
    request<Project[]>("/projects/reorder", {
      method: "PUT",
      body: JSON.stringify(items),
    }),
  deleteProject: (id: number) =>
    request<void>(`/projects/${id}`, { method: "DELETE" }),

  // Skills
  getSkills: () => request<Skill[]>("/skills"),
  createSkill: (payload: SkillCreate) =>
    request<Skill>("/skills", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateSkill: (id: number, payload: Partial<SkillCreate>) =>
    request<Skill>(`/skills/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteSkill: (id: number) =>
    request<void>(`/skills/${id}`, { method: "DELETE" }),

  // Experience
  getExperience: () => request<Experience[]>("/experience"),
  createExperience: (payload: ExperienceCreate) =>
    request<Experience>("/experience", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateExperience: (id: number, payload: Partial<ExperienceCreate>) =>
    request<Experience>(`/experience/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteExperience: (id: number) =>
    request<void>(`/experience/${id}`, { method: "DELETE" }),

  // Messages
  getMessages: () => request<Message[]>("/messages"),
  markMessageRead: (id: number, isRead = true) =>
    request<Message>(`/messages/${id}/read?is_read=${isRead}`, {
      method: "PATCH",
    }),
  deleteMessage: (id: number) =>
    request<void>(`/messages/${id}`, { method: "DELETE" }),

  // Uploads
  uploadFile: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return request<UploadResponse>("/upload", {
      method: "POST",
      body: formData,
    });
  },
};
