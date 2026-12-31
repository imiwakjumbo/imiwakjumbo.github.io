export type SkillLevel = "core" | "developing";

export type SkillLink = {
  label: string;
  href: string;
};

export type SkillEntry = {
  /** Exact badge label. Also the subsection heading title on the detail page. */
  name: string;
  /** URL fragment for this subsection, for example "python" for #python. */
  slug: string;
  level: SkillLevel;
  /** Capability paragraph (what the skill does and how I apply it). */
  capability: string;
  /** Evidence paragraph (where the claim is supported and where it stops). */
  evidence: string;
  /** Related work links rendered under the subsection. */
  related: SkillLink[];
};

export type SkillCategory = {
  id: string;
  title: string;
  /** Landing-card button label, verbatim from the copy master. */
  readMore: string;
  /** Landing-card intro on the expertise page. */
  summary: string;
  /** Detail-page introduction. */
  introduction: string;
  /** "How I check the work" paragraph on the detail page. */
  howICheck: string;
  /** Shared "When I review..." paragraph for every skill in this category. */
  review: string;
  items: SkillEntry[];
};

const relatedExperience: SkillLink = { label: "Professional experience", href: "/experience/" };
const relatedMedlattice: SkillLink = { label: "MedLattice", href: "/projects/medlattice/" };
const relatedMedcode: SkillLink = {
  label: "MedCode Assurance Lab",
  href: "/projects/medcode-assurance-lab/",
};
const relatedVectora: SkillLink = { label: "VECTORA", href: "/projects/vectora/" };

const keepClaim =
  "I keep this claim at the level the available evidence supports and avoid treating tool familiarity as proof of a deployed system.";

/**
 * Six capability categories with one detailed reading subsection per skill.
 * All copy is transcribed verbatim from the approved website copy master.
 */
