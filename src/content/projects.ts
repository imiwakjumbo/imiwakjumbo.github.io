export type ProjectStatusKind = "public-source" | "restricted-source" | "architecture";

export type EvidenceEntry = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  descriptor: string;
  valueStatement: string;
  status: {
    kind: ProjectStatusKind;
    short: string;
    explanation: string;
  };
  repository: {
    url: string;
    isPublic: boolean;
    /**
     * True when the repository address is the intended destination but the
     * repository is not yet publicly accessible. The link is rendered with a
     * clear coming-soon status instead of being hidden or marked verified.
     */
    comingSoon?: boolean;
    /** Rendered instead of a link when the repository is not publicly accessible. */
    placeholder?: string;
    /** Shorter variant used inside the compact project card. */
    cardPlaceholder?: string;
  };
  area: string;
  cardTechnologies: string[];
  caseStudy: {
    challenge: string[];
    solution: string[];
    architecture: {
      stages: { title: string; detail: string }[];
      illustrationNote: string;
    };
    highlights: { title: string; detail: string }[];
    technologies: string[];
    verification?: {
      heading: string;
      summary: string;
      items: EvidenceEntry[];
      qualifier: string;
    };
    methodology?: {
      heading: string;
      summary: string;
      items: EvidenceEntry[];
    };
    visual: {
      asset: "medlattice" | "medcode" | "vectoraBanner";
      note: string;
    };
  };
};

/**
 * Three featured projects ordered MedLattice, MedCode Assurance Lab, VECTORA.
 *
 * Facts are sourced from the CV and the public repositories, and were checked
 * against repository commits on 30 December 2026. VECTORA is design work: it
 * uses architecture verbs and carries no implementation or test claims. Its
 * repository URL is stored in typed data so the live link can be activated
 * when the repository is confirmed publicly accessible.
 */
