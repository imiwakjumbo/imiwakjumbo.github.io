export const site = {
  name: "Imiwak Jumbo",
  /** Professional identity, software engineering first. */
  title: "Software Engineer | Full-Stack Developer | HealthTech Engineer",
  location: "Colchester, United Kingdom",
  url: "https://imiwakjumbo.github.io",
  description:
    "Software Engineer | Full-Stack Developer | HealthTech Engineer. I design, build and test full-stack software applications for healthcare technology: React and Next.js frontends, Python and FastAPI services, secure APIs and PostgreSQL databases.",
  email: "imiwakjumbo.tech@gmail.com",
  social: {
    github: "https://github.com/imiwakjumbo",
    linkedin: "https://www.linkedin.com/in/imiwak-jumbo",
  },
  footerText:
    "I am a software engineer and full-stack developer building healthcare technology applications. Explore my software projects or get in touch to discuss engineering work.",
  locationLabel: "Colchester, United Kingdom · Software Engineering Portfolio",
  copyright: "© 2026 Imiwak Jumbo. Built with Next.js, TypeScript and Tailwind CSS.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description: string;
};

/** Header navigation (six primary destinations). */
export const primaryNav: NavItem[] = [
  { label: "About", href: "/about/", description: "Professional profile and engineering approach" },
  {
    label: "Expertise",
    href: "/skills/",
    description: "Software engineering, full-stack and healthcare technology skills",
  },
  { label: "Experience", href: "/experience/", description: "Professional roles and progression" },
  { label: "Projects", href: "/projects/", description: "Software engineering projects and case studies" },
  { label: "Education", href: "/education/", description: "Academic awards and certifications" },
  { label: "Contact", href: "/contact/", description: "Email and professional links" },
];

/**
 * Footer-only navigation. Publications is retained as a neutral placeholder
 * route and deliberately kept out of the header navigation and homepage.
 */
export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: "Publications", href: "/publications/", description: "Publications placeholder" },
];
