export type SkillLevel = "core" | "developing";

export type SkillItem = {
  name: string;
  level: SkillLevel;
  /** Optional qualifier that keeps the claim at the level stated in the CV. */
  qualifier?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
};

/**
 * Six capability categories sourced from the CV technical skills section.
 * Nothing here upgrades a developing skill into an established specialty.
 */
export const skills: SkillCategory[] = [
  {
    id: "engineering-apis",
    title: "Engineering and APIs",
    summary:
      "System architecture, modular API design and reproducible engineering practice for healthcare data services.",
    items: [
      { name: "Python", level: "core" },
      { name: "Java", level: "core" },
      { name: "JavaScript", level: "core" },
      { name: "TypeScript", level: "core" },
      { name: "REST", level: "core" },
      { name: "FastAPI", level: "core" },
      { name: "Pydantic", level: "core" },
      { name: "Node.js", level: "core" },
      { name: "Express.js", level: "core" },
      { name: "OpenAPI", level: "core" },
      { name: "SQL", level: "core" },
      { name: "R", level: "core" },
      { name: "Bash", level: "core" },
      { name: "API design", level: "core" },
    ],
  },
  {
    id: "frontend-interaction",
    title: "Frontend and interaction",
    summary:
      "Interfaces for clinical and analytical workflows, from dashboards to responsive applications.",
    items: [
      { name: "React", level: "core" },
      { name: "Next.js", level: "core" },
      { name: "Tailwind CSS", level: "core" },
      { name: "HTML", level: "core" },
      { name: "CSS", level: "core" },
      { name: "React Native (Expo)", level: "core" },
      { name: "Expo Router", level: "core" },
      { name: "Bootstrap", level: "core" },
    ],
  },
  {
    id: "data-analytics",
    title: "Data engineering and analytics",
    summary:
      "Pipelines, quality rules and statistical reporting that make health data dependable.",
    items: [
      { name: "PostgreSQL", level: "core" },
      { name: "Pandas", level: "core" },
      { name: "NumPy", level: "core" },
      { name: "scikit-learn", level: "core" },
      { name: "CSV/JSON ETL", level: "core" },
      { name: "Data-quality rules", level: "core" },
      { name: "Provenance (SHA-256 snapshots)", level: "core" },
      { name: "Quality metrics", level: "core" },
      { name: "Statistical reporting", level: "core" },
      { name: "Biostatistics", level: "core" },
    ],
  },
  {
    id: "healthcare-systems",
    title: "Healthcare systems and interoperability",
    summary:
      "Clinical data domains and exchange standards, with HL7 v2 and SMART on FHIR clearly marked as developing competencies.",
    items: [
      { name: "EHR and HMIS data", level: "core" },
      { name: "Laboratory data", level: "core" },
      { name: "Synthetic FHIR R4 exports", level: "core" },
      { name: "DHIS2-compatible exports", level: "core" },
      { name: "HL7 v2", level: "developing" },
      { name: "SMART on FHIR", level: "developing" },
    ],
  },
  {
    id: "security-delivery",
    title: "Security, reliability and delivery",
    summary:
      "Server-side safeguards and automated testing. Infrastructure items are listed at the competency level recorded in the CV.",
    items: [
      { name: "Server-side RBAC", level: "core" },
      { name: "Hashed sessions and scrypt", level: "core" },
      { name: "Audit trails", level: "core" },
      { name: "Server-side validation", level: "core" },
      { name: "OAuth 2.0", level: "core" },
      { name: "JWT", level: "core" },
      { name: "pytest", level: "core" },
      { name: "Jest", level: "core" },
      { name: "Playwright", level: "core" },
      { name: "Docker Compose configuration", level: "core" },
      { name: "GitHub Actions", level: "core" },
      { name: "Git and GitHub", level: "core" },
      { name: "Linux", level: "core" },
      { name: "Kubernetes", level: "core", qualifier: "fundamentals" },
      { name: "AWS", level: "core" },
      { name: "Vercel", level: "core" },
    ],
  },
  {
    id: "ai-evaluation",
    title: "AI and machine learning evaluation",
    summary:
      "Model evaluation, deterministic benchmarks and controlled coding-agent assessment.",
    items: [
      { name: "PyTorch", level: "core" },
      { name: "Hugging Face Transformers", level: "core" },
      { name: "LangChain", level: "core" },
      { name: "FAISS", level: "core" },
      { name: "MLflow", level: "core" },
      { name: "Controlled coding-agent evaluation", level: "core" },
      { name: "Deterministic benchmarks and oracles", level: "core" },
      { name: "Reproducible evaluation design", level: "core" },
      { name: "Evidence management", level: "core" },
    ],
  },
];
