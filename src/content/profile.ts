import { professionalIdentity } from "@/content/identity";

export const profile = {
  /** Hero display name, uppercase by owner decision (2026-12-31 follow-up). */
  heroName: "IMIWAK JUMBO",
  /** Professional headline, read from the canonical identity constant. */
  headline: professionalIdentity.headline,
  /** Role badges displayed in the hero, in the canonical order. */
  heroRoles: [...professionalIdentity.headlineRoles],
  location: "Colchester, United Kingdom",
  /** Hero introductory paragraph, read from the canonical identity constant. */
  heroLede: professionalIdentity.heroIntro,
  /** Label above the hero Core Stack badges (31 December 2026 instruction). */
  heroCoreStackLabel: "CORE STACK",
  /** Home About preview heading. */
  aboutHeading: "Software engineered to be trusted",
  /** Home About preview introductory statement. */
  aboutIntro:
    "I am a software engineer and full-stack developer building healthcare technology applications: frontend interfaces, backend services, secure APIs and PostgreSQL-backed persistence.",
  /** Home About preview supporting paragraph. */
  aboutParagraph: professionalIdentity.shortDescriptor,
  /** Home preview copy. */
  home: {
    aboutCta: "Read my approach",
    aboutEyebrow: "ABOUT",
    expertiseEyebrow: "EXPERTISE",
    expertiseHeading: "Software engineering expertise",
    expertiseBody:
      "My expertise is organised around the disciplines used to build healthcare software: architecture, full-stack frontend development, backend APIs, databases and integration, healthcare interoperability, and quality, security and deployment. Each category explains every capability through its engineering purpose and the evidence behind it.",
    expertiseCta: "Explore technical expertise",
    projectsEyebrow: "SELECTED PROJECTS",
    projectsHeading: "Selected software engineering projects",
    projectsBody:
      "Three healthcare software applications, each presented as an engineering case study: the problem, the functional scope, the architecture, my contribution, the tests and the limits. Every reading page ends at its public source repository.",
    projectsCta: "View all projects",
    experienceEyebrow: "EXPERIENCE",
    experienceHeading: "From healthcare systems intern to healthcare software lead",
    experienceBody:
      "I have progressed from electronic health record and health information internships through junior backend development and clinical software development to healthcare application engineering direction. The roles below follow the titles and dates in my CV.",
    experienceCta: "Explore experience",
    educationHeading: "Education",
    educationBody:
      "An M.Sc. in Computer Engineering applied to healthcare software, with a PGD in Bioinformatics and a B.Sc. in Microbiology informing the requirements, laboratory information and interoperability constraints of the systems I build.",
    educationCta: "View education and certifications",
    contactHeading: "Let's discuss software engineering",
    contactBody:
      "I welcome conversations about software engineering, full-stack application development and healthcare technology, especially where reliability and traceable evidence matter.",
    contactCta: "Email me",
  },
} as const;