export const projects: Project[] = [
  {
    slug: "medlattice",
    name: "MedLattice",
    descriptor: "Healthcare data quality, clinical analytics and bounded FHIR R4 interoperability.",
    valueStatement:
      "A reproducible demonstration platform that imports synthetic clinical and laboratory datasets, validates them with ten documented rules and publishes auditable, quality-checked data with bounded FHIR R4 exports.",
    status: {
      kind: "public-source",
      short: "Public repository | Synthetic data",
      explanation:
        "The repository is public and every processed record is synthetic. MedLattice is a portfolio demonstration, not a healthcare product or a FHIR server.",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/medlattice-data-platform",
      isPublic: true,
    },
    area: "Clinical data quality, analytics and interoperability",
    cardTechnologies: ["Python", "FastAPI", "PostgreSQL", "Next.js", "FHIR R4"],
    caseStudy: {
      challenge: [
        "Healthcare analytics depends on data that arrives messy. Laboratory exports land as CSV or JSON files with missing identifiers, malformed timestamps, duplicate rows, invalid values and unsupported units. Before anything useful can happen, every record has to be validated, ambiguous records need an auditable human decision, and a consistent dataset has to be published without ever trusting the source data.",
        "MedLattice addresses that path as a reproducible demonstration. Every record it processes is synthetic and generated deterministically; no real patient data is involved.",
      ],
      solution: [
        "MedLattice is an AI-assisted FastAPI, PostgreSQL and Next.js/React platform that walks a laboratory export through a controlled, auditable path: schema preflight, byte-exact source archival with SHA-256 provenance, idempotent re-import of identical files, ten documented data-quality checks (DQ-001 to DQ-010), reviewed exceptions with audited accept or reject decisions, and transaction-safe publication of normalized patients, observations and reports.",
        "Published data feeds Pandas and NumPy quality analytics with explicit denominators, and bounded FHIR R4 Patient, Observation and DiagnosticReport exports with local reference integrity. Server-side role-based access for data engineer, analyst and reviewer admin roles and an append-only audit trail protect the whole path.",
      ],
      architecture: {
        stages: [
          { title: "Synthetic source data", detail: "Deterministic CSV and JSON fixtures generated from seeded NumPy draws, byte-identical on regeneration." },
          { title: "Import and provenance", detail: "Schema preflight, byte-exact source archive with SHA-256, idempotent replay of identical files." },
          { title: "Validation", detail: "Ten documented data-quality checks, DQ-001 to DQ-010, from missing identifiers to ambiguous duplicates." },
          { title: "Reviewed exceptions", detail: "Source row compared with its normalized preview; audited accept or reject decision with justification." },
          { title: "Persistence", detail: "PostgreSQL 17 with constraints and triggers enforcing the invariants." },
          { title: "API and business logic", detail: "FastAPI modular monolith covering auth, imports, validation, review, FHIR, analytics and audit." },
          { title: "Client and exports", detail: "Next.js dashboard, JSON and CSV quality reports, bounded FHIR R4 bundle export with a deterministic output hash." },
        ],
        illustrationNote:
          "Architecture illustration. The map reflects documented repository behaviour; it is a conceptual diagram, not a captured product screenshot.",
      },
      highlights: [
        { title: "Idempotent imports", detail: "Identical files replay the original run instead of duplicating data, with byte-exact SHA-256 provenance for every source archive." },
        { title: "Ten documented quality checks", detail: "From missing identifiers, malformed timestamps and unsupported units to exact and ambiguous duplicates, temporal ordering and non-synthetic identifier detection." },
        { title: "Transaction-safe publication", detail: "Normalized records, a validated FHIR bundle and a deterministic output hash commit together in a single database transaction." },
        { title: "Bounded FHIR R4 subset", detail: "Structural validation for Patient, Observation and DiagnosticReport with local reference integrity. FHIR search, write operations and terminology validation are explicitly out of scope." },
        { title: "Auditable decisions", detail: "Review decisions and audit events are append-only and carry request correlation IDs." },
      ],
      technologies: [
        "Python",
        "FastAPI",
        "Pydantic",
        "psycopg 3",
        "PostgreSQL 17",
        "Pandas",
        "NumPy",
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "pytest",
        "Jest",
        "Playwright",
        "Docker Compose",
        "GitHub Actions",
      ],
      verification: {
        heading: "Verification and evidence",
        summary:
          "Verified against public repository commit fa2fc01174b4 (30 December 2026) and the repository evidence record.",
        items: [
          { label: "Automated tests", detail: "129 pytest tests pass (unit 55, integration 16, API 44, security 13, performance 1), with 5 Jest tests and 7 Playwright end-to-end scenarios." },
          { label: "Performance gate", detail: "A 10,000-row fixture processed in 11.6 seconds on average across three repeats, against a 60-second gate." },
          { label: "Detection accuracy", detail: "Oracle score: every seeded and held-out defect detected, with zero false positives." },
        ],
        qualifier:
          "Observed on 2026-12-30 in the documented environment (Debian 13, 2 vCPU, PostgreSQL 17.12). Figures are versioned evidence recorded against the public commit above, not a fresh run. All data is synthetic; MedLattice is a portfolio demonstration, not a healthcare product.",
      },
      visual: { asset: "medlattice", note: "Approved MedLattice brand logo. No product screenshots are published on this site; none were fabricated." },
    },
  },
  {
    slug: "medcode-assurance-lab",
    name: "MedCode Assurance Lab",
    descriptor: "Healthcare AI coding evaluation and software assurance.",
    valueStatement:
      "A self-hosted evaluation platform that scores AI code changes to healthcare software against independently controlled oracles, producing deterministic verdicts with immutable, content-addressed evidence.",
    status: {
      kind: "restricted-source",
      short: "Public source | Restricted release",
      explanation:
        "The source repository is public. That is a publication of source code, not a signed software release: no release artifact has been published. This release executes only project-supplied, reviewed, hash-verified trusted samples.",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/medcode-assurance-lab",
      isPublic: true,
    },
    area: "AI evaluation, software assurance and healthcare benchmarks",
    cardTechnologies: ["Python", "FastAPI", "PostgreSQL", "TypeScript", "Playwright"],
    caseStudy: {
      challenge: [
        "AI coding agents can change healthcare software quickly, but healthcare software carries invariants that must not break: data integrity, interoperability, security and existing behaviour. The question MedCode Assurance Lab addresses is direct: how reliably can an AI coding agent implement, repair and maintain healthcare software while preserving those invariants?",
        "The answer has to be measured, not assumed, and the evidence has to be impossible to quietly edit afterwards.",
      ],
      solution: [
        "MedCode Assurance Lab is an AI-assisted FastAPI, PostgreSQL and Next.js evaluation platform with a CLI, restricted execution and a searchable evidence dashboard. It evaluates code changes against independently controlled behavioural tests, called oracles, and produces one of four deterministic verdicts: PASS, FAIL, CRITICAL_FAIL or INVALID_RUN.",
        "Benchmark definitions are hash-pinned, reference solutions and oracle tests are protected assets distributed separately with only their digests in the public repository, evidence is content-addressed and immutable, and verdicts and audit records are append-only. CLI, API and dashboard always show the same canonical record. The platform ships a 12-task healthcare software benchmark spanning clinical data integrity, FHIR interoperability, API security, laboratory ETL, analytics and regression, plus 52 recorded sanitized replays demonstrating all four verdicts.",
      ],
      architecture: {
        stages: [
          { title: "Interfaces", detail: "Python CLI, REST API and Next.js evidence dashboard, all reading one canonical record." },
          { title: "Task registry", detail: "Verified public benchmark pack with hash-pinned task manifests." },
          { title: "Execution policy", detail: "Trusted-sample allowlist, restricted coordinator, fresh workspace, resource limits and protected oracles." },
          { title: "Adjudication", detail: "Deterministic, versioned policy producing PASS, FAIL, CRITICAL_FAIL or INVALID_RUN; diagnostics never change a verdict." },
          { title: "Evidence store", detail: "Content-addressed, immutable evidence with append-only verdicts and audit records." },
          { title: "Demonstrations", detail: "52 recorded sanitized replays (RECORDED REPLAY) covering all four verdicts." },
        ],
        illustrationNote:
          "Architecture illustration. The map reflects documented repository behaviour; it is a conceptual diagram, not a captured product screenshot.",
      },
      highlights: [
        { title: "Four authoritative verdicts", detail: "PASS, FAIL, CRITICAL_FAIL and INVALID_RUN come from a deterministic, versioned policy; diagnostic pass-ratios are recorded for analysis and can never change a verdict." },
        { title: "Hash-pinned benchmarks", detail: "Each task ships a pinned baseline, synthetic fixtures, a reference solution, a known-invalid negative control and independent oracles; only digests appear in the public repository." },
        { title: "Immutable evidence", detail: "Evidence is content-addressed; re-adjudication appends a linked new record and historical verdicts are never modified." },
        { title: "Restricted execution", detail: "The release evaluates only project-supplied, reviewed, hash-verified trusted samples. General patch execution stays disabled until an approved isolation technology passes documented security tests." },
        { title: "Healthcare task coverage", detail: "Twelve validated tasks, two per category: clinical data integrity, FHIR R4 interoperability, healthcare API security, laboratory ETL, analytics and reporting, and repository regression." },
      ],
      technologies: [
        "Python",
        "FastAPI",
        "PostgreSQL 17",
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "pytest",
        "Jest",
        "Playwright",
        "Docker Compose",
        "GitHub Actions",
      ],
      verification: {
        heading: "Verification and evidence",
        summary:
          "Verified against public repository commit deea54e11bf4 (30 December 2026) and the repository evidence index.",
        items: [
          { label: "Benchmark pack", detail: "12 validated healthcare software tasks, 2 in each of 6 categories, each with a 2-repeat reproducibility check." },
          { label: "Recorded demonstrations", detail: "52 sanitized replays demonstrating all four verdicts." },
          { label: "Automated tests", detail: "93 passing backend tests, 12 Jest unit tests and 14 Playwright checks in the original verification environment." },
          { label: "Independent re-verification", detail: "A same-date re-verification without the protected oracle pack and samples recorded 52 backend tests passing, 41 skipped, with all 12 Jest and 14 Playwright checks passing." },
        ],
        qualifier:
          "Recorded on 2026-12-30 in the original verification environment (Debian 13, Python 3.12.16, PostgreSQL 17.12, Node 24). No independent external security review has been performed, and the Docker deployment has not been verified on a clean machine.",
      },
      visual: { asset: "medcode", note: "Approved MedCode Assurance Lab brand banner. No product screenshots are published on this site; none were fabricated." },
    },
  },
  {
    slug: "vectora",
    name: "VECTORA",
    descriptor: "Public health analytics, local-area health indicators and international comparison.",
    valueStatement:
      "A designed architecture for a public-health analytics platform focused on detailed UK local-area insights, population indicators and international comparisons, built around reproducible statistical reporting and transparent data provenance.",
    status: {
      kind: "architecture",
      short: "Architecture and design phase",
      explanation:
        "VECTORA is design work: architected and specified, not deployed. The repository is in development and is expected to become publicly accessible when that work is complete.",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/vectora-health-analytics",
      isPublic: false,
      comingSoon: true,
      placeholder: "Repository details to follow",
      cardPlaceholder: "Repository to follow",
    },
    area: "Public-health analytics and statistical methodology",
    cardTechnologies: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    caseStudy: {
      challenge: [
        "Public-health decisions draw on indicators that are spread across sources with different geographies, definitions and publication rhythms. Comparing local areas within the United Kingdom, or comparing UK areas with international counterparts, requires explicit indicator comparability rules, disciplined data-quality control and reproducible methods.",
        "VECTORA is the architecture designed to meet that need. It is not a deployed application, and it should not be read as one.",
      ],
      solution: [
        "VECTORA is architected as Python and FastAPI analytical services over PostgreSQL geography and provenance models, with React and TypeScript analytical dashboards. The design specifies integration of intended OHID (Office for Health Improvement and Disparities), ONS (Office for National Statistics) and World Bank indicators, and defines the statistical reporting, data-quality controls, indicator comparability rules and forecast-validation methods that reproducible analysis needs.",
        "The verbs here are deliberate: the services are designed, the models are specified and the methodology is defined. Implementation status is tracked separately from this specification, and no deployed instance is claimed.",
      ],
      architecture: {
        stages: [
          { title: "Intended data sources", detail: "OHID, ONS and World Bank population and health indicators." },
          { title: "Ingestion and validation", detail: "Staged imports with data-quality controls specified in the methodology." },
          { title: "Persistence", detail: "PostgreSQL geography and provenance models designed to trace every figure to its source." },
          { title: "Analytical services", detail: "Python and FastAPI services designed for statistical reporting." },
          { title: "Dashboards", detail: "React and TypeScript interfaces designed for local-area and international comparison." },
          { title: "Methods", detail: "Indicator comparability rules, data-quality checks and forecast validation." },
        ],
        illustrationNote:
          "Concept illustration. This map presents the designed architecture; it is not a description of running software.",
      },
      highlights: [
        { title: "Geography-first models", detail: "PostgreSQL geography models designed so indicators stay comparable across local areas and international cohorts." },
        { title: "Provenance by design", detail: "Provenance models specified to trace every published figure back to its source dataset and version." },
        { title: "Indicator comparability rules", detail: "Comparability rules defined so UK local-area and international comparisons are explicit rather than accidental." },
        { title: "Forecast validation", detail: "Forecast-validation methods specified so predictions are scored against outcomes, not asserted." },
      ],
      technologies: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "React",
        "TypeScript",
      ],
      methodology: {
        heading: "Architecture and methodology",
        summary:
          "VECTORA is presented as design work. No implementation has been published for independent verification, so this section describes the designed architecture and methodology instead of a test panel.",
        items: [
          { label: "Design scope", detail: "Service decomposition, data models and dashboard concepts are architected and specified; implementation status is tracked separately." },
          { label: "Repository status", detail: "The repository is in development as a separate engineering effort. Its address is displayed as the intended destination with a coming-soon status and is expected to become publicly accessible when that development and publication are complete." },
          { label: "Honest scope", detail: "No deployed instance, performance figure or test result is claimed for VECTORA anywhere on this site." },
        ],
      },
      visual: { asset: "vectoraBanner", note: "Approved VECTORA brand banner. No product screenshots exist on this site; none were fabricated." },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
