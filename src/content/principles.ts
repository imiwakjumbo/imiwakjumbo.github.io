import type { SkillLink } from "@/content/skills";

export type Principle = {
  title: string;
  anchor: string;
  /** Card excerpt on the About page. */
  excerpt: string;
  whatILookFor: string;
  whyItMatters: string;
  howIAssessIt: string;
  whereMyWorkShowsIt: string;
  related: SkillLink[];
};

const relatedExperience: SkillLink = { label: "Professional experience", href: "/experience/" };
const relatedMedlattice: SkillLink = { label: "MedLattice", href: "/projects/medlattice/" };
const relatedMedcode: SkillLink = {
  label: "MedCode Assurance Lab",
  href: "/projects/medcode-assurance-lab/",
};
const relatedVectora: SkillLink = { label: "VECTORA", href: "/projects/vectora/" };

/**
 * Six engineering principles in engineering-first order (owner decision,
 * January 2027). Each card on the About page links to its anchored section on
 * /principles/.
 */
export const principles: Principle[] = [
  {
    title: "Requirements become executable contracts",
    anchor: "executable-requirements",
    excerpt:
      "A requirement is only implemented when a specification, an interface and a test can show it.",
    whatILookFor:
      "I look for a requirement that can be turned into a specification, an interface and a test: what the software must do, what it must refuse and how someone will know it works.",
    whyItMatters:
      "Healthcare requirements arrive as workflow descriptions, not technical specifications. If a requirement never becomes an executable contract, whether it was implemented becomes a matter of opinion.",
    howIAssessIt:
      "I trace each requirement to the API contract, validation rule or acceptance test that enforces it, and check that the test fails when the behaviour is broken.",
    whereMyWorkShowsIt:
      "At Atlanai AI I convert healthcare workflow requirements into technical specifications and acceptance criteria. MedLattice's ten named validation rules and MedCode's benchmark tasks each began as written requirements with explicit expected behaviour.",
    related: [relatedExperience, relatedMedlattice, relatedMedcode],
  },
  {
    title: "Clear boundaries and maintainable architecture",
    anchor: "clear-application-boundaries",
    excerpt:
      "Frontend, backend and database responsibilities stay separated, so a change stays local.",
    whatILookFor:
      "I look for frontend, backend and database responsibilities that are separated cleanly, with narrow interfaces between modules so that a change stays local.",
    whyItMatters:
      "Applications that mix interface logic, business rules and persistence become expensive to change and hard to test. Clear boundaries are what let a team modify one part without breaking another.",
    howIAssessIt:
      "I review module structure, API contracts and data-access layers, and check that service functions can be tested without the interface or the database.",
    whereMyWorkShowsIt:
      "MedLattice is a modular monolith with distinct authentication, import, validation, review, FHIR and audit modules behind a FastAPI service layer. MedCode places a command-line interface, an API and a dashboard over one canonical record. This portfolio separates typed content from its components.",
    related: [relatedMedlattice, relatedMedcode],
  },
  {
    title: "Security enforced at the server",
    anchor: "security-at-the-server",
    excerpt:
      "Authentication, authorisation and validation live where requests actually read or change data.",
    whatILookFor:
      "I look for authentication, authorisation and input validation enforced where requests actually read or change data, independently of anything the interface hides.",
    whyItMatters:
      "A control that exists only in the interface is not a security boundary. A direct API call or a malformed request bypasses whatever the frontend assumed.",
    howIAssessIt:
      "I inspect role checks, request validation, audit events and the tests that exercise denied behaviour, and I distinguish documented controls from an external security audit.",
    whereMyWorkShowsIt:
      "MedLattice enforces server-side roles and audited review actions. MedCode restricts execution to reviewed trusted samples and keeps general patch execution disabled. At Atlanai AI I define acceptance criteria for authentication and access boundaries. None of this work is described as externally security-certified.",
    related: [relatedMedlattice, relatedMedcode, relatedExperience],
  },
  {
    title: "Testing and evidence before release",
    anchor: "evidence-over-assertion",
    excerpt:
      "Automated tests, a recorded result tied to a commit and a pipeline that runs them first.",
    whatILookFor:
      "I look for automated tests that cover units, APIs and browser flows, a recorded result tied to a specific commit and environment, and a pipeline that runs them before release.",
    whyItMatters:
      "A change can look correct on one example and still break an edge case, an access rule or earlier behaviour. A confident description of a feature is not evidence that it works.",
    howIAssessIt:
      "I review test coverage, recorded results, environment qualifiers and CI status, and I report what was not exercised and when the evidence was recorded.",
    whereMyWorkShowsIt:
      "MedLattice and MedCode document their test counts against named public commits. VECTORA's GitHub Actions workflow runs backend, frontend, deployed end-to-end and secret-scan jobs on every push, and this portfolio's own build runs lint, type checks and hundreds of browser tests before deployment.",
    related: [relatedMedlattice, relatedMedcode, relatedVectora],
  },
  {
    title: "Bounded healthcare interoperability",
    anchor: "interoperability-with-limits",
    excerpt:
      "State exactly which resources, operations and standards a system supports, and which it does not.",
    whatILookFor:
      "I look for a precise statement of which resources, operations and standards a system supports, and which it does not.",
    whyItMatters:
      "Healthcare systems exchange records that are well formed but misread because identifiers, units or context differ. A format label is not proof of interoperability.",
    howIAssessIt:
      "I compare produced resources against their schemas, check references and test the supported operations end to end, then record the exclusions.",
    whereMyWorkShowsIt:
      "MedLattice validates a bounded FHIR R4 subset of Patient, Observation and DiagnosticReport resources and documents that FHIR search, write and terminology services are out of scope. At eHealth Africa I documented DHIS2-compatible field-mapping discrepancies rather than assuming compatibility.",
    related: [relatedMedlattice, relatedExperience],
  },
  {
    title: "Traceability and honest limits",
    anchor: "traceability-and-honest-limits",
    excerpt:
      "Every result traces back to its inputs, its code version and its environment; limits are stated.",
    whatILookFor:
      "I look for records that trace every result back to its inputs, its code version and its environment, and for documentation that states what is unverified.",
    whyItMatters:
      "Test counts and reports lose their meaning when the data, code and environment behind them cannot be identified. Stating limits is part of engineering quality, not an apology for it.",
    howIAssessIt:
      "I review source hashes, migration history, recorded environments and the limitation sections of each project, and separate executed checks from documented intentions.",
    whereMyWorkShowsIt:
      "MedLattice archives byte-exact source files with SHA-256 hashes. VECTORA keeps immutable raw snapshots and content hashes for every indicator series. Each case study on this site states its release and implementation limits.",
    related: [relatedMedlattice, relatedVectora, relatedMedcode],
  },
];

export const principlesPage = {
  h1: "What I look for in a system",
  introduction:
    "These are the engineering principles I apply when I design, build and review healthcare software. Each one is tied to a specific decision or a documented result in my work, so it can be checked rather than simply agreed with.",
  backLabel: "Back to About",
} as const;
