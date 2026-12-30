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
  /** Card and case-study subtitle. */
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
    /** Label above the URL while publication is in progress. */
    intendedLabel?: string;
    /** Status line under the URL while publication is in progress. */
    statusText?: string;
  };
  caseStudy: {
    /** Case-study subtitle (distinct from the listing-card descriptor). */
    subtitle: string;
    opening: string;
    problem: string;
    architectureHeading: string;
    /** Paragraph; **bold** and `code` spans render as such. */
    architecture: string;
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

/** Projects listing page copy, transcribed verbatim from the copy master. */
export const projectsPage = {
  h1: "Selected engineering projects",
  introduction:
    "I develop and evaluate software by connecting the problem to its data model, application architecture and verification evidence. I describe what is implemented, what has been tested and what remains outside the verified scope. Each project opens a full reading page first, followed by its repository destination.",
  backLabel: "Back to Home",
  cardAction: "Read case study",
  allProjects: "All projects",
} as const;

/**
 * Three featured projects ordered MedLattice, MedCode Assurance Lab, VECTORA.
 *
 * All visitor-facing copy is transcribed verbatim from the approved website
 * copy master. VECTORA is locally implemented and tested; its GitHub
 * repository is not yet publicly accessible, so the exact stored URL is
 * displayed as selectable text with a publication-in-progress status until
 * the destination resolves.
 */
export const projects: Project[] = [
  {
    slug: "medlattice",
    name: "MedLattice",
    descriptor: "Clinical data quality, analytics and bounded FHIR R4 interoperability.",
    cardBody:
      "I built a reproducible demonstration platform that processes synthetic laboratory records through documented validation, exception review, auditable publication and bounded FHIR R4 exports.",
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
      subtitle: "Healthcare data quality, clinical analytics and bounded FHIR R4 interoperability",
      opening:
        "I built MedLattice as a reproducible, AI-assisted software engineering demonstration of how synthetic clinical and laboratory records can move from uncertain source files to validated, auditable outputs. The system is not a clinical product and does not process real patient data.",
      problem:
        "I wanted to address the gap between receiving a data file and trusting the records it contains. Laboratory exports can contain missing identifiers, malformed timestamps, duplicate entries, unsupported units and inconsistent relationships. If those defects are hidden by a dashboard, users may mistake clean presentation for dependable data. I designed the workflow around visible validation and review before publication.",
      architectureHeading: "Architecture and data flow",
      architecture:
        "I use Python and FastAPI for API and application logic, Pydantic for boundary validation, PostgreSQL 17 for constrained persistence, and Next.js, React and TypeScript for the review interface. The workflow begins with a schema preflight and byte-exact SHA-256 archival of CSV or JSON inputs. It identifies repeat submissions idempotently, applies ten named quality rules, sends exceptions to a reviewed accept/reject workflow and publishes normalized patients, observations and reports within a transaction. Pandas and NumPy generate quality metrics with explicit denominators. Bounded FHIR R4 Patient, Observation, DiagnosticReport and Bundle output is validated for structure and local references.",
      decisions: [
        {
          lead: "Validate before presenting.",
          text: "I retain rejected or ambiguous records with enough context for review rather than quietly replacing their values.",
        },
        {
          lead: "Make source identity repeatable.",
          text: "I use content hashes and idempotent import behavior so the same file does not produce duplicated published records.",
        },
        {
          lead: "Protect publication boundaries.",
          text: "I use server-side role checks, constrained data writes and auditable decisions to separate inspection from publication.",
        },
        {
          lead: "Define interoperability honestly.",
          text: "I publish a bounded FHIR R4 subset. I do not claim full FHIR search, write, terminology services or SMART on FHIR integration.",
        },
      ],
      verificationHeading: "Verification and results",
      verification: [
        "I use the repository’s documented verification record to describe the tested scope. Against the recorded public commit `fa2fc01174b4`, the evidence lists **129 passing pytest tests**, **5 Jest tests** and **7 Playwright browser scenarios**. A 10,000-record fixture averaged **11.6 seconds across three runs** against a 60-second gate. The recorded quality oracle detected its seeded and held-out defects with no false positives in that fixture set. These are historical environment-specific observations, not a new independent run and not general clinical performance guarantees.",
      ],
      limitationsHeading: "Limitations and correct interpretation",
      limitationsParagraphs: [
        "All patient and laboratory records used here are synthetic. Structural FHIR validation is not equivalent to full terminology validation or conformance as an interoperable server. Earlier evidence documents Docker Compose configuration without a verified clean-machine deployment. I present MedLattice as a reproducible engineering demonstration, not a deployed healthcare service.",
      ],
      coverageItems: [],
      visual: { asset: "medlattice" },
    },
  },
  {
    slug: "medcode-assurance-lab",
    name: "MedCode Assurance Lab",
    descriptor: "Healthcare AI coding evaluation and software assurance.",
    cardBody:
      "I developed a controlled evaluation workbench that judges healthcare software changes against independent tests and records deterministic verdicts with traceable evidence.",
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
      subtitle: "Healthcare AI coding evaluation and software assurance",
      opening:
        "I built MedCode Assurance Lab to examine whether AI-generated changes to healthcare software preserve the behavior that matters. A plausible patch is not automatically a correct patch. I use independently controlled tests, deterministic adjudication and auditable records to make that distinction inspectable.",
      problem:
        "AI coding agents can produce and repair code quickly, but the risks are not limited to syntax errors. A change may break clinical data integrity, FHIR references, API authorization, laboratory transformations, reporting or previously working behavior. I wanted an evaluation workflow that treats these failures explicitly, retains the evidence and cannot quietly rewrite a past result.",
      architectureHeading: "Architecture and controlled execution",
      architecture:
        "I use Python, FastAPI and PostgreSQL 17 to support a canonical evaluation record, with a CLI and Next.js/React/TypeScript dashboard as separate ways to inspect it. The benchmark registry identifies tasks and pinned artifacts. A restricted coordinator accepts only project-supplied, reviewed, hash-verified trusted samples. Independent behavioral oracles and a versioned adjudication policy produce four results: **PASS**, **FAIL**, **CRITICAL_FAIL** and **INVALID_RUN**. Evidence is content-addressed, and new adjudications append records rather than modifying prior verdicts.",
      decisions: [
        {
          lead: "Keep judgment separate from generation.",
          text: "I do not let an AI coding agent redefine its own acceptance criteria. The independent tests establish what counts as correct behavior.",
        },
        {
          lead: "Treat invalid runs distinctly.",
          text: "I separate infrastructure or execution invalidity from a valid run that fails a behavioral test.",
        },
        {
          lead: "Protect execution boundaries.",
          text: "The released evaluation workflow is restricted to reviewed trusted samples. General untrusted patch execution remains disabled rather than being described as sandboxed without evidence.",
        },
        {
          lead: "Make results reviewable.",
          text: "The API, CLI and dashboard read one canonical evidence model so the displayed outcome cannot silently diverge.",
        },
      ],
      verificationHeading: "Verification and results",
      verification: [
        "The documented benchmark contains **12 validated healthcare coding tasks**, two in each of six categories, and **52 recorded sanitized replay demonstrations**. The original verification environment recorded **93 passing backend tests**, **12 Jest tests** and **14 Playwright checks**. A separate re-verification run without protected oracle assets recorded **52 passing backend tests and 41 skips**, alongside the reported frontend checks. I keep those two execution contexts separate instead of combining them into a single pass count.",
      ],
      limitationsHeading: "Limitations and correct interpretation",
      limitationsParagraphs: [
        "The source repository is public, but that does not make it a signed software release. The recorded evidence did not establish a clean-machine Docker deployment or an independent external security audit. The restricted coordinator is not authorization to execute arbitrary untrusted code. I describe what was tested and leave those security boundaries explicit.",
      ],
      coverageItems: [],
      visual: { asset: "medcode" },
    },
  },
  {
    slug: "vectora",
    name: "VECTORA",
    descriptor: "Public-health analytics for UK local areas and international comparison.",
    cardBody:
      "I implemented and locally tested data integration, geographic indicators, comparability controls and conditional forecasting. The source repository is being prepared for public access.",
    cardCta: "Read VECTORA case study",
    status: {
      kind: "in-progress",
      short: "Locally implemented and tested | Repository publication in progress",
    },
    repository: {
      url: "https://github.com/imiwakjumbo/vectora-health-analytics",
      isPublic: false,
      intendedLabel: "Intended GitHub repository",
      statusText:
        "Repository publication in progress. I will use this destination for the source when it becomes publicly available.",
    },
    caseStudy: {
      subtitle: "Public-health analytics, geographic indicators and conditional forecasting",
      opening:
        "I developed VECTORA to make public-health indicators more transparent across UK local areas while keeping international comparisons in their proper context. I have implemented and locally tested its backend, frontend, data integrations and statistical evaluation workflows. Public repository publication and external deployment verification are separate steps.",
      problem:
        "Population-health indicators come from different publishers with different geography registers, time periods, reporting definitions and availability. A single chart can mislead if local English indicators are presented as UK-wide or national international measures are mixed with local-authority rates. I wanted an application that makes these differences visible in the data model, API and interface.",
      architectureHeading: "Implemented system",
      architecture:
        "I use FastAPI, SQLAlchemy, Alembic, PostgreSQL, Pandas, NumPy and scikit-learn in the backend, with a React 19, TypeScript and Vite frontend. The local engineering report documents an ingestion and analytics workflow covering 13 OHID indicators for 153 current English upper-tier local authorities, ONS geography and population context, selected Public Health Scotland indicators, Welsh population context and World Bank national indicators. Source versioning, raw-input hashes, quarantined rows, missingness statistics and per-run status are retained. Geographic comparison rules prevent the API from presenting England-only series as nationwide findings and reject mixing World Bank national series with UK local-area measures.",
      decisions: [
        {
          lead: "Keep geographic scope explicit.",
          text: "I label the nation, geography and publisher for each series. I do not describe England-only indicator coverage as coverage of all four nations.",
        },
        {
          lead: "Preserve data-quality failures.",
          text: "The local source runs record partial status when records are quarantined. I keep rejected-row counts and source hashes rather than dropping inconvenient inputs silently.",
        },
        {
          lead: "Separate international context.",
          text: "I place World Bank national indicators behind a separate API boundary and reject invalid national-to-local combinations.",
        },
        {
          lead: "Gate forecasting.",
          text: "I require at least 12 contiguous annual observations and a consistent definition version before evaluating a one-year-ahead forecast. I compare a drift candidate with a naive baseline using rolling-origin backtests and promote it only when the predefined error criteria are met.",
        },
      ],
      verificationHeading: "Local verification and results",
      verification: [
        "The engineering report documents **106 passing backend tests**, **58 passing frontend unit tests** and **117 passing Playwright tests** against a locally served production build. It records clean linting, type checking and a frontend build, with **93% backend line coverage** in the measured source package. Live-source integration work produced approximately **173,000 observations** across reported inputs, with two ingestion runs marked partial because rejected records were recorded instead of silently accepted.",
        "For the forecasting study, the local database contained **7,014 evaluated series**: **1,128 promoted**, **4,275 rejected** and **1,611 ineligible**. These results document a conditional evaluation process, not a claim of universally successful forecasting. All counts are attributed to the provided local engineering report and have not been independently rerun in this portfolio work.",
      ],
      limitationsHeading: "Coverage and limitations",
      limitationsParagraphs: [],
      coverageItems: [
        {
          label: "England",
          text: "The report covers 13 OHID indicators across 153 current upper-tier local authorities, with relevant source flags and uncertainty information.",
        },
        {
          label: "Scotland",
          text: "The report includes selected council-area population, alcohol-related hospital-stay and cancer-mortality series, not a complete equivalent of the English indicator catalogue.",
        },
        {
          label: "Wales",
          text: "The report documents population context and geography, not verified Welsh health-outcome series.",
        },
        {
          label: "Northern Ireland",
          text: "Geography-register coverage exists, but no integrated Northern Ireland health series was verified.",
        },
        {
          label: "Forecasting",
          text: "Promoted forecasts are statistical extrapolations without validated prediction intervals, not official projections. Many series were rejected or ineligible under the documented gate.",
        },
        {
          label: "Release assurance",
          text: "The reported CI workflow was authored and rehearsed locally but had not run on GitHub at the time of the report. Docker image and Compose execution were not verified in that environment. Public repository publication is not yet independently confirmed.",
        },
      ],
      visual: { asset: "vectoraBanner" },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
