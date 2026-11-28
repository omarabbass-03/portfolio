export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'x' | 'email' | 'website';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  subtitle?: string;
  description: string;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period?: string;
  location?: string;
  highlights: string[];
}

export interface Degree {
  degree: string;
  school: string;
  period: string;
  location?: string;
}

export interface Course {
  title: string;
  provider: string;
  period?: string;
  details?: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  resumeUrl?: string;
  about: string[];
  languages: string[];
  socials: SocialLink[];
}

export interface GitHubConfig {
  username: string;
  /** Add this topic to a repo on GitHub to hide it from the portfolio. */
  hideTopic: string;
}

export interface PortfolioData {
  profile: Profile;
  github: GitHubConfig;
  skills: SkillGroup[];
  /** Hand-written projects. Public GitHub repos are added automatically after these. */
  projects: Project[];
  experience: Experience[];
  education: Degree[];
  courses: Course[];
}