export const skills: SkillCategory[] = [
  {
    id: "engineering-apis",
    title: "Engineering and APIs",
    /** Landing-card button label, verbatim from the copy master. */
    readMore: "Read engineering and APIs",
    summary: "I design service boundaries, write application logic, validate requests and keep interfaces testable.",
    introduction:
      "I build application logic and API boundaries that are understandable, validated and reviewable. In healthcare-focused systems, that means making data contracts explicit, controlling what crosses the service boundary and ensuring failures return useful diagnostic information.",
    howICheck:
      "I assess these capabilities through request validation, API schemas, constrained persistence, testable service functions and clear error behavior. MedLattice, MedCode Assurance Lab and my clinical backend roles provide the strongest implementation evidence.",
    review:
      "When I review this area, I ask whether the input contract is explicit, whether errors are actionable and whether the result can be tested without depending on assumptions made by the client.",
    items: [
      {
        name: "Python",
        slug: "python",
        level: "core",
        capability:
          "I use Python for backend services, data transformations and evaluation code. Its readable module structure, type annotations and extensive libraries make it suitable for workflows that require validation and automated tests.",
        evidence: `I have used Python in work at Reliance Health, ivolve Care and Support, eHealth Africa and GenMD; MedLattice and MedCode document Python/FastAPI implementations. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Java",
        slug: "java",
        level: "core",
        capability:
          "I use Java as a general-purpose language in my broader programming background. Its compiled type system, classes and runtime model support structured application development and explicit interfaces.",
        evidence: `My programming background includes Java, and I completed a programming certification covering Python and Java. I do not represent any of the three featured public project implementations as Java applications. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "JavaScript",
        slug: "javascript",
        level: "core",
        capability:
          "I use JavaScript for browser behavior and application interfaces. I rely on the language for interactive components and asynchronous communication with API services.",
        evidence: `My work with React, Node.js and browser-facing systems is recorded in the CV; the featured frontend applications use TypeScript on top of JavaScript runtimes. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "TypeScript",
        slug: "typescript",
        level: "core",
        capability:
          "I use TypeScript to make frontend and service boundaries easier to reason about through declared types and compile-time checking. Types help expose mismatches before they become interface failures.",
        evidence: `MedLattice and MedCode document Next.js and TypeScript interfaces. VECTORA’s local engineering report documents a React/TypeScript frontend, though its source is not yet publicly available. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "REST",
        slug: "rest",
        level: "core",
        capability:
          "I use REST-style APIs to expose explicit resources, request methods and response contracts. Predictable status codes and stable validation rules are particularly important when clients must handle clinical-data errors.",
        evidence: `I have developed REST endpoints in work at ivolve Care and Support and Atlanai; MedLattice and MedCode use FastAPI-backed HTTP interfaces. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "FastAPI",
        slug: "fastapi",
        level: "core",
        capability:
          "I use FastAPI to structure Python HTTP endpoints with validated inputs and discoverable API contracts. Dependency injection and Pydantic models help separate routing from application rules.",
        evidence: `FastAPI is a core component of MedLattice and MedCode. The VECTORA local report also documents FastAPI analytical services. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "Pydantic",
        slug: "pydantic",
        level: "core",
        capability:
          "I use Pydantic to describe and validate structured inputs and outputs. Schema-driven validation is useful at boundaries where malformed clinical or evaluation records should be rejected early.",
        evidence: `MedLattice and MedCode document Pydantic-backed request and domain models. I do not equate schema validation with independent proof of clinical correctness. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Node.js",
        slug: "node-js",
        level: "core",
        capability:
          "I use Node.js for JavaScript service development and tooling. Its event-driven runtime supports API handlers, build pipelines and client-server integration.",
        evidence: `I have worked on Python and Node.js REST endpoints at ivolve Care and Support; Next.js-related tooling appears in the portfolio project stacks. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Express.js",
        slug: "express-js",
        level: "core",
        capability:
          "I use Express.js within my Node.js programming toolkit for routing, middleware and HTTP service composition. I consider input validation, error handling and access-control boundaries when assessing an Express application.",
        evidence: `I include Express.js in my documented technical toolkit. I do not assign Express-specific implementation work to MedLattice, MedCode or VECTORA without repository evidence. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "OpenAPI",
        slug: "openapi",
        level: "core",
        capability:
          "I use OpenAPI to make HTTP interfaces explicit and inspectable, including paths, operations, parameters and response models. A generated schema also provides a contract against which client code can be checked.",
        evidence: `MedLattice and MedCode use FastAPI/OpenAPI-related interfaces; the VECTORA local report documents an OpenAPI 3.1 schema with 33 paths and a drift check. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "SQL",
        slug: "sql",
        level: "core",
        capability:
          "I use SQL to retrieve, transform and validate structured data and to investigate data-pipeline behavior. I pay attention to joins, constraints, transaction boundaries and incorrect or missing records.",
        evidence: `SQL appears throughout my experience at eHealth Africa, Reliance Health, ivolve Care and Support and GenMD, and in the PostgreSQL-backed featured projects. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "R",
        slug: "r",
        level: "core",
        capability:
          "I use R for statistical scripting and epidemiological-data preparation. It is useful for exploratory analysis, statistical transformations and checking outputs against an independent workflow.",
        evidence: `My eHealth Africa experience explicitly records Python and R scripts for surveillance reporting. No featured repository is presented as an R-based implementation. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Bash",
        slug: "bash",
        level: "core",
        capability:
          "I use Bash to automate repeatable command-line tasks, development checks and build procedures. Explicit exit codes and small composable scripts make failed steps easier to detect.",
        evidence: `I include Bash in my documented technical toolkit, and published project build and verification instructions use command-line workflows; individual shell-script authorship is not assumed beyond the evidence. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "API design",
        slug: "api-design",
        level: "core",
        capability:
          "I design API boundaries around clear ownership of data, predictable validation and stable response behavior. A route name is not enough: the implementation must specify authorization, errors and effects on persisted records.",
        evidence: `MedLattice’s import and review APIs and MedCode’s canonical evaluation records demonstrate why I prioritize explicit API contracts and state transitions. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
    ],
  },
  {
    id: "frontend-interaction",
    title: "Frontend and interaction",
    /** Landing-card button label, verbatim from the copy master. */
    readMore: "Read frontend and interaction",
    summary: "I build clear interfaces for navigating data, reviewing records and understanding application status.",
    introduction:
      "I use interface technologies to make complex data workflows understandable. A useful interface is not merely responsive: it must reveal the state of a process, support review decisions and avoid implying that a result is more complete than its evidence allows.",
    howICheck:
      "I assess interfaces through keyboard reachability, clear loading and error states, meaningful component structure, consistent data presentation and browser-level tests. MedLattice and MedCode provide repository-supported web-interface work; React dashboard work also appears in my professional experience.",
    review:
      "When I review the interface, I check whether important content can be reached with a keyboard, whether layout works at narrow widths and whether the user can distinguish a real result from a loading or error state.",
    items: [
      {
        name: "React",
        slug: "react",
        level: "core",
        capability:
          "I use React to organize interactive interfaces into components with clear state and rendering behavior. I structure the interface around the user’s actual workflow, including results, error states and navigation.",
        evidence: `My CV records React dashboard work at ivolve Care and Support; MedLattice and MedCode document React-based interfaces, and VECTORA’s local report records a React 19 frontend. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "Next.js",
        slug: "next-js",
        level: "core",
        capability:
          "I use Next.js to structure React application routes, shared layouts and frontend builds. For portfolio and data-platform interfaces, predictable routing and reusable components matter more than unnecessary client complexity.",
        evidence: `MedLattice and MedCode list Next.js in their implemented stacks; the portfolio itself uses Next.js static export to GitHub Pages. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Tailwind CSS",
        slug: "tailwind-css",
        level: "core",
        capability:
          "I use Tailwind CSS for consistent spacing, typography, responsive behavior and design tokens. I still check the rendered interface for accessibility, legibility and unintended layout shifts.",
        evidence: `Tailwind CSS is used in the MedLattice and MedCode interfaces and in the portfolio. The existing site’s reusable keycap and panel styles also demonstrate CSS-level interaction design. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "HTML",
        slug: "html",
        level: "core",
        capability:
          "I use semantic HTML to give pages meaningful heading structure, links, forms, tables and navigation landmarks. Correct semantics support keyboard behavior and assistive technologies.",
        evidence: `HTML appears in my CV and underpins my React/Next.js frontends. I treat automated accessibility checks as useful evidence, not a substitute for every manual screen-reader test. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "CSS",
        slug: "css",
        level: "core",
        capability:
          "I use CSS for responsive layout, visual hierarchy and interaction feedback. Grid, Flexbox, custom properties and reduced-motion queries let me add design without changing the meaning of content.",
        evidence: `My CV lists CSS and the portfolio uses a bespoke design system; I distinguish styling quality from functional correctness and test both. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "React Native (Expo)",
        slug: "react-native",
        level: "core",
        capability:
          "I use React Native with Expo as part of my mobile-development toolkit. Its shared React component model can support mobile-first applications while platform interaction still needs device-specific checking.",
        evidence: `I include React Native (Expo) in my documented skill set. None of the featured project evidence establishes a shipped mobile application, so I do not claim one. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Expo Router",
        slug: "expo-router",
        level: "core",
        capability:
          "I use Expo Router concepts for organizing mobile screens and navigation in the React Native ecosystem. Clear route structure matters on mobile just as it does on the web.",
        evidence: `I include Expo Router in my documented skill set. I do not claim a production deployment or a published Expo mobile application in the featured case studies. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Bootstrap",
        slug: "bootstrap",
        level: "core",
        capability:
          "I use Bootstrap as a familiar CSS component and responsive-layout toolkit when it suits an application’s constraints. I assess whether its default behavior is appropriate rather than applying components without review.",
        evidence: `I include Bootstrap in my documented skill set. The featured projects primarily document custom React and Tailwind-based frontend interfaces. ${keepClaim}`,
        related: [relatedExperience],
      },
    ],
  },
  {
    id: "data-analytics",
    title: "Data engineering and analytics",
    /** Landing-card button label, verbatim from the copy master. */
    readMore: "Read data engineering and analytics",
    summary:
      "I prepare, validate, preserve and analyze data with attention to definitions, provenance and reproducibility.",
    introduction:
      "I work with data as an engineering material that needs types, definitions, provenance and quality gates before interpretation. Structured datasets become dependable when transformations can be repeated and discrepancies are visible rather than silently discarded.",
    howICheck:
      "I check source capture, normalization rules, SQL constraints, quarantine counts, denominators and evaluation data. MedLattice demonstrates source-to-publication quality controls; the VECTORA engineering report documents locally executed data integrations and analytics.",
    review:
      "When I review an analytical output, I check the source, transformation steps, record counts and denominators. I also examine what was excluded, quarantined or unavailable before interpreting the result.",
    items: [
      {
        name: "PostgreSQL",
        slug: "postgresql",
        level: "core",
        capability:
          "I use PostgreSQL to persist structured data with constraints, indexes and transactions. For auditable workflows, database rules are a second line of protection against inconsistent application state.",
        evidence: `MedLattice and MedCode use PostgreSQL 17; the VECTORA report documents relational geography, indicator and provenance models in its locally tested stack. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "Pandas",
        slug: "pandas",
        level: "core",
        capability:
          "I use Pandas to inspect, normalize, join and summarize tabular records. I preserve missingness and denominator definitions so a tidy table does not hide data-quality problems.",
        evidence: `MedLattice uses Pandas for quality metrics. My GenMD evaluation work and the VECTORA engineering report also document Pandas-supported data workflows. ${keepClaim}`,
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "NumPy",
        slug: "numpy",
        level: "core",
        capability:
          "I use NumPy for array-based numerical operations and repeatable synthetic test data. Seeded generation is valuable when the same inputs must produce checkable results across runs.",
        evidence: `MedLattice describes deterministic NumPy-generated synthetic records; the VECTORA report documents a Python/Pandas/NumPy analytical backend. ${keepClaim}`,
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "scikit-learn",
        slug: "scikit-learn",
        level: "core",
        capability:
          "I use scikit-learn for statistical and machine-learning workflows, including baseline comparisons and validation procedures. I separate a fitted result from evidence that it generalizes.",
        evidence: `I include scikit-learn in my documented toolkit and appears in the locally verified VECTORA backend. I do not claim that every analytics project trains a production ML model. ${keepClaim}`,
        related: [relatedVectora],
      },
      {
        name: "CSV/JSON ETL",
        slug: "csv-json-etl",
        level: "core",
        capability:
          "I use CSV and JSON ingestion workflows to transform source records into structured application data. I check field mapping, schema consistency, duplication and the difference between accepted and quarantined records.",
        evidence: `MedLattice implements synthetic CSV/JSON imports and source snapshots; my clinical data systems roles include SQL-backed ETL and data preparation. ${keepClaim}`,
        related: [relatedMedlattice],
      },
      {
        name: "Data-quality rules",
        slug: "data-quality-rules",
        level: "core",
        capability:
          "I use explicit data-quality rules to separate acceptable records from invalid, ambiguous or incomplete input. The reason for a rejection should remain inspectable, not disappear into a final count.",
        evidence: `MedLattice documents ten named validation rules, reviewed exceptions and an audit trail; VECTORA’s local report records quarantined rows and partial runs. ${keepClaim}`,
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Provenance (SHA-256 snapshots)",
        slug: "provenance",
        level: "core",
        capability:
          "I use content hashes and source snapshots to establish which input bytes produced a result. A stable digest detects changes to a recorded file but does not by itself prove the source was accurate.",
        evidence: `MedLattice archives byte-exact inputs with SHA-256, and the VECTORA local report records immutable raw snapshots and content hashes. ${keepClaim}`,
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Quality metrics",
        slug: "quality-metrics",
        level: "core",
        capability:
          "I use quality metrics to show coverage, validity and exceptions with clear denominators. Percentages without an explicit population can mislead, especially when some records are filtered or suppressed.",
        evidence: `MedLattice provides completeness, validity and quarantine reporting. VECTORA’s local data runs document source-specific coverage and missingness. ${keepClaim}`,
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Statistical reporting",
        slug: "statistical-reporting",
        level: "core",
        capability:
          "I use statistical reporting to describe distributions and uncertainty in context. I distinguish descriptive summaries from forecasts and causal claims.",
        evidence: `My eHealth Africa background includes surveillance summaries; VECTORA’s local report covers geographic indicators, uncertainty flags and conditional forecasting. ${keepClaim}`,
        related: [relatedVectora],
      },
      {
        name: "Healthcare Analytics",
        slug: "healthcare-analytics",
        level: "core",
        capability:
          "I apply data engineering and statistical reasoning to healthcare questions, from clinical-data quality and reporting to geographically contextualized public-health indicators. I distinguish an analytical visualization from the validation and source context needed to interpret it.",
        evidence: `My clinical software and data work connects this area to MedLattice’s synthetic quality reporting and VECTORA’s locally tested population-health indicator workflows. ${keepClaim}`,
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Biostatistics",
        slug: "biostatistics",
        level: "core",
        capability:
          "I use biostatistical reasoning to question denominators, confidence intervals and the practical meaning of differences between health indicators. Data preparation and statistical interpretation must be documented separately.",
        evidence: `I include biostatistics in my documented background, and the VECTORA local report describes public-health indicator comparisons with published uncertainty and suppression flags. ${keepClaim}`,
        related: [relatedVectora],
      },
    ],
  },
  {
    id: "healthcare-systems",
    title: "Healthcare systems and interoperability",
    /** Landing-card button label, verbatim from the copy master. */
    readMore: "Read healthcare systems and interoperability",
    summary:
      "I apply software engineering to clinical, laboratory and public-health data with documented exchange boundaries.",
    introduction:
      "I apply engineering methods to clinical and population-health data without treating a format label as proof of end-to-end interoperability. The same observations can lose meaning when units, identifiers, clinical context or geographic definitions are ignored.",
    howICheck:
      "I assess resource mappings, terminology scope, record relationships, data limitations and downstream interpretation. MedLattice documents a bounded FHIR R4 export; my CV records EHR, laboratory and DHIS2 work, while HL7 v2 and SMART on FHIR remain developing competencies.",
    review:
      "When I review this capability, I ask what the input represents clinically, which identifiers and units are preserved and which exchange operations have actually been implemented and validated.",
    items: [
      {
        name: "EHR and HMIS data",
        slug: "ehr-and-hmis-data",
        level: "core",
        capability:
          "I work with EHR and health-management information system data as structured records with identifiers, dates and clinical context. I treat missing or conflicting fields as a workflow issue requiring review.",
        evidence: `My Helium Health role included electronic patient-record review; my clinical software roles also involved structured healthcare datasets. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Laboratory data",
        slug: "laboratory-data",
        level: "core",
        capability:
          "I use laboratory data workflows to validate observations, units, timestamps and record relationships before analysis. A laboratory value can be syntactically valid while still being ambiguous in context.",
        evidence: `My microbiology background and Helium Health internship inform this area; MedLattice demonstrates synthetic laboratory ingestion and bounded Observation exports. ${keepClaim}`,
        related: [relatedMedlattice],
      },
      {
        name: "Synthetic FHIR R4 exports",
        slug: "synthetic-fhir-r4-exports",
        level: "core",
        capability:
          "I use a bounded FHIR R4 subset to express specific normalized clinical records as interoperable resources. I document supported resource types and references rather than claiming full FHIR-server compliance.",
        evidence: `MedLattice structurally validates Patient, Observation and DiagnosticReport exports with Bundle-level references. It does not claim FHIR search, write or full terminology services. ${keepClaim}`,
        related: [relatedMedlattice],
      },
      {
        name: "DHIS2-compatible exports",
        slug: "dhis2-compatible-exports",
        level: "core",
        capability:
          "I use DHIS2-compatible field mappings to support structured health reporting and reconciliation between reporting systems. Compatibility requires careful identifier and field mapping, not simply renaming columns.",
        evidence: `My eHealth Africa role records assisting with DHIS2-compatible exports and documenting mapping discrepancies. I do not claim to have built or hosted DHIS2 itself. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "HL7 v2",
        slug: "hl7-v2",
        level: "developing",
        capability:
          "I am developing my knowledge of HL7 v2 message-based clinical interoperability. I focus on message structure, segments, fields and the distinction between a documented standard and a validated integration.",
        evidence: `This is explicitly a developing competency in my CV. I do not claim a completed HL7 v2 production interface or message broker. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "SMART on FHIR",
        slug: "smart-on-fhir",
        level: "developing",
        capability:
          "I am developing my knowledge of SMART on FHIR application authorization and FHIR-access patterns. I distinguish the OAuth-based launch and permission model from a system that merely exports FHIR-shaped JSON.",
        evidence: `This is explicitly a developing competency. MedLattice’s bounded FHIR R4 exports must not be presented as proof of a working SMART on FHIR integration. ${keepClaim}`,
        related: [relatedMedlattice],
      },
    ],
  },
  {
    id: "security-delivery",
    title: "Security, reliability and delivery",
    /** Landing-card button label, verbatim from the copy master. */
    readMore: "Read security, reliability and delivery",
    summary:
      "I use server-side controls, tests, versioning and deployment processes to reduce unverified behavior.",
    introduction:
      "I treat security and verification as properties of service behavior, not decorative labels. Server-side controls, controlled execution, clear evidence and repeatable builds help me understand what a system is allowed to do and how I know it behaves correctly.",
    howICheck:
      "I assess authentication boundaries, role enforcement, failure handling, regression tests, artifacts and operational reproducibility. MedCode documents restricted execution and immutable evidence; MedLattice documents role-aware workflows and automated validation.",
    review:
      "When I review this part of a system, I ask what is enforced at the server, how failures are recorded and which tests or operations establish the claimed level of assurance.",
    items: [
      {
        name: "Server-side RBAC",
        slug: "server-side-rbac",
        level: "core",
        capability:
          "I use role-based access control to keep authorization in the server rather than relying on hidden client controls. Every sensitive action should verify permissions against its actual operation and resource.",
        evidence: `MedLattice documents data engineer, analyst and reviewer administrator roles and server-side checks; MedCode controls who may invoke restricted evaluation operations. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Hashed sessions and scrypt",
        slug: "hashed-sessions-and-scrypt",
        level: "core",
        capability:
          "I use hashed session handling and password-based key-derivation concepts to limit the value of exposed credentials and stored session data. I distinguish a secure design from an independently audited authentication system.",
        evidence: `I include hashed sessions and scrypt among my documented security skills. MedLattice documents authentication controls, but I do not claim external penetration-testing certification. ${keepClaim}`,
        related: [relatedMedlattice],
      },
      {
        name: "Audit trails",
        slug: "audit-trails",
        level: "core",
        capability:
          "I use audit records to preserve who changed a decision, when it happened and which source record was involved. Append-only histories make later review more trustworthy than mutable status fields alone.",
        evidence: `MedLattice records import and review events; MedCode documents append-only verdicts, audits and content-addressed evidence. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Server-side validation",
        slug: "server-side-validation",
        level: "core",
        capability:
          "I validate inputs at service boundaries and, where appropriate, enforce important invariants again at the database layer. Frontend checks can improve usability but cannot be the security authority.",
        evidence: `My clinical API roles record validation work; MedLattice includes FastAPI/Pydantic checks and database constraints. ${keepClaim}`,
        related: [relatedMedlattice],
      },
      {
        name: "OAuth 2.0",
        slug: "oauth-2-0",
        level: "core",
        capability:
          "I use OAuth 2.0 concepts to reason about delegated access, scopes and token boundaries. An authorization flow needs correct server-side enforcement and threat modeling, not just a login button.",
        evidence: `I include OAuth 2.0 in my documented security toolkit. I do not claim a named third-party OAuth integration in a featured project unless the repository documents one. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "JWT",
        slug: "jwt",
        level: "core",
        capability:
          "I use JWT as one possible signed-token format and assess its issuer, audience, expiry and verification requirements. A token format does not replace authorization policy.",
        evidence: `I include JWT in my documented security toolkit. The public case studies focus on server-side role controls, so I do not overstate a specific JWT deployment. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "pytest",
        slug: "pytest",
        level: "core",
        capability:
          "I use pytest to turn backend requirements into repeatable unit, integration, API and security checks. Test outcomes are meaningful only alongside the version and environment that produced them.",
        evidence: `MedLattice documents 129 passing pytest tests; MedCode documents 93 backend tests in its original verification environment; VECTORA’s local report records 106 backend tests. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "Jest",
        slug: "jest",
        level: "core",
        capability:
          "I use Jest to check JavaScript and TypeScript units with deterministic fixtures and controlled expectations. I keep unit-test evidence separate from full browser verification.",
        evidence: `MedLattice documents 5 Jest tests and MedCode documents 12 Jest tests in their recorded verification environments. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Playwright",
        slug: "playwright",
        level: "core",
        capability:
          "I use Playwright for browser-level flows, navigation and interface regression checks. It helps expose failures that static type checking and unit tests cannot reveal.",
        evidence: `MedLattice records 7 Playwright scenarios; MedCode records 14 checks; VECTORA’s local report documents 117 browser tests. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "Docker Compose configuration",
        slug: "docker-compose-configuration",
        level: "core",
        capability:
          "I use Docker Compose configuration to define cooperating services, networks and environment expectations in a reproducible way. A valid configuration is not the same as a verified clean-machine deployment.",
        evidence: `MedLattice and MedCode include Docker Compose documentation but their earlier publication evidence did not confirm a clean-machine run. VECTORA’s local report says its Compose stack was authored but not executed. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "GitHub Actions",
        slug: "github-actions",
        level: "core",
        capability:
          "I use GitHub Actions to automate linting, tests, builds and release checks with versioned workflow files. A pipeline definition is only operationally verified after it runs on the target service.",
        evidence: `The portfolio has a reported successful GitHub Pages workflow. VECTORA’s local report says its GitHub Actions workflow was rehearsed locally, not run on GitHub. ${keepClaim}`,
        related: [relatedVectora],
      },
      {
        name: "Git and GitHub",
        slug: "git-and-github",
        level: "core",
        capability:
          "I use Git to preserve incremental changes and GitHub to make source and engineering evidence inspectable. Clear commit history supports review and avoids silently replacing earlier work.",
        evidence: `MedLattice and MedCode have public repositories, while VECTORA’s separate local report records 16 commits pending publication. ${keepClaim}`,
        related: [relatedMedlattice, relatedMedcode, relatedVectora],
      },
      {
        name: "Linux",
        slug: "linux",
        level: "core",
        capability:
          "I use Linux as a development and verification environment for command-line builds, test services and automation. I document environment assumptions so evidence can be interpreted correctly.",
        evidence: `The public project reports document Linux-based verification environments; I do not equate a test host with an independently managed production platform. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Kubernetes",
        slug: "kubernetes",
        level: "core",
        capability:
          "I understand Kubernetes fundamentals, including deployment patterns and service orchestration concepts, and continue developing that knowledge. Configuration familiarity is not evidence of administering a production cluster.",
        evidence: `My ivolve Care and Support role records exploring Kubernetes deployment patterns. I explicitly describe this as fundamentals. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "AWS",
        slug: "aws",
        level: "core",
        capability:
          "I include AWS in my infrastructure toolkit and evaluate cloud-service choices against access control, reproducibility and operational requirements. A service name alone is not proof of an architecture deployed there.",
        evidence: `I include AWS in my documented infrastructure toolkit. None of the featured project evidence is presented as confirmation of a production AWS deployment. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Vercel",
        slug: "vercel",
        level: "core",
        capability:
          "I include Vercel among frontend deployment platforms I know and distinguish static publishing from server-backed application hosting. Route behavior and environment controls must match the host.",
        evidence: `I include Vercel in my documented frontend deployment toolkit. This portfolio uses GitHub Pages, and I do not claim a Vercel production deployment for VECTORA. ${keepClaim}`,
        related: [relatedVectora],
      },
    ],
  },
  {
    id: "ai-evaluation",
    title: "AI and machine learning evaluation",
    /** Landing-card button label, verbatim from the copy master. */
    readMore: "Read AI and machine learning evaluation",
    summary:
      "I design reproducible evaluation workflows and use evidence to judge models, code and failure modes.",
    introduction:
      "I approach model evaluation by separating the task definition from the system being judged. A credible score needs controlled inputs, explicit criteria, reliable reference behavior and visibility into failures.",
    howICheck:
      "My GenMD work covers clinical AI benchmarks and evaluation pipelines. MedCode Assurance Lab provides a reproducible software-assurance case study with independent tests, deterministic verdicts and 52 recorded replay demonstrations.",
    review:
      "When I assess a model or coding system, I ask who defined the expected answer, what inputs were controlled, how failures are classified and whether the evidence can be reproduced.",
    items: [
      {
        name: "PyTorch",
        slug: "pytorch",
        level: "core",
        capability:
          "I use PyTorch in model assessment workflows where tensor-based computation and controlled inference are needed. I care about repeatable inputs and interpretation of outputs more than a model score in isolation.",
        evidence: `My GenMD experience explicitly records Python evaluation pipelines using PyTorch and comparisons across model runs. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Hugging Face Transformers",
        slug: "hugging-face-transformers",
        level: "core",
        capability:
          "I use Hugging Face Transformers to work with pretrained model interfaces and evaluation workloads. Model version, tokenizer behavior and task setup must be recorded to interpret results.",
        evidence: `My GenMD role records Transformers-based evaluation pipelines for clinical AI tasks, alongside reproducible reports. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "LangChain",
        slug: "langchain",
        level: "core",
        capability:
          "I use LangChain concepts within tool-using and model-connected workflows and assess how each component affects retrieval, context and response behavior. Framework integration does not itself establish factual correctness.",
        evidence: `I include LangChain in my documented AI toolkit. I do not claim that MedCode’s deterministic verdict engine was implemented in LangChain. ${keepClaim}`,
        related: [relatedMedcode],
      },
      {
        name: "FAISS",
        slug: "faiss",
        level: "core",
        capability:
          "I use FAISS concepts for efficient similarity search in embedding-based workflows. Retrieval candidates require relevance checks and an evaluation strategy before they can support reliable answers.",
        evidence: `I include FAISS in my documented AI toolkit. The featured public project evidence does not establish a deployed FAISS service, so I do not claim one. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "MLflow",
        slug: "mlflow",
        level: "core",
        capability:
          "I use MLflow concepts for recording model parameters, artifacts and experiment comparison. Tracking an experiment makes it inspectable but does not replace independent evaluation.",
        evidence: `I include MLflow in my documented AI toolkit. I do not attach unverified MLflow experiment results to the featured projects. ${keepClaim}`,
        related: [relatedExperience],
      },
      {
        name: "Controlled coding-agent evaluation",
        slug: "controlled-coding-agent-evaluation",
        level: "core",
        capability:
          "I evaluate coding-agent outputs against controlled tasks, approved inputs and independent acceptance checks. The result must follow an explicit adjudication policy rather than a persuasive explanation from the agent.",
        evidence: `MedCode Assurance Lab documents trusted-sample restrictions, hash-pinned task manifests and four deterministic verdict categories. ${keepClaim}`,
        related: [relatedMedcode],
      },
      {
        name: "Deterministic benchmarks and oracles",
        slug: "deterministic-benchmarks-and-oracles",
        level: "core",
        capability:
          "I use independently specified tests as oracles to decide whether software behavior meets a requirement. Determinism matters when repeated runs should not change the decision without a changed input or policy.",
        evidence: `MedCode documents a 12-task benchmark, independent behavioral oracles and PASS, FAIL, CRITICAL_FAIL and INVALID_RUN outcomes. ${keepClaim}`,
        related: [relatedMedcode],
      },
      {
        name: "Reproducible evaluation design",
        slug: "reproducible-evaluation-design",
        level: "core",
        capability:
          "I design evaluations with versioned criteria, repeatable fixtures and traceable evidence. I separate a fresh execution result from a historical test record.",
        evidence: `My GenMD role records reproducible model reports; MedCode documents 52 recorded sanitized replays and versioned evaluation evidence. ${keepClaim}`,
        related: [relatedMedcode],
      },
      {
        name: "Evidence management",
        slug: "evidence-management",
        level: "core",
        capability:
          "I organize evaluations so inputs, decisions, outputs and limitations can be reviewed together. A dashboard should present the canonical record rather than an independently editable summary.",
        evidence: `MedCode’s CLI, REST API and dashboard reference canonical evidence, with append-only records and content-addressed artifacts. ${keepClaim}`,
        related: [relatedMedcode],
      },
    ],
  },
];

/** Expertise landing copy, transcribed verbatim from the copy master. */
export const skillsLanding = {
  h1: "Technical expertise",
  introduction:
    "I use programming languages, frameworks and data systems as parts of a larger engineering process. Here I explain what each capability does, how I apply it, where it connects to my work and what I have not claimed to implement. The six categories below lead to detailed technical reading pages, and every badge opens its matching explanation.",
  sectionHeading: "Explore by engineering purpose",
  statusNote:
    "I label HL7 v2 and SMART on FHIR as developing competencies and Kubernetes as fundamentals. A skill listed in my CV is not automatically evidence that I deployed it in one of the public projects.",
  /** Detail-page shared labels. */
  capabilitiesHeading: "Capabilities in this area",
  backLabel: "Back to Expertise",
} as const;

export function getCategory(id: string): SkillCategory | undefined {
  return skills.find((category) => category.id === id);
}

/**
 * Resolve a skill badge label to its unique reading destination
 * (/skills/{category}/#{slug}) so every navigable badge opens the exact
 * corresponding subsection.
 */
export function skillHref(label: string): string | undefined {
  for (const category of skills) {
    const item = category.items.find((skill) => skill.name === label);
    if (item) {
      return `/skills/${category.id}/#${item.slug}`;
    }
  }
  return undefined;
}

/**
 * Owner-approved hero Core Stack (31 December 2026 instruction), in the exact
 * display order. Docker links to the documented Docker Compose configuration
 * section, which is where that competency is recorded.
 */
export const coreStack = [
  "Python",
  "TypeScript",
  "JavaScript",
  "FastAPI",
  "React",
  "Next.js",
  "PostgreSQL",
  "SQL",
  "Pandas",
  "NumPy",
  "PyTorch",
  "Docker",
] as const;

const coreStackDestinations: Record<string, string> = {
  Docker: "/skills/security-delivery/#docker-compose-configuration",
};

/** Resolve a Core Stack badge to its exact anchored reading destination. */
export function coreStackHref(label: string): string {
  const override = coreStackDestinations[label];
  if (override) {
    return override;
  }
  return skillHref(label) ?? "/skills/";
}
