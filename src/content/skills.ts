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

export type SkillCategoryGroup = "primary" | "supporting";

export type SkillCategory = {
  id: string;
  title: string;
  /** Primary engineering disciplines, or the supporting AI evaluation group. */
  group: SkillCategoryGroup;
  /** Landing-card button label. */
  readMore: string;
  /** Landing-card intro on the expertise page. */
  summary: string;
  /** Detail-page introduction. */
  introduction: string;
  /** "How I check the work" paragraph on the detail page. */
  howICheck: string;
  items: SkillEntry[];
};

const relatedExperience: SkillLink = { label: "Professional experience", href: "/experience/" };
const relatedMedlattice: SkillLink = { label: "MedLattice", href: "/projects/medlattice/" };
const relatedMedcode: SkillLink = {
  label: "MedCode Assurance Lab",
  href: "/projects/medcode-assurance-lab/",
};
const relatedVectora: SkillLink = { label: "VECTORA", href: "/projects/vectora/" };
const relatedAllProjects: SkillLink[] = [relatedMedlattice, relatedMedcode, relatedVectora];

/**
 * Expertise taxonomy (owner decision, January 2027), aligned with the final
 * CV's technical skills list. Six primary engineering disciplines in order,
 * followed by one supporting capability group. Every entry states a
 * capability, the evidence behind it and where the claim stops. The final CV
 * is the authority: technologies absent from it are not listed, and
 * familiarity-level items are labelled as such rather than inflated.
 */
