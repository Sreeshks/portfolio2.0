export interface Profile {
  id: number;
  name: string;
  role: string;
  tagline: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  resume_url: string;
  avatar_url: string;
  logo_url: string;
  github: string;
  linkedin: string;
  instagram: string;
  twitter: string;
}

export type ProfileUpdate = Omit<Profile, "id">;

export interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  image_url: string;
  live_url: string;
  github_url: string;
  featured: boolean;
  is_hidden?: boolean;
  order: number;
}

export type ProjectCreate = Omit<Project, "id">;

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: number;
  order: number;
}

export type SkillCreate = Omit<Skill, "id">;

export interface Experience {
  id: number;
  company: string;
  role: string;
  start_date: string;
  end_date: string;
  description: string;
  order: number;
}

export type ExperienceCreate = Omit<Experience, "id">;

export interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
  is_read: boolean;
}

export interface UploadResponse {
  url: string;
  filename: string;
  content_type: string;
}
