export const siteConfig = {
  name: "Miran",
  fullName: "Muhammad Miran",
  title: "Muhammad Miran — AI Engineer & Security Researcher",
  description:
    "Muhammad Miran (miransec) builds secure AI systems — RAG, agents, FastAPI/PostgreSQL backends with database-enforced tenant isolation — and researches application and WordPress plugin vulnerabilities. 2,400+ passing tests across three shipped systems. Open to remote work.",
  url: "https://muhammadmiran.com",
  domain: "muhammadmiran.com",
  locale: "en_US",
  brandPath: "~/miran",
  tagline: "AI engineer building secure, intelligent systems.",
  summary:
    "I build AI systems where models work inside reliable backend, retrieval, authorization, and security boundaries — and I research the vulnerabilities that break those boundaries.",
  currently: "AI engineering × cybersecurity — secure AI systems + lab-verified vulnerability research",
  availability:
    "Open to remote AI Engineer / Security Researcher roles and contract work — based in Quetta, Pakistan (UTC+5), working worldwide.",
  aboutBlurb:
    "My work is centered on retrieval, grounded generation, controlled actions, evaluation, multi-tenant backend systems, and infrastructure that makes AI behavior easier to test and trust. Alongside building, I do protection-first vulnerability research: WordPress plugin flaws verified in my own local lab, and access-control, auth, and AI-agent security issues reported privately to owners with exact evidence and a concrete fix.",
  statusLine: "> open to remote roles + contract work",
  github: {
    label: "GitHub",
    href: "https://github.com/miransec",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/miransec/",
    placeholder: false,
  },
  email: {
    label: "Email",
    address: "contact@muhammadmiran.com",
    href: "mailto:contact@muhammadmiran.com",
  },
  resume: {
    path: "/resume.pdf",
    available: false,
  },
  profileImage: {
    path: "/profile.jpg",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/projects", label: "work" },
  { href: "/#security", label: "security" },
  { href: "/about", label: "about" },
  { href: "/writing", label: "writing" },
  { href: "/contact", label: "contact" },
] as const;
