import type { SkillLink } from "@/content/skills";

export type ExperienceRole = {
  role: string;
  employer: string;
  /** Optional employer website, rendered as an external link. */
  employerUrl?: string;
  context: string;
  start: string;
  end: string;
  sortKey: string;
  /** Action-oriented responsibility bullets, verbatim from the final CV. */
  bullets: string[];
  /** Related reading links rendered after the role. */
  related: SkillLink[];
};

/** Experience page copy. */
export const experiencePage = {
  h1: "Professional experience",
  introduction:
    "I have built healthcare software as a backend developer, a clinical systems developer, an evaluation specialist and now a founding software engineer leading healthcare technology work. The roles below follow the titles and dates in my CV. Each description covers responsibilities carried out in employment; my portfolio projects are documented separately.",
  backLabel: "Back to Home",
} as const;

/**
 * Six CV-sourced roles. Employer names, role titles, dates and bullets are
 * taken verbatim from the final CV; the verify-content script asserts the
 * exact titles and dates below are present.
 */
export const experience: ExperienceRole[] = [
  {
    role: "Founding Software Engineer & Healthcare Technology Lead",
    employer: "Atlanai AI",
    employerUrl: "https://atlanai.net",
    context: "Collaboration",
    start: "Oct 2026",
    end: "Present",
    sortKey: "2026-10",
    bullets: [
      "Lead software engineering direction for healthcare-oriented applications, converting biomedical and healthcare workflow requirements into technical specifications, user stories, service interfaces and implementation priorities.",
      "Design Python/FastAPI endpoints, PostgreSQL-backed application structures, validation layers and TypeScript-compatible API contracts to connect healthcare features across frontend and backend components.",
      "Collaborate with platform developers on healthcare application architecture, reviewing integration points, endpoint behaviour, maintainability and implementation trade-offs.",
      "Define engineering acceptance criteria for authentication and access boundaries, interoperability, error handling, auditability and automated verification of software changes.",
      "Review AI-assisted healthcare software implementations against functional specifications, code behaviour, regression checks and test evidence before recommending integration.",
    ],
    related: [
      { label: "Software Engineering & Architecture", href: "/skills/software-engineering-architecture/" },
      { label: "Backend Engineering & APIs", href: "/skills/engineering-apis/" },
      { label: "Selected projects", href: "/projects/" },
    ],
  },
  {
    role: "Healthcare AI Evaluation & Clinical Benchmark Development Specialist",
    employer: "GenMD",
    context: "Remote | Contract",
    start: "Jan 2026",
    end: "Oct 2026",
    sortKey: "2026-01",
    bullets: [
      "Developed Python-based evaluation tooling for clinical AI systems, integrating dataset loading, model execution, scoring routines and reproducible technical reports.",
      "Designed executable benchmark cases for medical reasoning, longitudinal records, multimodal inputs and tool-using AI workflows, specifying inputs, expected behaviour and assessment logic.",
      "Implemented scoring functions, automated graders and structured evaluation rubrics, supporting consistent comparison between model outputs and expert-reviewed criteria.",
      "Investigated software and model failure modes, including incorrect outputs, malformed tool calls and inconsistent handling of healthcare information, and documented actionable defects for engineering review.",
      "Collaborated with clinical reviewers and AI engineering teams to refine benchmark specifications, evaluation scripts, integration assumptions and technical documentation.",
    ],
    related: [
      { label: "AI Evaluation Tooling", href: "/skills/ai-evaluation/" },
      { label: "Software Quality, Security & Deployment", href: "/skills/security-delivery/" },
    ],
  },
  {
    role: "Clinical Software & Data Systems Developer",
    employer: "ivolve Care and Support",
    context: "Colchester, United Kingdom | Part-Time",
    start: "Oct 2024",
    end: "Dec 2025",
    sortKey: "2024-10",
    bullets: [
      "Developed Python and Node.js REST endpoints for healthcare application workflows, integrating structured clinical surveillance records with downstream services.",
      "Implemented SQL-backed data access, request validation and backend processing logic to enforce field requirements, reject malformed inputs and improve service reliability.",
      "Built React interface components connected to backend endpoints, providing healthcare staff with application views of surveillance records and processing states.",
      "Containerised selected application services using Docker, documented integration-test cases and evaluated deployment considerations; Kubernetes work remained exploratory.",
    ],
    related: [
      { label: "Backend Engineering & APIs", href: "/skills/engineering-apis/" },
      { label: "Full-Stack Frontend Development", href: "/skills/frontend-interaction/" },
      { label: "Databases & Application Integration", href: "/skills/databases-integration/" },
    ],
  },
  {
    role: "Junior Backend Developer, Healthcare Data Systems",
    employer: "Reliance Health",
    context: "Remote, Nigeria",
    start: "Jul 2023",
    end: "Sep 2024",
    sortKey: "2023-07",
    bullets: [
      "Implemented Python backend routines and SQL queries for healthcare record processing, retrieval and consistent application-level representation.",
      "Contributed to API data-access functions with input validation, predictable error responses and handling for incomplete or inconsistent records.",
      "Debugged database queries and backend processing defects, tracing failures to reproducible cases and documenting corrections for maintainers.",
      "Added reusable checks for identifiers, record formats and duplicate inputs to strengthen the reliability of healthcare application services.",
    ],
    related: [
      { label: "Backend Engineering & APIs", href: "/skills/engineering-apis/" },
      { label: "Databases & Application Integration", href: "/skills/databases-integration/" },
    ],
  },
  {
    role: "Data Analytics and Health Systems Intern",
    employer: "eHealth Africa",
    context: "Abuja, Nigeria",
    start: "Jun 2022",
    end: "May 2023",
    sortKey: "2022-06",
    bullets: [
      "Wrote introductory Python, R and SQL routines supporting healthcare information systems and surveillance reporting workflows.",
      "Assisted with structured field mapping and DHIS2-compatible exports, identifying integration issues in geographic, diagnostic and required fields.",
      "Worked with GIS and software colleagues to troubleshoot synchronisation issues and document technical problems affecting field-reporting systems.",
    ],
    related: [
      { label: "Databases & Application Integration", href: "/skills/databases-integration/" },
      { label: "Healthcare Technology & Interoperability", href: "/skills/healthcare-systems/" },
    ],
  },
  {
    role: "Medical Data and EHR Intern",
    employer: "Helium Health",
    context: "Remote, Nigeria",
    start: "Sep 2021",
    end: "Dec 2021",
    sortKey: "2021-09",
    bullets: [
      "Supported electronic health record and laboratory software workflows by identifying incomplete, inconsistent and duplicate records for review.",
      "Used introductory Python scripts and SQL queries to support repeatable checks and report application-data issues to the technical team.",
    ],
    related: [
      { label: "Healthcare Technology & Interoperability", href: "/skills/healthcare-systems/" },
    ],
  },
];
