export type ServiceIcon = "system" | "store" | "rocket" | "ai";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}

export interface Plan {
  id: "landing" | "sistema" | "a-medida";
  name: string;
  price: string;
  /** Only on plans with a monthly fee */
  maintenance?: string;
  description: string;
  cta: string;
  recommended?: boolean;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  problem: string;
  solution: string;
  outcome: string;
  url?: string;
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  employment: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null while ongoing */
  end: string | null;
  location: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  name: string;
  url: string;
  /** "YYYY-MM" */
  start: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Profile {
  name: string;
  headline: string;
  location: string;
  about: string[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
}

export interface Site {
  url: string;
  title: string;
  description: string;
  email: string;
  links: {
    linkedin: string;
    github: string;
    cv: string;
  };
}
