export type ExperienceRole = {
  role: string;
  employer: string;
  context: string;
  /** Optional employer website, rendered as an external link. */
  employerUrl?: string;
  start: string;
  end: string;
  sortKey: string;
  bullets: string[];
};

/**
 * Six CV-sourced roles. Employer names, role titles and dates must not be
 * edited without owner approval; the verify-content script asserts the exact
 * strings below are present.
 */
export const experience: ExperienceRole[] = [
  {
    role: "Founding Healthcare Software Engineer & Healthcare Technology Lead",
    employer: "Atlanai AI",
    context: "Collaboration",
    employerUrl: "https://atlanai.net",
    start: "Oct 2026",
    end: "Present",
    sortKey: "2026-10",
    bullets: [
      "Lead healthcare-focused software engineering within Atlanai AI, translating clinical, biomedical and health informatics requirements into application specifications and implementation plans.",
      "Design healthcare-related backend services, REST APIs, clinical data workflows and database structures using Python, FastAPI, PostgreSQL and TypeScript.",
      "Establish technical review criteria for clinical data quality, secure information handling, software reliability and healthcare interoperability requirements.",
      "Develop healthcare-specific software evaluation and AI benchmarking approaches covering generated code, application functionality, technical compliance and maintainability.",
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
      "Designed and maintained clinical AI evaluation benchmarks covering medical reasoning, longitudinal patient records, multimodal clinical information and tool-using LLM workflows.",
      "Developed Python evaluation pipelines using PyTorch, Hugging Face Transformers, Pandas and SQL to execute model assessments, automate scoring and generate reproducible performance reports.",
      "Created structured evaluation rubrics, automated graders and LLM-as-a-judge workflows assessing clinical reasoning, instruction adherence and factual correctness against expert-reviewed criteria.",
      "Conducted systematic failure analysis of LLM-generated clinical outputs, categorising reasoning errors, hallucinations, data interpretation failures and tool-use inaccuracies.",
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
      "Built Python and Node.js REST endpoints to ingest structured clinical surveillance records and make them accessible to downstream application workflows.",
      "Developed SQL-backed ETL routines and quality checks for null values, duplicate entries and schema mismatches to keep datasets consistent for reporting and review.",
      "Implemented React dashboard components showing surveillance indicators and the status of data-processing activities.",
      "Containerised selected services with Docker and explored Kubernetes deployment patterns for clinical data services.",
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
      "Developed Python routines and SQL queries to clean and transform structured healthcare records for backend workflows.",
      "Contributed to API-based retrieval of healthcare information, connecting application requests with validated data outputs.",
      "Implemented automated checks for duplicate records, missing clinical fields and inconsistent data formats.",
      "Investigated SQL query failures and data-pipeline faults, documenting reproducible issues and fixes for continued maintenance.",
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
      "Prepared Python and R scripts and SQL queries to clean and summarise epidemiological datasets for surveillance reporting.",
      "Reviewed public-health data for missing values and inconsistent location or diagnostic fields to support dependable analysis.",
      "Assisted with DHIS2-compatible exports and documented data-field mapping discrepancies for correction.",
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
      "Reviewed electronic patient and laboratory records to identify duplicate, incomplete and inconsistent clinical data.",
      "Used introductory Python scripts and SQL queries for repeatable record cleaning and data reconciliation.",
      "Applied microbiology knowledge to flag inconsistent laboratory and diagnostic entries for team review.",
    ],
  },
];
