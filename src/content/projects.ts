export type ProjectStatusKind = "public-source" | "restricted-source" | "in-progress";

export type ProjectDecision = {
  /** Bold lead sentence, for example "Validate before presenting." */
  lead: string;
  text: string;
};

export type CoverageItem = {
  label: string;
  text: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Card and case-study subtitle, matching the final CV project title. */
  descriptor: string;
  /** Card body on the projects listing and home preview. */
  cardBody: string;
  /** Card call to action on the projects listing. */
  cardCta: string;
  status: {
    kind: ProjectStatusKind;
    short: string;
  };
  repository: {
    url: string;
    isPublic: boolean;
    /** Button label rendered when the repository is publicly accessible. */
    buttonLabel?: string;
  };
  caseStudy: {
    /** Case-study subtitle (distinct from the listing-card descriptor). */
    subtitle: string;
    /** User context and what the application is. */
    opening: string;
    /** Problem and user context. */
    problem: string;
    /** Functional scope: implemented features, one bullet each. */
    scope: string[];
    architectureHeading: string;
    /** Paragraph; **bold** and `code` spans render as such. */
    architecture: string;
    /** Personal contribution, including AI-assisted development attribution. */
    contribution: string;
    decisions: ProjectDecision[];
    verificationHeading: string;
    /** Paragraphs; **bold** and `code` spans render as such. */
    verification: string[];
    limitationsHeading: string;
    limitationsParagraphs: string[];
    coverageItems: CoverageItem[];
    visual: {
      asset: "medlattice" | "medcode" | "vectoraBanner";
    };
  };
};

/** Projects listing page copy. */
export const projectsPage = {
  h1: "Selected Software Engineering Projects",
  introduction:
    "Three healthcare software applications, each presented as an engineering case study: the problem it solves, its functional scope, its architecture, my contribution, the decisions behind it, the tests behind its claims and the limits of what has been verified. Test figures are attributed to the repository record that documents them.",
  backLabel: "Back to Home",
  cardAction: "Read case study",
  allProjects: "All projects",
} as const;

/**
 * Three featured projects ordered MedLattice, MedCode Assurance Lab, VECTORA
 * (the order and titles of the final CV). All three repositories were
 * verified public in January 2027; recorded test results are labelled as
 * documented evidence rather than re-run figures.
 */
