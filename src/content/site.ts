export const site = {
  name: "Imiwak Jumbo",
  /** Professional identity, software engineering first. */
  title: "Software & AI Engineer",
  location: "Colchester, United Kingdom",
  url: "https://imiwakjumbo.github.io",
  description:
    "I build reliable APIs, data platforms, full-stack applications and AI evaluation systems, with deep experience in healthcare technology.",
  email: "imiwakjumbo.tech@gmail.com",
  social: {
    github: "https://github.com/imiwakjumbo",
    linkedin: "https://www.linkedin.com/in/imiwak-jumbo",
  },
  /** Shared labels, transcribed verbatim from the copy master. */
  footerText:
    "I build software, data systems and AI evaluation workflows with particular experience in healthcare technology. Explore my projects or reach out to discuss engineering work.",
  locationLabel: "Colchester, United Kingdom · Engineering Portfolio",
  copyright: "© 2026 Imiwak Jumbo. Built with Next.js, TypeScript and Tailwind CSS.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description: string;
};

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about/", description: "Professional profile and career story" },
  { label: "Expertise", href: "/skills/", description: "Engineering, data and healthcare technology skills" },
  { label: "Experience", href: "/experience/", description: "Professional roles and progression" },
  { label: "Projects", href: "/projects/", description: "Engineering projects and case studies" },
  { label: "Education", href: "/education/", description: "Academic awards and certifications" },
  { label: "Publications", href: "/publications/", description: "Research and technical publications" },
  { label: "Contact", href: "/contact/", description: "Email and professional links" },
];
