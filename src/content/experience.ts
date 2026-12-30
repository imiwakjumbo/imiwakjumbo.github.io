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
  /** First-person role description, transcribed verbatim from the copy master. */
  summary: string;
  /** Related reading links rendered after the role. */
  related: SkillLink[];
};

/** Experience page copy, transcribed verbatim from the copy master. */
export const experiencePage = {
  h1: "Professional experience",
  introduction:
    "I have worked across clinical records, healthcare data preparation, backend development and AI evaluation. The roles below follow the chronology and titles in my CV. I distinguish responsibilities carried out in employment from independently documented portfolio projects.",
  backLabel: "Back to Home",
} as const;

/**
 * Six CV-sourced roles. Employer names, role titles and dates must not be
 * edited without owner approval; the verify-content script asserts the exact
 * strings below are present.
 */
export const experience: ExperienceRole[] = [
  {
    role: "Founding Healthcare Software Engineer & Healthcare Technology Lead",
    employer: "Atlanai AI",
    employerUrl: "https://atlanai.net",
    context: "Collaboration",
    start: "Oct 2026",
    end: "Present",
    sortKey: "2026-10",
    summary:
      "I lead healthcare-focused software engineering within Atlanai AI, translating clinical, biomedical and health informatics requirements into application specifications and implementation plans. I design backend services, REST API contracts, clinical data workflows and PostgreSQL structures using Python, FastAPI and TypeScript. I also establish criteria for data quality, secure handling, reliability and software evaluation in collaboration with broader platform development.",
    related: [
      { label: "Technical expertise", href: "/skills/" },
      { label: "Projects", href: "/projects/" },
    ],
  },
  {
    role: "Healthcare AI Evaluation & Clinical Benchmark Development Specialist",
    employer: "GenMD",
    context: "Remote | Contract",
    start: "Jan 2026",
    end: "Oct 2026",
    sortKey: "2026-01",
    summary:
      "I designed and maintained clinical AI evaluation benchmarks covering medical reasoning, longitudinal records, multimodal information and tool-using model workflows. I developed Python evaluation pipelines using PyTorch, Hugging Face Transformers, Pandas and SQL, and I used structured rubrics, automated graders and failure analysis to investigate correctness, hallucinations and tool-use errors. I documented findings to support benchmark refinement and technical review.",
    related: [{ label: "AI and machine learning evaluation", href: "/skills/ai-evaluation/" }],
  },
  {
    role: "Clinical Software & Data Systems Developer",
    employer: "ivolve Care and Support",
    context: "Colchester, United Kingdom | Part-Time",
    start: "Oct 2024",
    end: "Dec 2025",
    sortKey: "2024-10",
    summary:
      "I built Python and Node.js REST endpoints to ingest structured clinical surveillance records. I developed SQL-backed transformations and validation checks for null values, duplicates and schema mismatches, and I contributed React dashboard components that made processing status and surveillance indicators visible. I used Docker for selected service environments and explored Kubernetes deployment patterns.",
    related: [
      { label: "Engineering and APIs", href: "/skills/engineering-apis/" },
      { label: "Frontend and interaction", href: "/skills/frontend-interaction/" },
    ],
  },
  {
    role: "Junior Backend Developer, Healthcare Data Systems",
    employer: "Reliance Health",
    context: "Remote, Nigeria",
    start: "Jul 2023",
    end: "Sep 2024",
    sortKey: "2023-07",
    summary:
      "I developed Python routines and SQL queries for preparing healthcare records and contributed to API-based retrieval of validated data. I supported structured error handling and checks for duplicates, missing fields and inconsistent formats. I investigated query and pipeline problems, documenting reproducible issues and fixes for maintenance work.",
    related: [
      { label: "Engineering and APIs", href: "/skills/engineering-apis/" },
      { label: "Data engineering and analytics", href: "/skills/data-analytics/" },
    ],
  },
  {
    role: "Data Analytics and Health Systems Intern",
    employer: "eHealth Africa",
    context: "Abuja, Nigeria",
    start: "Jun 2022",
    end: "May 2023",
    sortKey: "2022-06",
    summary:
      "I prepared Python and R scripts and SQL queries to clean and summarize epidemiological datasets for surveillance reporting. I reviewed missing values and inconsistent diagnostic or location fields, assisted with DHIS2-compatible exports and documented mapping discrepancies while collaborating with GIS and software teams.",
    related: [
      { label: "Data engineering and analytics", href: "/skills/data-analytics/" },
      { label: "Healthcare systems", href: "/skills/healthcare-systems/" },
    ],
  },
  {
    role: "Medical Data and EHR Intern",
    employer: "Helium Health",
    context: "Remote, Nigeria",
    start: "Sep 2021",
    end: "Dec 2021",
    sortKey: "2021-09",
    summary:
      "I reviewed electronic patient and laboratory records for incomplete, inconsistent or duplicated entries. I used introductory Python scripts and SQL queries for repeatable cleaning and reconciliation, drawing on microbiology knowledge to flag laboratory and diagnostic inconsistencies for review.",
    related: [{ label: "Healthcare systems", href: "/skills/healthcare-systems/" }],
  },
];