export const projects: Project[] = [
  {
    slug: "medlattice",
    name: "MedLattice™",
    descriptor: "Full-Stack Healthcare Integration & Interoperability Platform",
    cardBody:
      "A full-stack healthcare application, developed with AI assistance under my direction, that imports synthetic laboratory records through validated, reviewed and audited workflows and publishes bounded FHIR R4 resources.",
    cardCta: "Read MedLattice case study",
    status: {
      kind: "public-source",
      short: "Public source | Synthetic demonstration",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/medlattice-data-platform",
      isPublic: true,
      buttonLabel: "View MedLattice repository",
    },
    caseStudy: {
      subtitle: "Full-Stack Healthcare Integration & Interoperability Platform",
      opening:
        "MedLattice is a full-stack healthcare integration application: a Next.js and React frontend, a Python and FastAPI backend and PostgreSQL persistence, built to show how uncertain source files become validated, auditable application records. Every record it processes is synthetic. It is not a clinical product, a medical device or a FHIR server.",
      problem:
        "Healthcare applications rarely receive clean input. Laboratory exports arrive as CSV or JSON files with missing identifiers, malformed timestamps, duplicate rows, unsupported units and broken relationships. If an application hides those defects behind a dashboard, its users mistake tidy presentation for dependable records. The software problem was to build an application in which every record is validated, every exception is reviewed by a person and every publication is traceable.",
      scope: [
        "Schema preflight and byte-exact source archive with SHA-256 provenance for every import",
        "Repeat-safe imports that recognise identical files instead of duplicating published records",
        "Ten documented validation rules with a reviewed accept-or-reject workflow for exceptions",
        "Transactional publication of normalised patients, observations and reports",
        "Role-based access for data engineer, analyst and reviewer administrator users, with an append-only audit trail",
        "Bounded FHIR R4 Patient, Observation and DiagnosticReport exports with local reference integrity",
        "Quality reporting with explicit denominators",
      ],
      architectureHeading: "Architecture",
      architecture:
        "The application is a modular monolith. A Next.js, React and TypeScript dashboard talks to a FastAPI service layer whose modules cover authentication, imports, validation, review, FHIR export, analytics and audit. Pydantic models validate requests at the boundary, the service layer enforces the application rules, and PostgreSQL 17 holds imports, findings, decisions and published resources under constraints, accessed through psycopg 3. Pandas and NumPy support the quality reports.",
      contribution:
        "I directed AI-assisted development of MedLattice: I set the requirements and architecture, reviewed generated code against the functional specifications, and verified behaviour with the test suites before accepting it. The repository records what was implemented. I do not claim that every component was authored manually, and I do not claim hospital deployment, clinical validation or regulatory certification.",
      decisions: [
        {
          lead: "Validate before presenting.",
          text: "Rejected or ambiguous records are retained with enough context for review rather than quietly corrected.",
        },
        {
          lead: "Make source identity repeatable.",
          text: "Content hashes and repeat-safe import behaviour stop the same file from producing duplicate published records.",
        },
        {
          lead: "Protect publication boundaries.",
          text: "Server-side role checks, constrained writes and auditable decisions separate inspection from publication.",
        },
        {
          lead: "Define interoperability honestly.",
          text: "The application publishes a bounded FHIR R4 subset and does not claim FHIR search, write, terminology services or SMART on FHIR integration.",
        },
      ],
      verificationHeading: "Testing and documented evidence",
      verification: [
        "The repository records **129 passing pytest tests**, **5 Jest tests** and **7 Playwright browser scenarios**, observed on 30 December 2026 against the recorded public commit `fa2fc01174b4` in a documented environment (Debian 13, 2 vCPU, PostgreSQL 17.12). A 10,000-record fixture averaged **11.6 seconds across three runs** against a 60-second gate.",
        "These are previously documented test results. I have not re-run them for this portfolio, and they say nothing about clinical performance.",
      ],
      limitationsHeading: "Release and implementation limits",
      limitationsParagraphs: [
        "All patient and laboratory records are synthetic. Structural FHIR validation is not full terminology validation or conformance as an interoperable server. The Docker Compose configuration was not executed in the environment where the repository was built, so a clean-machine installation is unverified. MedLattice is a reproducible software engineering demonstration, not a deployed healthcare service.",
      ],
      coverageItems: [],
      visual: { asset: "medlattice" },
    },
  },
  {
    slug: "medcode-assurance-lab",
    name: "MedCode Assurance Lab",
    descriptor: "Healthcare Software Testing & AI Code Assurance",
    cardBody:
      "A Python and FastAPI assurance application with a command-line interface and Next.js dashboard that runs healthcare software coding tasks against protected reference tests and records deterministic, traceable verdicts.",
    cardCta: "Read MedCode case study",
    status: {
      kind: "restricted-source",
      short: "Public source | Restricted execution",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/medcode-assurance-lab",
      isPublic: true,
      buttonLabel: "View MedCode repository",
    },
    caseStudy: {
      subtitle: "Healthcare Software Testing & AI Code Assurance",
      opening:
        "MedCode Assurance Lab is a software assurance application for healthcare code changes. It asks a narrow engineering question: when an AI coding agent proposes a change to healthcare software, does the resulting code still behave correctly? A plausible patch is not a correct patch, so the application replaces judgement by description with judgement by executable tests.",
      problem:
        "AI coding agents can produce and repair code quickly, but healthcare software carries invariants that a plausible change can break: record integrity, FHIR references, API authorisation, laboratory transformations and reporting. Teams needed a way to evaluate changes against tests the agent cannot influence, to keep the evidence and to make it impossible to quietly rewrite a past result.",
      scope: [
        "A verified registry of 12 healthcare software benchmark tasks with hash-pinned manifests",
        "A restricted coordinator that executes only project-supplied, reviewed, hash-verified trusted samples",
        "Independent behavioural oracles and a versioned adjudication policy producing PASS, FAIL, CRITICAL_FAIL and INVALID_RUN",
        "Content-addressed evidence with append-only verdict and audit records",
        "A Python command-line interface, a REST API and a Next.js dashboard that all read one canonical evaluation record",
      ],
      architectureHeading: "Architecture",
      architecture:
        "Python, FastAPI and PostgreSQL 17 support one canonical evaluation record. The command-line interface, the REST API and the Next.js, React and TypeScript dashboard are separate windows onto that record, so the displayed outcome cannot diverge from the stored evidence. A task registry identifies tasks and pinned artefacts, the restricted coordinator runs reviewed trusted samples in a fresh workspace under resource limits, independent oracles and the adjudication policy produce the verdict, and the evidence store content-addresses every artefact.",
      contribution:
        "I directed AI-assisted development of MedCode Assurance Lab: I defined the task schema, execution policy and adjudication rules, reviewed generated code against those specifications and validated behaviour with the test suites. The contribution statement follows the repository record and does not claim manual authorship of every component.",
      decisions: [
        {
          lead: "Keep judgement separate from generation.",
          text: "An AI coding agent never defines its own acceptance criteria. The independent tests establish what counts as correct behaviour.",
        },
        {
          lead: "Treat invalid runs distinctly.",
          text: "Infrastructure or execution invalidity is separated from a valid run that fails a behavioural test.",
        },
        {
          lead: "Protect execution boundaries.",
          text: "The released workflow is restricted to reviewed trusted samples, and general untrusted patch execution stays disabled rather than being described as sandboxed without evidence.",
        },
        {
          lead: "Make results reviewable.",
          text: "The API, command-line interface and dashboard read one canonical evidence model, and new adjudications append records instead of modifying prior verdicts.",
        },
      ],
      verificationHeading: "Testing and documented evidence",
      verification: [
        "The repository records **12 validated healthcare coding tasks**, two in each of six categories, and **52 sanitised recorded replays**. Its original verification environment recorded **93 passing backend tests**, **12 Jest unit tests** and **14 Playwright checks** on 30 December 2026 against public commit `deea54e11bf4`.",
        "An independent re-verification on the same date, without the protected oracle assets, recorded **52 passing backend tests and 41 skips**. The two execution contexts are kept separate. These are previously documented results rather than a fresh run.",
      ],
      limitationsHeading: "Release and implementation limits",
      limitationsParagraphs: [
        "The source repository is public, but that is a publication of source code, not a signed software release: no release artefact has been published and release verification fails closed by design. The recorded evidence does not establish a clean-machine Docker deployment, and no independent external security review has been performed. The restricted coordinator is not authorisation to execute arbitrary untrusted code.",
      ],
      coverageItems: [],
      visual: { asset: "medcode" },
    },
  },
  {
    slug: "vectora",
    name: "VECTORA™",
    descriptor: "Full-Stack Healthcare Web Application",
    cardBody:
      "A full-stack web application, built with Python, FastAPI, PostgreSQL and React with TypeScript, that lets users explore UK public-health indicators through API-backed browsing, geographic comparison views and carefully gated analytical features.",
    cardCta: "Read VECTORA case study",
    status: {
      kind: "public-source",
      short: "Public source | CI verified",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/vectora-health-analytics",
      isPublic: true,
      buttonLabel: "View VECTORA repository",
    },
    caseStudy: {
      subtitle: "Full-Stack Healthcare Web Application",
      opening:
        "VECTORA is a full-stack healthcare web application. A React and TypeScript single-page application talks to a Python and FastAPI backend backed by PostgreSQL, presenting UK public-health indicators with their sources, coverage and limitations made explicit. Its analytical functions are features of the application, bounded by rules the API enforces.",
      problem:
        "Public-health indicators come from different publishers with different geographies, time periods and definitions. A single chart can mislead when English local-authority indicators are presented as UK-wide figures, or when national international measures are mixed with local rates. The software problem was to build an application whose data model, API and interface make those differences impossible to hide.",
      scope: [
        "API-backed exploration of 13 OHID indicators across 153 current English upper-tier local authorities, with ONS population context",
        "Source-aware coverage for Wales and Scotland, with Northern Ireland recorded as a register-coverage gap",
        "Geographic comparison views that keep nation, geography and publisher visible for every series",
        "Immutable raw snapshots, content hashes, quarantined invalid rows and per-run data-quality findings",
        "Exploratory analytical functions behind a comparability gate, and one-year-ahead forecast evaluations with a pre-declared promotion rule",
        "CSV exports, security headers, rate limiting and WCAG 2.2 AA checks on every route",
      ],
      architectureHeading: "Architecture",
      architecture:
        "The backend is Python with FastAPI, SQLAlchemy, Alembic migrations and PostgreSQL, publishing an OpenAPI 3.1 schema with a stable error envelope and request identifiers. The frontend is a React 19 single-page application written in TypeScript, with its API types generated from the OpenAPI schema in CI. Ingestion and analytics workflows cover OHID, ONS, Public Health Scotland, StatsWales and World Bank sources. Every series carries its source version, raw-input hash and run status, and the API rejects invalid national-to-local combinations.",
      contribution:
        "I developed VECTORA locally as a full-stack application, implementing the backend services, the data integrations, the API contracts and the React interface, and documenting the engineering evidence. Development was completed and verified locally and in GitHub Actions before the repository was published. No public deployment is claimed.",
      decisions: [
        {
          lead: "Keep geographic scope explicit.",
          text: "Every series is labelled with its nation, geography and publisher, and England-only coverage is never described as coverage of all four nations.",
        },
        {
          lead: "Preserve data-quality failures.",
          text: "Source runs record partial status when records are quarantined, and rejected-row counts and source hashes are kept rather than dropped.",
        },
        {
          lead: "Separate international context.",
          text: "World Bank national indicators sit behind a separate API boundary, and invalid national-to-local combinations are rejected.",
        },
        {
          lead: "Gate forecasting.",
          text: "A forecast is evaluated only with at least 12 contiguous annual observations and a consistent definition version, and published only when it beats a naive baseline on a chronological backtest.",
        },
      ],
      verificationHeading: "Testing and documented evidence",
      verification: [
        "The repository documents **106 passing backend tests** with **93% line coverage** of the application package, **58 passing frontend unit tests** and **117 passing Playwright tests**, including axe WCAG 2.2 checks on every route at desktop and mobile widths, with the same Playwright suite passing against the deployed build. Its GitHub Actions workflow (backend, frontend, deployed end-to-end and secret scan) passed on commit `ccd45d0`.",
        "These are the repository's recorded results, verified in GitHub Actions. I have not re-run them as part of this portfolio work.",
      ],
      limitationsHeading: "Coverage and implementation limits",
      limitationsParagraphs: [],
      coverageItems: [
        {
          label: "England",
          text: "13 OHID indicators across 153 current upper-tier local authorities, with source flags and uncertainty information preserved.",
        },
        {
          label: "Scotland",
          text: "Selected council-area population, alcohol-related hospital-stay and cancer-mortality series, not a complete equivalent of the English indicator catalogue.",
        },
        {
          label: "Wales",
          text: "Population context and geography, not verified Welsh health-outcome series.",
        },
        {
          label: "Northern Ireland",
          text: "Register coverage only. No verified programmatic source was found, so the gap is recorded rather than filled.",
        },
        {
          label: "Analytical features",
          text: "Rankings, trends and associations are exploratory. Forecasts are statistical extrapolations published only under the documented gate. VECTORA is not clinical advice and makes no causal claims.",
        },
        {
          label: "Release assurance",
          text: "The GitHub Actions workflow passed on commit ccd45d0. The container image is defined but has not been built, and the application is for research and portfolio use only.",
        },
      ],
      visual: { asset: "vectoraBanner" },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
