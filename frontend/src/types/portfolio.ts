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

export interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  image_url: string;
  live_url: string;
  github_url: string;
  featured: boolean;
  order: number;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: number;
  order: number;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  start_date: string;
  end_date: string;
  description: string;
  order: number;
}

export interface MessagePayload {
  name: string;
  email: string;
  message: string;
}
