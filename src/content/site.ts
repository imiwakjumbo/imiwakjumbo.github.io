export const site = {
  name: "Imiwak Jumbo",
  title: "Software & AI Engineering | Healthcare Technology | Healthcare Data Analytics",
  location: "Colchester, United Kingdom",
  url: "https://imiwakjumbo.github.io",
  description:
    "Imiwak Jumbo is a healthcare software engineer in Colchester, UK, building reliable APIs, clinical data quality, FHIR interoperability and analytics systems.",
  email: "imiwakjumbo.tech@gmail.com",
  social: {
    github: "https://github.com/imiwakjumbo",
    linkedin: "https://www.linkedin.com/in/imiwak-jumbo",
  },
  footerNote:
    "Healthcare software engineering, clinical data quality and AI evaluation. Built with Next.js, TypeScript and Tailwind CSS.",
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
