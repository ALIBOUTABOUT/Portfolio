// Project Types
export interface Project {
  id: string;
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  overview: string;
  technologies: Technology[];
  features: string[];
  screenshots: Screenshot[];
  demoUrl?: string;
  githubUrl?: string;
  category: 'mobile' | 'web' | 'fullstack';
  featured: boolean;
}

export interface Technology {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'database' | 'tools' | 'cloud';
  icon?: string;
}

export interface Screenshot {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

// Skill Types
export interface Skill {
  name: string;
  icon: JSX.Element;
  description: string;
  category: 'frontend' | 'backend' | 'mobile' | 'database' | 'tools';
  proficiency?: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

// Contact Types
export interface ContactInfo {
  icon: JSX.Element;
  title: string;
  value: string;
  link: string;
}

export interface SocialLink {
  icon: JSX.Element;
  link: string;
  label: string;
}

// Stat Types
export interface Stat {
  number: string;
  label: string;
}

// Theme Types
export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}
