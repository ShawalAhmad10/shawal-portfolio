import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  duration: string;
};

export type ActivityItem = {
  title: string;
  organization: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type PortfolioData = {
  name: string;
  role: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  universityEmail: string;
  phone: string;
  about: string;
  interests: string[];
  navItems: NavItem[];
  stats: Stat[];
  skillGroups: SkillGroup[];
  projects: Project[];
  education: EducationItem[];
  activities: ActivityItem[];
  socials: {
    linkedin: SocialLink;
    github: SocialLink;
    email: SocialLink;
  };
};