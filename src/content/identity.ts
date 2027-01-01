/**
 * Canonical professional identity (owner decision, January 2027).
 *
 * Every route, metadata field and component reads its positioning from this
 * object so the headline, role badges and prose cannot drift apart. The
 * final CV is the factual authority; "HealthTech" is always expanded to
 * "healthcare technology" in prose. British spelling throughout.
 */
export const professionalIdentity = {
  displayName: "Imiwak Jumbo",
  /** Exact headline, used wherever the primary professional title appears. */
  headline: "Software Engineer | Full-Stack Developer | HealthTech Engineer",
  /** Prose form of the title for sentences and metadata descriptions. */
  proseTitle: "Software Engineer and Full-Stack Developer specialising in healthcare technology",
  /** Hero role badges, in order (uppercase for visual design only). */
  headlineRoles: ["SOFTWARE ENGINEER", "FULL-STACK DEVELOPER", "HEALTHTECH ENGINEER"],
  /** Homepage hero introduction. */
  heroIntro:
    "I design, build and test full-stack software applications for healthcare technology, combining modern frontend development, backend engineering, secure APIs, database integration and reliable system architecture.",
  /** Short descriptor for previews and summaries. */
  shortDescriptor:
    "Building reliable healthcare software through practical programming, full-stack engineering and a foundation in computer engineering and biomedical sciences.",
  /** Expanded About narrative. */
  aboutParagraphs: [
    "Software Engineer and Full-Stack Developer specialising in healthcare technology, with a multidisciplinary academic foundation in Computer Engineering, Bioinformatics and Microbiology. I combine hands-on programming and software development experience with an understanding of biomedical concepts, healthcare operations and clinical workflows to design, build and maintain applications for healthcare environments.",
    "I work across the software development lifecycle, from requirements and system architecture to frontend and backend implementation, REST API development, relational databases, application integration, automated testing, security controls and deployment. I develop understandable interfaces and maintainable services that support clinical and operational workflows, reliable record handling and interoperability between healthcare applications.",
    "I approach healthcare technology as an engineering discipline: defining software requirements, writing and reviewing code, validating application behaviour, managing integration boundaries, investigating defects and documenting what has actually been implemented and tested. Biomedical knowledge informs the problems being solved; software engineering remains my primary professional identity.",
  ] as string[],
  /** Metadata description (site and social previews). */
  metaDescription:
    "Software Engineer | Full-Stack Developer | HealthTech Engineer. I design, build and test full-stack software applications for healthcare technology: React and Next.js frontends, Python and FastAPI services, secure APIs and PostgreSQL databases.",
  /** Activities listed under "What I engineer" on the About page. */
  engineeringActivities: [
    "Frontend components in React, Next.js and TypeScript",
    "Backend services and REST APIs in Python, FastAPI and Node.js",
    "Request validation, error handling and authentication boundaries",
    "PostgreSQL schemas, constraints, transactions and migrations",
    "Automated test suites with pytest, Jest and Playwright",
    "Healthcare integrations, including bounded FHIR R4 exports and DHIS2-compatible mapping",
    "CI workflows and containerised local environments",
  ] as string[],
} as const;

/** Progression narrative for the About page (factual, from the final CV). */
export const careerProgression = [
  {
    period: "2021",
    text: "Early exposure to electronic health record and laboratory software workflows as a Medical Data and EHR Intern at Helium Health.",
  },
  {
    period: "2022 to 2023",
    text: "Introductory Python, R and SQL work on health information systems and DHIS2-compatible exports as a Data Analytics and Health Systems Intern at eHealth Africa.",
  },
  {
    period: "2023 to 2024",
    text: "Junior backend development on healthcare record processing and API data access at Reliance Health.",
  },
  {
    period: "2024 to 2025",
    text: "Clinical software development at ivolve Care and Support: Python and Node.js endpoints, SQL-backed data access, React interface components and containerised services.",
  },
  {
    period: "2026",
    text: "Python evaluation tooling and executable benchmarks for clinical AI systems at GenMD, applying software verification and failure analysis to AI outputs.",
  },
  {
    period: "2026 onwards",
    text: "Healthcare application engineering direction at Atlanai AI, covering architecture, API contracts, integration, security and testing criteria.",
  },
] as const;
