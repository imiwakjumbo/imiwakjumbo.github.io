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

/**
 * Six engineering principles, transcribed verbatim from the approved website
 * copy master. Each card on the About page links to its anchored section on
 * /principles/.
 */
export const principles: Principle[] = [
  {
    title: "Data quality first",
    anchor: "data-quality-first",
    excerpt:
      "I validate the source and preserve its provenance before I publish metrics or build dashboards.",
    whatILookFor:
      "I look for a clear description of incoming data, fields that must be present, valid units and dates, duplicate-handling rules and a distinction between a rejected record and one accepted after review. A dashboard cannot rescue ambiguous inputs after they have been silently normalized.",
    whyItMatters:
      "Healthcare and population-health metrics depend on the source population and the meaning of each record. Missing identifiers, suppression flags and inconsistent measurements can change an apparent result without any visible application error.",
    howIAssessIt:
      "I inspect validation rules, source snapshots, accepted and quarantined counts, explicit denominators and the audit trail for review decisions. I ask whether the same source file can be processed again without generating duplicate published data.",
    whereMyWorkShowsIt:
      "In MedLattice, I use ten documented quality rules, SHA-256 source provenance, idempotent imports and reviewed exceptions. In VECTORA’s locally tested pipeline, I retain partial-run status and counted quarantines rather than silently dropping rejected records.",
    related: [
      { label: "MedLattice", href: "/projects/medlattice/" },
      { label: "VECTORA", href: "/projects/vectora/" },
    ],
  },
  {
    title: "Interoperability with limits",
    anchor: "interoperability-with-limits",
    excerpt:
      "I document exactly which data standards, resource types and exchange operations a system supports.",
    whatILookFor:
      "I look for a precise statement of supported data structures, reference relationships, terminology assumptions and excluded operations. Interoperability should describe an actual exchange contract rather than an entire standard named on a technology list.",
    whyItMatters:
      "Clinical systems can produce well-formed data that another system misreads because context, identifiers or resource relationships differ. Geographic analytics has a similar problem when indicator definitions do not match across regions or time periods.",
    howIAssessIt:
      "I compare generated resources with documented schemas, inspect local references and record which search, write and terminology operations are out of scope. For public-health data, I check whether denominators, geography and reporting periods are truly comparable.",
    whereMyWorkShowsIt:
      "MedLattice implements structurally validated Patient, Observation, DiagnosticReport and Bundle exports within a bounded FHIR R4 subset. VECTORA’s local implementation separates UK local-area indicators from World Bank national comparisons and rejects invalid mixing.",
    related: [
      { label: "MedLattice", href: "/projects/medlattice/" },
      { label: "VECTORA", href: "/projects/vectora/" },
    ],
  },
  {
    title: "Evidence over assertion",
    anchor: "evidence-over-assertion",
    excerpt:
      "I prefer repeatable tests, immutable artifacts and versioned measurements to unsupported claims of quality.",
    whatILookFor:
      "I look for clear acceptance criteria, executable tests, stable inputs and a link between a reported outcome and the code version that produced it. A confident description of a feature is not the same as evidence that it works.",
    whyItMatters:
      "A software change can appear correct on one example and still break edge cases, access controls or prior behavior. Evaluation systems also need independent criteria so the software being judged cannot simply define its own success.",
    howIAssessIt:
      "I review unit, integration, API and browser test coverage, versioned fixtures, failure records and environment qualifications. I distinguish tests run now from results recorded earlier, and I report what was not exercised.",
    whereMyWorkShowsIt:
      "MedCode’s benchmark uses deterministic verdicts and independently controlled oracles. MedLattice records test and performance evidence against a named public commit. VECTORA’s engineering report lists locally executed suites separately from unexecuted GitHub CI and Docker checks.",
    related: [
      { label: "MedCode Assurance Lab", href: "/projects/medcode-assurance-lab/" },
      { label: "MedLattice", href: "/projects/medlattice/" },
      { label: "VECTORA", href: "/projects/vectora/" },
    ],
  },
  {
    title: "Security at the server",
    anchor: "security-at-the-server",
    excerpt:
      "I enforce authorization and input constraints where they cannot be bypassed by changing the client.",
    whatILookFor:
      "I look for authorization checks at the point where a request can actually read or change data. I also examine whether validation, rate and resource limits, execution restrictions and session handling are enforced independently of the browser.",
    whyItMatters:
      "Hiding a control in the interface is not a security boundary. A direct API call, malformed request or untrusted code sample may bypass assumptions made by the front end.",
    howIAssessIt:
      "I inspect role checks, request validation, audit events, resource restrictions and tests that exercise denied behavior. I distinguish documented controls from a completed penetration test or external security audit.",
    whereMyWorkShowsIt:
      "MedLattice uses server-side roles and audited review actions. MedCode restricts execution to reviewed trusted samples and keeps general patch execution disabled. I do not describe either project as externally security-certified.",
    related: [
      { label: "MedLattice", href: "/projects/medlattice/" },
      { label: "MedCode Assurance Lab", href: "/projects/medcode-assurance-lab/" },
    ],
  },
  {
    title: "Reproducibility",
    anchor: "reproducibility",
    excerpt:
      "I keep fixtures, hashes, configurations and evaluation procedures traceable so results can be independently checked.",
    whatILookFor:
      "I look for versioned inputs, deterministic fixtures, documented dependencies and repeatable commands. I want another engineer to understand the assumptions behind an output and identify what changed between runs.",
    whyItMatters:
      "Test counts, performance numbers and analytical results lose meaning when their source data or execution environment cannot be identified. In healthcare analytics, a changed data release can alter apparent trends even when the application code has not changed.",
    howIAssessIt:
      "I review hashes, dependency locks, release manifests, seed handling, committed schemas, build instructions and recorded environments. I separate an executable script from a test that has actually been run on the intended infrastructure.",
    whereMyWorkShowsIt:
      "MedLattice records byte-exact source snapshots and seeded synthetic data. MedCode uses hash-pinned tasks and immutable evaluation records. VECTORA’s local report documents raw-capture hashes, source-aware runs and reproducible demonstration data.",
    related: [
      { label: "MedLattice", href: "/projects/medlattice/" },
      { label: "MedCode Assurance Lab", href: "/projects/medcode-assurance-lab/" },
      { label: "VECTORA", href: "/projects/vectora/" },
    ],
  },
  {
    title: "Honest AI evaluation",
    anchor: "honest-ai-evaluation",
    excerpt:
      "I measure what a model or coding agent actually did, including failures, invalid runs and limitations.",
    whatILookFor:
      "I look for a precise task definition, controlled inputs, independent acceptance rules and failure categories that do not disappear into an average score. I want to know what a model or coding agent actually did, not how convincingly its output was described.",
    whyItMatters:
      "A plausible clinical answer may be factually wrong, and a passing example may conceal broken data integrity or access control. An evaluation system also needs to recognize invalid runs rather than reporting them as ordinary failures or successes.",
    howIAssessIt:
      "I inspect reference criteria, task manifests, deterministic verdict policies, held-out or negative-control cases and immutable records. I compare repeated runs and document which protected assets or tests were unavailable during a particular verification session.",
    whereMyWorkShowsIt:
      "My GenMD role involved clinical AI benchmarks, error analysis and automated scoring. MedCode Assurance Lab documents 12 healthcare software tasks, four verdict categories and 52 recorded sanitized replays. I report the difference between original full-suite results and partial independent re-verification.",
    related: [
      { label: "MedCode Assurance Lab", href: "/projects/medcode-assurance-lab/" },
      { label: "Experience", href: "/experience/" },
    ],
  },
];

/** Principles page copy, transcribed verbatim from the copy master. */
export const principlesPage = {
  h1: "What I look for in a system",
  introduction:
    "I evaluate software through data integrity, bounded contracts, recorded evidence, server-enforced security, reproducibility and honest assessment of AI-generated behavior. These principles help me understand not only whether a system works, but how its behavior can be explained and checked.",
  backLabel: "Back to About",
} as const;