export const skills: SkillCategory[] = [
  {
    id: "software-engineering-architecture",
    title: "Software Engineering & Architecture",
    group: "primary",
    readMore: "Read about software engineering and architecture",
    summary:
      "I turn healthcare requirements into modular, maintainable applications with explicit API contracts, validated inputs and predictable behaviour.",
    introduction:
      "I approach healthcare software as an engineering discipline: understand the requirement, define the contract, structure the application so that changes stay local, and make failures visible and diagnosable. This category covers the software engineering and architecture competencies I apply before any framework is chosen.",
    howICheck:
      "I review requirements against the implemented behaviour, check that module boundaries and API contracts are explicit, and trace validation, error handling and transaction rules through the code and the tests that protect them.",
    items: [
      {
        name: "Software requirements",
        slug: "software-requirements",
        level: "core",
        capability:
          "I translate healthcare workflow requirements into technical specifications, user stories, service interfaces and implementation priorities so that each requirement can be built and verified.",
        evidence:
          "At Atlanai AI I convert biomedical and healthcare workflow requirements into technical specifications and acceptance criteria. Each portfolio project began from a written requirements and scope definition that its tests are traced back to.",
        related: [relatedExperience, ...relatedAllProjects],
      },
      {
        name: "Modular design",
        slug: "modular-design",
        level: "core",
        capability:
          "I structure applications as modules with clear responsibilities and narrow interfaces, so that a change in one area does not ripple through the rest of the system.",
        evidence:
          "MedLattice is built as a modular monolith with authentication, import, validation, review, FHIR, analytics and audit modules. MedCode separates a command-line interface, a REST API and a dashboard around one canonical evaluation record.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "REST API contracts",
        slug: "rest-api-contracts",
        level: "core",
        capability:
          "I define REST contracts explicitly: resources, methods, request and response schemas, status codes and error formats, so that frontend and backend work against the same agreement.",
        evidence:
          "MedLattice and MedCode expose FastAPI-backed HTTP interfaces with Pydantic schemas. At Atlanai AI I design TypeScript-compatible API contracts that connect healthcare features across the frontend and backend.",
        related: [relatedMedlattice, relatedMedcode, relatedExperience],
      },
      {
        name: "Application architecture",
        slug: "application-architecture",
        level: "core",
        capability:
          "I make architecture decisions at the level the application needs: layered services, a modular monolith or separate frontend and backend, chosen for maintainability rather than novelty.",
        evidence:
          "The three portfolio applications share a consistent architecture: a React or Next.js interface, a Python service layer and PostgreSQL persistence behind explicit API boundaries. At Atlanai AI I contribute to architecture and integration review.",
        related: [...relatedAllProjects, relatedExperience],
      },
      {
        name: "Backend service integration",
        slug: "backend-service-integration",
        level: "core",
        capability:
          "I connect services through documented interfaces, handling timeouts, validation failures and version differences instead of assuming that every dependency behaves.",
        evidence:
          "At ivolve Care and Support I developed services that connected clinical surveillance records with downstream consumers. MedCode integrates a task registry, a restricted coordinator and an evidence store behind one API.",
        related: [relatedExperience, relatedMedcode],
      },
      {
        name: "Input validation",
        slug: "input-validation",
        level: "core",
        capability:
          "I validate every input at the service boundary with schema-based rules, reject malformed requests early with actionable errors, and enforce important invariants again in the database.",
        evidence:
          "MedLattice applies a schema preflight and ten named validation rules before any record is accepted. At Reliance Health and ivolve Care and Support I added reusable checks for identifiers, formats and duplicates.",
        related: [relatedMedlattice, relatedExperience],
      },
      {
        name: "Error handling",
        slug: "error-handling",
        level: "core",
        capability:
          "I design predictable error responses and logging so that failures are diagnosable, safe to retry where appropriate and never silently accepted.",
        evidence:
          "VECTORA's API uses a stable error envelope with request identifiers. At Reliance Health I contributed predictable error responses for invalid or incomplete records.",
        related: [relatedVectora, relatedExperience],
      },
      {
        name: "Transactional integrity",
        slug: "transactional-integrity",
        level: "core",
        capability:
          "I use database transactions and constraints to keep related writes consistent, so that a partially completed operation cannot leave the application in a contradictory state.",
        evidence:
          "MedLattice publishes normalised records, their validated FHIR bundle and an output hash together in a single transaction, backed by PostgreSQL constraints.",
        related: [relatedMedlattice],
      },
      {
        name: "Maintainability",
        slug: "maintainability",
        level: "core",
        capability:
          "I write and review code for readability, typed interfaces and testability, and document what has been implemented so that the next engineer can change the system safely.",
        evidence:
          "At Atlanai AI I review integration points, endpoint behaviour and implementation trade-offs with platform developers. Each portfolio repository documents its architecture, decisions and test evidence.",
        related: [relatedExperience, ...relatedAllProjects],
      },
      {
        name: "Java",
        slug: "java",
        level: "core",
        capability:
          "I use Java as a general-purpose programming language in my toolkit; its compiled type system and explicit interfaces reinforce the habits I apply when designing typed services.",
        evidence:
          "My programming certification covered Python and Java. None of the three portfolio applications is a Java application, so I list Java as a programming language rather than a project claim.",
        related: [relatedExperience],
      },
      {
        name: "Bash",
        slug: "bash",
        level: "core",
        capability:
          "I use Bash for repeatable command-line tasks, local automation and build steps, with explicit exit codes so that failures are visible.",
        evidence:
          "The portfolio's build and verification commands run through npm scripts and shell commands, and VECTORA documents a Makefile-driven local workflow.",
        related: [relatedVectora],
      },
    ],
  },
  {
    id: "frontend-interaction",
    title: "Full-Stack Frontend Development",
    group: "primary",
    readMore: "Read about full-stack frontend development",
    summary:
      "I build accessible, responsive React and Next.js interfaces with typed API integration, clear loading and error states, and components that reflect real healthcare workflows.",
    introduction:
      "A useful interface shows the state of a process, supports the decisions a user has to make and never implies that a result is more complete than its evidence allows. I build frontends as the presentation layer of a full-stack application, designed against the same API contract the backend enforces.",
    howICheck:
      "I review interfaces for keyboard reachability, readable states at narrow widths, typed client-server contracts and browser-level tests that exercise the real flows.",
    items: [
      {
        name: "React",
        slug: "react",
        level: "core",
        capability:
          "I build interactive interfaces as components with explicit state and rendering behaviour, structured around the user's workflow and including loading, error and empty states.",
        evidence:
          "MedLattice and MedCode ship React-based dashboards and VECTORA a React single-page application. At ivolve Care and Support I built React components connected to backend endpoints.",
        related: [...relatedAllProjects, relatedExperience],
      },
      {
        name: "Next.js",
        slug: "next-js",
        level: "core",
        capability:
          "I use Next.js for application routing, shared layouts and production builds, keeping client-side complexity to what the interface genuinely needs.",
        evidence:
          "MedLattice and MedCode list Next.js in their implemented stacks, and this portfolio is itself a Next.js static export.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "TypeScript",
        slug: "typescript",
        level: "core",
        capability:
          "I use TypeScript to type frontend components, API clients and shared contracts so that interface mismatches surface at compile time rather than in production.",
        evidence:
          "MedLattice and MedCode document TypeScript interfaces, VECTORA has a TypeScript frontend with generated API types, and at Atlanai AI I design TypeScript-compatible API contracts.",
        related: [...relatedAllProjects, relatedExperience],
      },
      {
        name: "JavaScript",
        slug: "javascript",
        level: "core",
        capability:
          "I use JavaScript for browser behaviour and asynchronous communication with API services, and as the runtime for Node.js tooling and tests.",
        evidence:
          "My work with React, Node.js and browser-based systems is recorded across my roles; the featured frontends are written in TypeScript over JavaScript runtimes.",
        related: [relatedExperience],
      },
      {
        name: "Tailwind CSS",
        slug: "tailwind-css",
        level: "core",
        capability:
          "I use Tailwind CSS for consistent spacing, typography and responsive behaviour through design tokens, then check the rendered interface for accessibility and layout shift.",
        evidence:
          "Tailwind CSS is used in the MedLattice and MedCode interfaces and throughout this portfolio, including its reduced-motion and focus styles.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "HTML",
        slug: "html",
        level: "core",
        capability:
          "I write semantic HTML so that headings, landmarks, forms and tables carry meaning for keyboards and assistive technologies.",
        evidence:
          "This portfolio is scanned with automated accessibility checks on every route. I treat those scans as evidence that complements, rather than replaces, manual testing.",
        related: [relatedExperience],
      },
      {
        name: "CSS",
        slug: "css",
        level: "core",
        capability:
          "I use CSS Grid, Flexbox, custom properties and media queries for responsive layout, hierarchy and interaction feedback, including reduced-motion handling.",
        evidence:
          "The portfolio's keycap badges, illuminated panels and navigation are bespoke CSS, with reduced-motion alternatives defined for every animated effect.",
        related: [relatedExperience],
      },
      {
        name: "Reusable UI components",
        slug: "reusable-ui-components",
        level: "core",
        capability:
          "I build small, reusable components with clear props and single responsibilities so that screens stay consistent and changes propagate safely.",
        evidence:
          "MedLattice and MedCode reuse dashboard components for tables, review panels and status displays, and this portfolio is assembled from a small set of shared components.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Typed API integrations",
        slug: "typed-api-integrations",
        level: "core",
        capability:
          "I connect interfaces to backend services through typed clients and generated or shared schemas rather than untyped request calls.",
        evidence:
          "VECTORA generates its API types from the OpenAPI schema in CI before linting. MedLattice and MedCode document typed request and response models.",
        related: [...relatedAllProjects],
      },
      {
        name: "React Native (Expo)",
        slug: "react-native",
        level: "developing",
        capability:
          "I include React Native with Expo in my frontend toolkit for mobile-first applications that share React component patterns with the web.",
        evidence:
          "This is documented competence from my CV. None of the featured projects establishes a shipped mobile application, so I do not claim one.",
        related: [relatedExperience],
      },
      {
        name: "Expo Router",
        slug: "expo-router",
        level: "developing",
        capability:
          "I use Expo Router concepts for organising mobile screens and navigation within the React Native ecosystem.",
        evidence:
          "Documented competence only. I do not claim a published Expo application.",
        related: [relatedExperience],
      },
      {
        name: "Bootstrap",
        slug: "bootstrap",
        level: "developing",
        capability:
          "I use Bootstrap as a responsive component toolkit when a project's constraints suit it, reviewing its defaults rather than applying components uncritically.",
        evidence:
          "Documented competence. The featured projects use custom React and Tailwind CSS interfaces instead.",
        related: [relatedExperience],
      },
    ],
  },
  {
    id: "engineering-apis",
    title: "Backend Engineering & APIs",
    group: "primary",
    readMore: "Read about backend engineering and APIs",
    summary:
      "I design and build Python and Node.js backend services: validated REST endpoints, clear error behaviour, service integration and API contracts that frontend teams can rely on.",
    introduction:
      "Backend services carry the rules that cannot be trusted to the client. I build them so that inputs are validated at the boundary, failures are explicit and the API contract is inspectable before any consumer depends on it.",
    howICheck:
      "I assess backend work through request validation, API schemas, testable service functions, database constraints and clear error responses, backed by API and integration tests.",
    items: [
      {
        name: "Python",
        slug: "python",
        level: "core",
        capability:
          "I use Python for backend services, automation and test tooling, relying on its typing, module structure and libraries to keep services maintainable.",
        evidence:
          "Python is the backend language of all three portfolio projects and of my work at Reliance Health, ivolve Care and Support, eHealth Africa, GenMD and Atlanai AI.",
        related: [...relatedAllProjects, relatedExperience],
      },
      {
        name: "FastAPI",
        slug: "fastapi",
        level: "core",
        capability:
          "I use FastAPI to build typed HTTP endpoints with dependency injection, Pydantic validation and automatically generated API documentation.",
        evidence:
          "FastAPI is the service framework behind MedLattice, MedCode and VECTORA, and the stack I use for API design at Atlanai AI.",
        related: [...relatedAllProjects, relatedExperience],
      },
      {
        name: "Pydantic",
        slug: "pydantic",
        level: "core",
        capability:
          "I use Pydantic models to define request, response and domain schemas so that validation happens at the boundary and invalid data is rejected early.",
        evidence:
          "MedLattice and MedCode document Pydantic-backed request and domain models.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "REST",
        slug: "rest",
        level: "core",
        capability:
          "I design REST interfaces with explicit resources, methods, status codes and error payloads, which matters especially when clients must handle healthcare data errors correctly.",
        evidence:
          "I developed REST endpoints at ivolve Care and Support and design API contracts at Atlanai AI. MedLattice and MedCode expose FastAPI-backed HTTP interfaces.",
        related: [relatedExperience, relatedMedlattice, relatedMedcode],
      },
      {
        name: "OpenAPI",
        slug: "openapi",
        level: "core",
        capability:
          "I use OpenAPI schemas to make HTTP interfaces explicit and to generate typed clients, so that frontend and backend agree on the contract.",
        evidence:
          "VECTORA publishes an OpenAPI 3.1 schema with a drift check and generates its API types from it in CI.",
        related: [relatedVectora],
      },
      {
        name: "Node.js",
        slug: "node-js",
        level: "core",
        capability:
          "I use Node.js for JavaScript services, tooling and build pipelines where the ecosystem suits the task.",
        evidence:
          "At ivolve Care and Support I developed Node.js REST endpoints alongside Python services, and the Next.js frontends run on Node.js tooling.",
        related: [relatedExperience, relatedMedlattice],
      },
      {
        name: "Express.js",
        slug: "express-js",
        level: "developing",
        capability:
          "I use Express.js within my Node.js toolkit for routing, middleware and HTTP service composition, with input validation and access-control boundaries applied as middleware.",
        evidence:
          "Express.js is part of my documented technical toolkit. I do not attribute Express-specific work to the portfolio projects without repository evidence.",
        related: [relatedExperience],
      },
      {
        name: "psycopg 3",
        slug: "psycopg-3",
        level: "core",
        capability:
          "I use psycopg 3 to connect Python services to PostgreSQL with typed parameters, transactions and connection pooling.",
        evidence:
          "MedLattice's FastAPI services use psycopg 3 for PostgreSQL access.",
        related: [relatedMedlattice],
      },
      {
        name: "Celery",
        slug: "celery",
        level: "developing",
        capability:
          "I have familiarity with Celery for background task queues in Python services.",
        evidence:
          "Listed at familiarity level in my CV. No portfolio project claims a Celery deployment.",
        related: [relatedExperience],
      },
      {
        name: "WebSockets",
        slug: "websockets",
        level: "developing",
        capability:
          "I have familiarity with WebSockets for real-time, bidirectional communication between services and interfaces.",
        evidence:
          "Listed at familiarity level in my CV. No portfolio project claims a WebSocket deployment.",
        related: [relatedExperience],
      },
    ],
  },
  {
    id: "databases-integration",
    title: "Databases & Application Integration",
    group: "primary",
    readMore: "Read about databases and application integration",
    summary:
      "I design PostgreSQL-backed persistence and the integration workflows that move records between systems: schemas, constraints, transactions, migrations and validation at every boundary.",
    introduction:
      "Most healthcare application defects surface where data crosses a boundary: a service, a file, a database or another system. I make those boundaries explicit and testable, and treat the database as a second line of defence for application state.",
    howICheck:
      "I check schema constraints, transaction boundaries, query behaviour, migration scripts and the validation rules applied to imported or exchanged records.",
    items: [
      {
        name: "PostgreSQL",
        slug: "postgresql",
        level: "core",
        capability:
          "I use PostgreSQL to persist application data with constraints, indexes and transactions, treating database rules as a second line of defence for application state.",
        evidence:
          "All three portfolio applications use PostgreSQL, and at Atlanai AI I design PostgreSQL-backed application structures.",
        related: [...relatedAllProjects, relatedExperience],
      },
      {
        name: "SQL",
        slug: "sql",
        level: "core",
        capability:
          "I write SQL for application queries, reporting and integrity checks, paying attention to joins, constraints and the handling of incomplete records.",
        evidence:
          "SQL runs through my roles at eHealth Africa, Reliance Health, ivolve Care and Support and GenMD, and through the PostgreSQL-backed portfolio projects.",
        related: [relatedExperience, ...relatedAllProjects],
      },
      {
        name: "Relational schema design",
        slug: "relational-schema-design",
        level: "core",
        capability:
          "I design relational schemas that model healthcare records with explicit keys, references and constraints rather than relying on application code alone.",
        evidence:
          "MedLattice models imports, findings, review decisions and published resources with foreign keys and constraints. VECTORA documents relational geography, indicator and provenance models.",
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Constraints and transactions",
        slug: "constraints-and-transactions",
        level: "core",
        capability:
          "I enforce integrity with database constraints and wrap multi-step operations in transactions so that partial failures roll back cleanly.",
        evidence:
          "MedLattice publishes accepted records and their FHIR bundle atomically in one transaction.",
        related: [relatedMedlattice],
      },
      {
        name: "Migrations",
        slug: "migrations",
        level: "core",
        capability:
          "I manage schema change with versioned migration scripts so that database structure evolves alongside the codebase.",
        evidence:
          "VECTORA uses Alembic migrations as part of its backend stack.",
        related: [relatedVectora],
      },
      {
        name: "Query debugging",
        slug: "query-debugging",
        level: "core",
        capability:
          "I debug queries and data-access defects by tracing failures to reproducible cases and documenting the correction for maintainers.",
        evidence:
          "At Reliance Health I debugged database queries and backend processing defects, documenting reproducible issues and their fixes.",
        related: [relatedExperience],
      },
      {
        name: "CSV and JSON ingestion",
        slug: "csv-json-etl",
        level: "core",
        capability:
          "I build ingestion workflows that turn CSV and JSON files into validated application records, checking field mapping, schema consistency and duplicates.",
        evidence:
          "MedLattice implements synthetic CSV and JSON imports with schema preflight and repeat-safe behaviour. At eHealth Africa I supported structured field mapping for DHIS2-compatible exports.",
        related: [relatedMedlattice, relatedExperience],
      },
      {
        name: "Data validation",
        slug: "data-validation",
        level: "core",
        capability:
          "I separate acceptable records from invalid, ambiguous or incomplete input with explicit rules, and keep the reason for every rejection inspectable.",
        evidence:
          "MedLattice documents ten named validation rules and reviewed exceptions. VECTORA quarantines invalid rows and records per-run data-quality findings.",
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Provenance and hashing",
        slug: "provenance-and-hashing",
        level: "core",
        capability:
          "I record content hashes and source snapshots so that any published record can be traced back to the exact input that produced it.",
        evidence:
          "MedLattice archives byte-exact inputs with SHA-256 hashes. VECTORA records immutable raw snapshots and content hashes for every indicator series.",
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "Pandas",
        slug: "pandas",
        level: "core",
        capability:
          "I use Pandas as a supporting tool for inspecting and transforming tabular records inside application services and tests.",
        evidence:
          "MedLattice uses Pandas in its quality reporting, and VECTORA documents a Pandas-supported analytical backend.",
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "NumPy",
        slug: "numpy",
        level: "core",
        capability:
          "I use NumPy as a supporting tool for numerical operations inside application services, tests and quality reporting.",
        evidence:
          "MedLattice uses Pandas and NumPy to generate quality metrics with explicit denominators, and VECTORA documents NumPy in its analytical backend.",
        related: [relatedMedlattice, relatedVectora],
      },
      {
        name: "R",
        slug: "r",
        level: "developing",
        capability:
          "I have supporting experience with R for statistical scripting and health-data preparation.",
        evidence:
          "My eHealth Africa internship recorded introductory Python and R routines for surveillance reporting workflows. No portfolio project is an R implementation.",
        related: [relatedExperience],
      },
      {
        name: "MongoDB, Redis and Firebase",
        slug: "mongodb-redis-firebase",
        level: "developing",
        capability:
          "I have working knowledge of MongoDB, Redis and Firebase and can evaluate them against an application's persistence, caching and synchronisation needs.",
        evidence:
          "Listed at working-knowledge level in my CV. The portfolio applications use PostgreSQL, and I make no project claim for these stores.",
        related: [relatedExperience],
      },
    ],
  },
  {
    id: "healthcare-systems",
    title: "Healthcare Technology & Interoperability",
    group: "primary",
    readMore: "Read about healthcare technology and interoperability",
    summary:
      "I apply software engineering to clinical, laboratory and public-health systems: EHR and HMIS workflows, bounded synthetic FHIR R4 exports, DHIS2-compatible mapping and healthcare API integration.",
    introduction:
      "Healthcare software fails quietly when context, identifiers or units are lost between systems. I document exactly what an integration supports and what it does not, and treat a format label as a starting point rather than proof of interoperability.",
    howICheck:
      "I review resource mappings, record relationships, terminology assumptions and the limits of each exchange, and test the supported operations end to end.",
    items: [
      {
        name: "EHR and HMIS workflows",
        slug: "ehr-and-hmis-workflows",
        level: "core",
        capability:
          "I work with electronic health record and health-management information system workflows as structured records with identifiers, dates and clinical context, and treat missing or conflicting fields as a review problem rather than silently correcting them.",
        evidence:
          "My Helium Health internship covered electronic patient-record workflows, and my later roles built services that process structured healthcare datasets.",
        related: [relatedExperience],
      },
      {
        name: "Laboratory data",
        slug: "laboratory-data",
        level: "core",
        capability:
          "I handle laboratory records in software with attention to observations, units, timestamps and the relationships between specimens, results and reports.",
        evidence:
          "MedLattice processes synthetic laboratory records and exports bounded Observation and DiagnosticReport resources. My microbiology background informs the validation rules I apply.",
        related: [relatedMedlattice],
      },
      {
        name: "Synthetic FHIR R4 exports",
        slug: "synthetic-fhir-r4-exports",
        level: "core",
        capability:
          "I implement bounded FHIR R4 exports for specific normalised clinical records, documenting the supported resource types and references rather than claiming full FHIR-server compliance.",
        evidence:
          "MedLattice validates Patient, Observation and DiagnosticReport resources and Bundle references structurally. It does not claim FHIR search, write or terminology services.",
        related: [relatedMedlattice],
      },
      {
        name: "DHIS2-compatible exports",
        slug: "dhis2-compatible-exports",
        level: "core",
        capability:
          "I produce DHIS2-compatible field mappings for structured health reporting, where compatibility depends on careful identifier and field mapping rather than renaming columns.",
        evidence:
          "At eHealth Africa I assisted with DHIS2-compatible exports and documented mapping discrepancies. I do not claim to have built or hosted a DHIS2 instance.",
        related: [relatedExperience],
      },
      {
        name: "Healthcare API integration",
        slug: "healthcare-api-integration",
        level: "core",
        capability:
          "I integrate healthcare applications through documented APIs, handling authentication, validation, error states and version differences at the boundary.",
        evidence:
          "MedLattice and MedCode expose FastAPI-backed interfaces consumed by Next.js dashboards. VECTORA enforces coverage rules in its API so that England-only series are never presented as UK-wide.",
        related: [...relatedAllProjects],
      },
      {
        name: "HL7 v2",
        slug: "hl7-v2",
        level: "developing",
        capability:
          "I am developing familiarity with HL7 v2 message structure, segments and fields, and with the difference between a documented standard and a validated integration.",
        evidence:
          "Listed as developing familiarity in my CV. I claim no completed HL7 v2 production interface.",
        related: [relatedExperience],
      },
      {
        name: "SMART on FHIR",
        slug: "smart-on-fhir",
        level: "developing",
        capability:
          "I am developing familiarity with the SMART on FHIR authorisation and launch model for applications that access FHIR servers.",
        evidence:
          "Listed as developing familiarity in my CV. MedLattice's bounded FHIR exports must not be read as a SMART on FHIR integration.",
        related: [relatedMedlattice, relatedExperience],
      },
    ],
  },
  {
    id: "security-delivery",
    title: "Software Quality, Security & Deployment",
    group: "primary",
    readMore: "Read about software quality, security and deployment",
    summary:
      "I secure applications at the server, verify behaviour with automated tests and deliver through versioned workflows: pytest, Jest, Playwright, GitHub Actions and Docker.",
    introduction:
      "Quality and security are properties of how a service behaves, not labels. I enforce them where they cannot be bypassed: on the server, in the tests and in the pipeline that carries a change towards release.",
    howICheck:
      "I review authentication and role checks, the test suites and their recorded results, and the pipeline and packaging that carry a change to a working deployment.",
    items: [
      {
        name: "Role-based access control",
        slug: "role-based-access-control",
        level: "core",
        capability:
          "I enforce authorisation on the server so that every sensitive operation checks the caller's role against the actual resource, regardless of what the interface hides.",
        evidence:
          "MedLattice implements data engineer, analyst and reviewer administrator roles with server-side checks. At Atlanai AI I define acceptance criteria for authentication and access boundaries.",
        related: [relatedMedlattice, relatedExperience],
      },
      {
        name: "Audit trails",
        slug: "audit-trails",
        level: "core",
        capability:
          "I record who changed a decision, when and why in append-only audit records that later review can trust.",
        evidence:
          "MedLattice records import, review and publication events. MedCode appends verdicts and audits rather than modifying prior records.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "OAuth 2.0",
        slug: "oauth-2-0",
        level: "core",
        capability:
          "I use OAuth 2.0 concepts to reason about delegated access, scopes and token boundaries, with server-side enforcement behind every flow.",
        evidence:
          "Part of my documented security toolkit. I claim no named third-party OAuth integration in a portfolio project without repository evidence.",
        related: [relatedExperience],
      },
      {
        name: "JWT",
        slug: "jwt",
        level: "core",
        capability:
          "I treat JSON Web Tokens as one signed-token format and assess issuer, audience, expiry and verification requirements; a token format never replaces an authorisation policy.",
        evidence:
          "Part of my documented security toolkit. The portfolio case studies rely on server-side role controls.",
        related: [relatedExperience],
      },
      {
        name: "pytest",
        slug: "pytest",
        level: "core",
        capability:
          "I use pytest for unit, integration, API and security tests so that backend requirements become repeatable checks.",
        evidence:
          "MedLattice records 129 passing pytest tests and MedCode 93 backend tests, both recorded on 30 December 2026. VECTORA's repository documents 106 backend tests.",
        related: [...relatedAllProjects],
      },
      {
        name: "Jest",
        slug: "jest",
        level: "core",
        capability:
          "I use Jest for JavaScript and TypeScript unit tests with deterministic fixtures.",
        evidence:
          "MedLattice records 5 Jest tests and MedCode 12 Jest unit tests in their documented environments.",
        related: [relatedMedlattice, relatedMedcode],
      },
      {
        name: "Playwright",
        slug: "playwright",
        level: "core",
        capability:
          "I use Playwright for browser-level flows, accessibility and regression checks across desktop and mobile widths.",
        evidence:
          "MedLattice records 7 Playwright scenarios, MedCode 14 checks and VECTORA 117 tests including accessibility scans on every route. This portfolio's own suite runs on Playwright.",
        related: [...relatedAllProjects],
      },
      {
        name: "Postman",
        slug: "postman",
        level: "core",
        capability:
          "I use Postman to explore, document and test API requests during development and integration.",
        evidence:
          "Listed in my CV's quality and delivery toolkit, and used for manual API checks alongside the automated suites.",
        related: [relatedExperience],
      },
      {
        name: "Git and GitHub",
        slug: "git-and-github",
        level: "core",
        capability:
          "I use Git for incremental, reviewable history and GitHub for source, review and engineering evidence.",
        evidence:
          "All three portfolio projects and this site are public GitHub repositories with documented history.",
        related: [...relatedAllProjects],
      },
      {
        name: "GitHub Actions",
        slug: "github-actions",
        level: "core",
        capability:
          "I define CI workflows that lint, type-check, test and build so that a change is verified before it merges or deploys.",
        evidence:
          "VECTORA's workflow runs backend, frontend, deployed end-to-end and secret-scan jobs, all green on commit ccd45d0. This portfolio deploys through a GitHub Actions workflow.",
        related: [relatedVectora],
      },
      {
        name: "Linux",
        slug: "linux",
        level: "core",
        capability:
          "I use Linux as my development and verification environment for command-line builds, test services and automation.",
        evidence:
          "The portfolio projects record Linux-based verification environments. I do not equate a test host with a managed production platform.",
        related: [relatedExperience],
      },
      {
        name: "Docker",
        slug: "docker",
        level: "core",
        capability:
          "I containerise application services with Docker so that dependencies and runtime expectations are explicit and repeatable.",
        evidence:
          "At ivolve Care and Support I containerised selected services with Docker. MedLattice and MedCode provide Compose configurations that have not been verified on a clean machine.",
        related: [relatedExperience, relatedMedlattice, relatedMedcode],
      },
      {
        name: "Docker Compose",
        slug: "docker-compose-configuration",
        level: "core",
        capability:
          "I define cooperating services, networks and environment expectations in Docker Compose files for local and reference deployments.",
        evidence:
          "MedLattice and MedCode document Compose stacks that were not executed in their build environments. VECTORA's container image is defined but has not been built.",
        related: [...relatedAllProjects],
      },
      {
        name: "Kubernetes",
        slug: "kubernetes",
        level: "developing",
        capability:
          "I understand Kubernetes fundamentals, including deployment and service orchestration concepts, and continue developing that knowledge.",
        evidence:
          "My ivolve Care and Support role recorded exploratory Kubernetes work only. I do not claim production cluster administration.",
        related: [relatedExperience],
      },
      {
        name: "AWS",
        slug: "aws",
        level: "developing",
        capability:
          "I include AWS in my infrastructure toolkit and evaluate cloud services against access control, reproducibility and operational needs.",
        evidence:
          "Documented toolkit competence. No portfolio project claims a production AWS deployment.",
        related: [relatedExperience],
      },
      {
        name: "Vercel",
        slug: "vercel",
        level: "developing",
        capability:
          "I include Vercel among the frontend platforms I know, distinguishing static publishing from server-backed hosting.",
        evidence:
          "Documented toolkit competence. This portfolio is hosted on GitHub Pages and no Vercel deployment is claimed.",
        related: [relatedExperience],
      },
    ],
  },
  {
    id: "ai-evaluation",
    title: "AI Evaluation Tooling",
    group: "supporting",
    readMore: "Read about AI evaluation tooling",
    summary:
      "Supporting capability: Python-based evaluation tooling for clinical AI systems, developed at GenMD and applied in MedCode Assurance Lab.",
    introduction:
      "AI evaluation supports my engineering work rather than defining it. I build the Python tooling, executable benchmarks and deterministic checks that measure what a model or a coding agent actually did, and I report the results as engineering evidence.",
    howICheck:
      "I assess evaluation code by its reproducibility, the independence of its reference tests and the traceability of every result back to a pinned task and a recorded run.",
    items: [
      {
        name: "PyTorch",
        slug: "pytorch",
        level: "core",
        capability:
          "I use PyTorch in model-assessment workflows where controlled inference and repeatable inputs matter.",
        evidence:
          "My GenMD role records Python evaluation pipelines built on PyTorch.",
        related: [relatedExperience],
      },
      {
        name: "Hugging Face Transformers",
        slug: "hugging-face-transformers",
        level: "core",
        capability:
          "I work with pretrained model interfaces through Hugging Face Transformers, recording model versions, tokenisers and task setups so that results can be interpreted.",
        evidence:
          "My GenMD role records Transformers-based evaluation pipelines for clinical AI tasks.",
        related: [relatedExperience],
      },
      {
        name: "Deterministic test oracles",
        slug: "deterministic-test-oracles",
        level: "core",
        capability:
          "I use independently specified tests as oracles that decide deterministically whether software behaviour meets a requirement.",
        evidence:
          "MedCode implements PASS, FAIL, CRITICAL_FAIL and INVALID_RUN decisions using hash-pinned tasks and protected reference tests.",
        related: [relatedMedcode, relatedExperience],
      },
      {
        name: "Automated grading and failure analysis",
        slug: "automated-grading-and-failure-analysis",
        level: "core",
        capability:
          "I implement automated graders and structured rubrics, and analyse failure modes such as incorrect outputs or malformed tool calls, documenting actionable defects.",
        evidence:
          "At GenMD I implemented scoring functions and graders and investigated software and model failure modes for engineering review.",
        related: [relatedExperience, relatedMedcode],
      },
    ],
  },
];

export const skillsLanding = {
  h1: "Technical expertise",
  introduction:
    "I organise my expertise around the disciplines used to build healthcare software: software engineering and architecture, full-stack frontend development, backend engineering and APIs, databases and application integration, healthcare technology and interoperability, and software quality, security and deployment. Each category opens a reading page that explains every capability, the evidence behind it and where the claim stops.",
  sectionHeading: "Explore by engineering discipline",
  supportingHeading: "Supporting capability",
  supportingNote:
    "AI evaluation is a supporting capability rather than a professional identity. I developed it at GenMD and applied it in MedCode Assurance Lab, where it verifies healthcare software changes rather than positioning me as an AI specialist.",
  statusNote:
    "I label HL7 v2 and SMART on FHIR as developing familiarity, and Kubernetes, AWS and Vercel as toolkit-level competencies. A skill listed in my CV is not automatically evidence that I deployed it in one of the public projects; each entry says where the evidence stops.",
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
 * display order. Each badge resolves to its anchored reading destination.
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

/** Resolve a Core Stack badge to its exact anchored reading destination. */
export function coreStackHref(label: string): string {
  return skillHref(label) ?? "/skills/";
}
