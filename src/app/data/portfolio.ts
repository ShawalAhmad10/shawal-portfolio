import { Github, Linkedin, Mail } from "lucide-react";
import type { PortfolioData } from "@/types";

export const portfolioData: PortfolioData = {
  name: "Shawal Ahmad",
  role: "Frontend Developer",
  headline: "Frontend Developer and BS Computer Science student at FAST NUCES",
  intro:
    "I am a Computer Science student focused on building modern web applications using Next.js, TypeScript, Tailwind CSS, and JavaScript. I am currently working on portfolio-ready projects and exploring AI-enabled web applications.",
  location: "Faisalabad, Pakistan",
  email: "shawalahmad97@gmail.com",
  universityEmail: "f223303@cfd.nu.edu.pk",
  phone: "+92 340 828 0280",
  about:
    "I build polished frontend experiences with a strong focus on clean structure, modern UI systems, and premium presentation. My current work sits at the intersection of product-style web development and AI-enabled interfaces, where I translate ideas into responsive, well-organized applications that feel intentional and recruiter-ready.",
  interests: ["E-Gaming", "Weight Training", "Watching Documentaries"],
  navItems: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { value: "05+", label: "Portfolio Projects" },
    { value: "2022–2026", label: "BSCS Journey" },
    { value: "Frontend", label: "Primary Focus" },
    { value: "FAST NUCES", label: "University" },
  ],
  skillGroups: [
    {
      title: "Programming Languages",
      items: [
        "C++",
        "Python",
        "SQL (MySQL/PostgreSQL)",
        "NoSQL",
        "JavaScript (ES6+)",
        "TypeScript",
      ],
    },
    {
      title: "Frameworks & Libraries",
      items: [
        "React 19",
        "Next.js",
        "TensorFlow",
        "PyTorch",
        "LangChain",
        "Tailwind CSS",
      ],
    },
    {
      title: "Cloud & DevOps",
      items: ["AWS", "Docker", "Git/GitHub", "Vite"],
    },
  ],
  projects: [
    {
      title: "MedSenseAI – AI-Powered Smart Pharmacy",
      category: "Final Year Project",
      status: "In Progress",
      description:
        "A smart pharmacy platform focused on structured documentation, modular web planning, and frontend implementation using modern web technologies.",
      highlights: [
        "Prepared complete FYP-1 documentation including SRS, system architecture, DFDs, and Class Diagrams.",
        "Currently developing the web interface using Next.js and Tailwind CSS.",
        "Planned core modules and CRUD-based functionality for the next development phase.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "System Design"],
    },
    {
      title: "AI Resume Analyzer",
      category: "Frontend Prototype",
      status: "Prototype",
      description:
        "A clean ATS-style resume analysis interface designed around upload flow, responsive layouts, and reusable component patterns.",
      highlights: [
        "Developed the prototype using Next.js and TypeScript.",
        "Focused on resume upload flow and ATS-style feedback screens.",
        "Structured the project for future AI integration with reusable frontend components.",
      ],
      stack: ["Next.js", "TypeScript", "Responsive UI", "Component Design"],
    },
    {
      title: "Modern Developer Portfolio",
      category: "Personal Branding",
      status: "Completed",
      description:
        "A refined personal portfolio crafted to showcase skills, projects, and contact information with premium presentation.",
      highlights: [
        "Built a responsive personal portfolio website.",
        "Focused on strong visual hierarchy and modern layout structure.",
        "Emphasized polished presentation for personal branding.",
      ],
      stack: ["Next.js", "Tailwind CSS", "Framer Motion", "UI Design"],
    },
    {
      title: "Business Analytics Dashboard",
      category: "Admin Dashboard",
      status: "Frontend Ready",
      description:
        "An admin-oriented dashboard experience for KPI presentation, trends, and summary insights with reusable sections for future data integration.",
      highlights: [
        "Designed an admin-focused dashboard interface.",
        "Created chart-ready sections and reusable UI components.",
        "Built the layout for future data and analytics integration.",
      ],
      stack: ["Next.js", "TypeScript", "Dashboard UI", "Reusable Components"],
    },
    {
      title: "AI SaaS Dashboard",
      category: "SaaS Interface",
      status: "Framework Built",
      description:
        "A scalable SaaS dashboard shell designed for organized layout systems, authentication-ready structure, and future expansion.",
      highlights: [
        "Developed a scalable SaaS dashboard framework.",
        "Used authentication-ready layout and sidebar navigation structure.",
        "Focused on frontend architecture and reusable design patterns.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "SaaS UI"],
    },
  ],
  education: [
    {
      institution: "FAST NUCES",
      degree: "Bachelors in Computer Science",
      duration: "2022–2026",
    },
    {
    institution: "Punjab College",
    degree: "F.Sc. Pre-Medical",
    duration: "2019–2022"
    },
  ],
  activities: [
    {
      title: "Security Team",
      organization: "FAST NUCES Chiniot-Faisalabad",
    },
    {
      title: "Event Management",
      organization: "FAST NUCES Chiniot-Faisalabad",
    },
  ],
  socials: {
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/shawalahmad97",
      icon: Linkedin,
    },
    github: {
      label: "GitHub",
      href: "https://github.com/ShawalAhmad10",
      icon: Github,
    },
    email: {
      label: "Email",
      href: "mailto:shawalahmad97@gmail.com",
      icon: Mail,
    },
  },
};