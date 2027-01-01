#!/usr/bin/env node
/**
 * Content integrity verification.
 *
 * Runs before the build and in CI. Checks that:
 *  - no em dash (or en dash) appears in source content,
 *  - no phone-number pattern appears anywhere in tracked source,
 *  - no credential or secret pattern appears anywhere in tracked source,
 *  - the only published email is the approved contact address,
 *  - CV-critical role, employer, date and credential strings are intact,
 *  - the three project repository URLs are exact,
 *  - the six approved image files exist byte-for-byte and no other images
 *    have been introduced.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;

const errors = [];
const warnings = [];
const ok = (message) => console.log(`  ok  ${message}`);
const fail = (message) => {
  errors.push(message);
  console.log(`  FAIL ${message}`);
};

const EMDASH = /\u2014/;
const ENDASH = /\u2013/;
const PHONE_PATTERNS = [
  /\+\s?(44|234|1)\s?\d[\d\s()-]{7,}/,
  /\b\d{3}[\s-]\d{3}[\s-]\d{4}\b/,
  /\b\d{5}[\s-]\d{6}\b/,
];
const SECRET_PATTERNS = [
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /gho_[A-Za-z0-9]{20,}/,
  /ghu_[A-Za-z0-9]{20,}/,
  /ghs_[A-Za-z0-9]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY/,
];
const APPROVED_EMAIL = "imiwakjumbo.tech@gmail.com";
const EMAIL_PATTERN = /\b[\w.+-]+@[\w-]+\.[\w.]+\b/g;
// Built dynamically so this scanner does not flag its own pattern literals.
const DEAD_HREF_PATTERN = new RegExp(`href=${JSON.stringify("#")}`);

const APPROVED_ASSETS = new Map([
  [
    "public/images/portraits/imiwak-office.jpeg",
    "482789101c61391a9775c595e5392323e2553cd6ee9e195e80d029b274786aee",
  ],
  [
    "public/images/portraits/imiwak-portrait.jpeg",
    "a85907663c1977fb56b57795c266dd0508defd8aedd43b5646eda9750e484a2c",
  ],
  [
    "public/images/projects/medlattice-logo.png",
    "2c7d4ed99fabaedc3c36e35af6f4c72a971979814acfa5d55d3aedb4d3ebb36c",
  ],
  [
    "public/images/projects/medcode-assurance-lab-banner.png",
    "328c1b206dffc09b754e79c242262dcdda88f641fed2b0906554f48084d3a0ad",
  ],
  [
    "public/images/projects/vectora-banner.png",
    "306fb149dd0a24f7dbfa47c4a311682409e1cb9662ccf0fdb1fcf677be7ce4d0",
  ],
  [
    "public/images/projects/vectora-logo.png",
    "db58dd53fdafde825572d507b979d3ddc04e7887eec01b489d3fa32e7a94808d",
  ],
]);

/**
 * Documented favicon exception (owner authorization, 31 December 2026).
 *
 * The owner authorized producing a favicon from the approved formal portrait
 * via the deterministic crop and resize in scripts/generate-favicon.py.
 * These three derivatives are the only additional image files permitted:
 * each is hash-pinned below, and the PNG dimensions are validated from the
 * IHDR header. Any other image file anywhere in the repository fails the
 * build. The six original assets above must remain byte-identical.
 */
const FAVICON_DERIVATIVES = new Map([
  ["src/app/icon.png", { sha256: "c5106b7c3eccc23f7cbdb1a9948caf4a7205136db93908115cf0f05e93342a71", width: 512, height: 512 }],
  ["src/app/apple-icon.png", { sha256: "5f7b1202492e733db4e015e9963b0f49123270ad338d00553464c6877885653c", width: 180, height: 180 }],
  ["public/favicon.ico", { sha256: "cd18fd6051d0d36f3eb3682b41549f15256fce66284d768b46882d82a2556320" }],
]);

const REQUIRED_STRINGS = {
  "src/content/identity.ts": [
    'headline: "Software Engineer | Full-Stack Developer | HealthTech Engineer"',
    'headlineRoles: ["SOFTWARE ENGINEER", "FULL-STACK DEVELOPER", "HEALTHTECH ENGINEER"]',
    "I design, build and test full-stack software applications for healthcare technology, combining modern frontend development, backend engineering, secure APIs, database integration and reliable system architecture.",
    "specialising in healthcare technology",
  ],
  "src/content/profile.ts": [
    "IMIWAK JUMBO",
    "professionalIdentity.headline",
    "professionalIdentity.headlineRoles",
    "professionalIdentity.heroIntro",
    "CORE STACK",
    "Software engineered to be trusted",
    "Selected software engineering projects",
  ],
  "src/components/home/Hero.tsx": [
    "Explore Software Projects",
    "View Experience",
  ],
  "src/content/experience.ts": [
    "Founding Software Engineer & Healthcare Technology Lead",
    "Atlanai AI",
    "https://atlanai.net",
    "Collaboration",
    "Healthcare AI Evaluation & Clinical Benchmark Development Specialist",
    "GenMD",
    "Remote | Contract",
    "Clinical Software & Data Systems Developer",
    "ivolve Care and Support",
    "Colchester, United Kingdom | Part-Time",
    "Junior Backend Developer, Healthcare Data Systems",
    "Reliance Health",
    "Remote, Nigeria",
    "Data Analytics and Health Systems Intern",
    "eHealth Africa",
    "Abuja, Nigeria",
    "Medical Data and EHR Intern",
    "Helium Health",
    "Oct 2026",
    "Jan 2026",
    "Oct 2024",
    "Dec 2025",
    "Jul 2023",
    "Sep 2024",
    "Jun 2022",
    "May 2023",
    "Sep 2021",
    "Dec 2021",
    "Lead software engineering direction for healthcare-oriented applications",
    "Developed Python-based evaluation tooling for clinical AI systems",
    "Developed Python and Node.js REST endpoints for healthcare application workflows",
    "Implemented Python backend routines and SQL queries for healthcare record processing",
    "Assisted with structured field mapping and DHIS2-compatible exports",
    "Supported electronic health record and laboratory software workflows",
  ],
  "src/content/projects.ts": [
    "Selected Software Engineering Projects",
    "Full-Stack Healthcare Integration & Interoperability Platform",
    "Healthcare Software Testing & AI Code Assurance",
    "Full-Stack Healthcare Web Application",
    "https://github.com/imiwakjumbo/medlattice-data-platform",
    "https://github.com/imiwakjumbo/medcode-assurance-lab",
    "https://github.com/imiwakjumbo/vectora-health-analytics",
    "Public source | Synthetic demonstration",
    "Public source | Restricted execution",
    "Public source | CI verified",
    "View MedLattice repository",
    "View MedCode repository",
    "View VECTORA repository",
    "I directed AI-assisted development of MedLattice",
    "I directed AI-assisted development of MedCode Assurance Lab",
    "I developed VECTORA locally as a full-stack application",
    "**129 passing pytest tests**",
    "**93 passing backend tests**",
    "**106 passing backend tests**",
    "**58 passing frontend unit tests**",
    "**117 passing Playwright tests**",
    "previously documented test results",
    "have not re-run them",
    "no independent external security review",
    "container image is defined but has not been built",
    "not clinical advice",
  ],
  "src/content/skills.ts": [
    "Software Engineering & Architecture",
    "Full-Stack Frontend Development",
    "Backend Engineering & APIs",
    "Databases & Application Integration",
    "Healthcare Technology & Interoperability",
    "Software Quality, Security & Deployment",
    'id: "software-engineering-architecture"',
    'id: "frontend-interaction"',
    'id: "engineering-apis"',
    'id: "databases-integration"',
    'id: "healthcare-systems"',
    'id: "security-delivery"',
    'id: "ai-evaluation"',
    'group: "supporting"',
    'slug: "python"',
    'slug: "fastapi"',
    'slug: "typescript"',
    'slug: "react"',
    'slug: "next-js"',
    'slug: "postgresql"',
    'slug: "sql"',
    'slug: "pandas"',
    'slug: "numpy"',
    'slug: "pytorch"',
    'slug: "docker"',
    'slug: "synthetic-fhir-r4-exports"',
    'slug: "dhis2-compatible-exports"',
    'slug: "hl7-v2"',
    'slug: "smart-on-fhir"',
    'slug: "healthcare-api-integration"',
    "export const coreStack",
    "PyTorch",
    "Docker",
    "No portfolio project claims a Celery deployment",
    "I do not claim production cluster administration",
  ],
  "src/content/principles.ts": [
    "Requirements become executable contracts",
    "Clear boundaries and maintainable architecture",
    "Security enforced at the server",
    "Testing and evidence before release",
    "Bounded healthcare interoperability",
    "Traceability and honest limits",
    "executable-requirements",
    "clear-application-boundaries",
    "security-at-the-server",
    "evidence-over-assertion",
    "interoperability-with-limits",
    "traceability-and-honest-limits",
  ],
  "src/content/education.ts": [
    "M.Sc. in Computer Engineering",
    "University of Essex",
    "Postgraduate Diploma (PGD) in Bioinformatics",
    "University of Abuja",
    "B.Sc. in Microbiology",
    "University of Port Harcourt",
    "IBM Full Stack Software Developer Professional Certificate",
    "AI in Healthcare Specialization",
    "Stanford University (Coursera)",
    "Introduction to Programming with Python and Java Specialization",
    "University of Pennsylvania (Coursera)",
    "Google IT Automation with Python Professional Certificate",
    "Google (Coursera)",
    "They are not clinical qualifications",
  ],
  "src/content/site.ts": [
    'title: "Software Engineer | Full-Stack Developer | HealthTech Engineer"',
    "Colchester, United Kingdom",
    "Colchester, United Kingdom · Software Engineering Portfolio",
    "imiwakjumbo.tech@gmail.com",
    "https://github.com/imiwakjumbo",
    "https://www.linkedin.com/in/imiwak-jumbo",
    "I am a software engineer and full-stack developer building healthcare technology applications.",
    "© 2026 Imiwak Jumbo. Built with Next.js, TypeScript and Tailwind CSS.",
  ],
  "src/content/publications.ts": [
    "Publications will be added here when a completed work is available for public release.",
    "No publication is currently listed.",
  ],
};

function walk(dir, predicate, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules" || entry === ".git" || entry === ".next" || entry === "out" || entry === "playwright-report" || entry === "test-results") {
        continue;
      }
      walk(full, predicate, acc);
    } else if (predicate(full)) {
      acc.push(full);
    }
  }
  return acc;
}

function sha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

console.log("Content integrity verification");
console.log("=============================");

function pngDimensions(buffer) {
  const PNG_SIGNATURE = "89504e470d0a1a0a";
  const sig = Buffer.from(buffer.subarray(0, 8)).toString("hex");
  if (sig !== PNG_SIGNATURE) {
    return null;
  }
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  return { width, height };
}

// 1. Approved assets exist, hash-identical, and no other images exist.
console.log("\n[1] Approved image assets");
const imageFiles = walk(join(ROOT, "public"), (p) => /\.(png|jpe?g|gif|svg|webp|ico|avif)$/i.test(p)).map(
  (p) => relative(ROOT, p)
);
const srcImageFiles = walk(join(ROOT, "src"), (p) => /\.(png|jpe?g|gif|svg|webp|ico|avif)$/i.test(p)).map(
  (p) => relative(ROOT, p)
);
for (const [asset, expectedHash] of APPROVED_ASSETS) {
  const full = join(ROOT, asset);
  try {
    const actual = sha256(full);
    if (actual === expectedHash) {
      ok(`${asset} byte-identical to approved source`);
    } else {
      fail(`${asset} hash mismatch: expected ${expectedHash}, got ${actual}`);
    }
  } catch {
    fail(`${asset} is missing`);
  }
}

console.log("\n[2] Favicon derivatives (documented portrait exception)");
for (const [asset, expected] of FAVICON_DERIVATIVES) {
  const full = join(ROOT, asset);
  try {
    const actual = sha256(full);
    if (actual !== expected.sha256) {
      fail(`${asset} hash mismatch: expected ${expected.sha256}, got ${actual}`);
      continue;
    }
    if (expected.width && expected.height) {
      const dims = pngDimensions(readFileSync(full));
      if (!dims || dims.width !== expected.width || dims.height !== expected.height) {
        fail(`${asset} dimension mismatch: expected ${expected.width}x${expected.height}`);
        continue;
      }
    }
    ok(`${asset} hash and dimensions match the pinned derivative`);
  } catch {
    fail(`${asset} is missing (run scripts/generate-favicon.py)`);
  }
}

const allowedImages = new Set([...APPROVED_ASSETS.keys(), ...FAVICON_DERIVATIVES.keys()]);
const extraImages = [...imageFiles, ...srcImageFiles].filter((p) => !allowedImages.has(p));
if (extraImages.length === 0) {
  ok("no image files beyond the six approved assets and pinned favicon derivatives");
} else {
  fail(`unexpected image files introduced: ${extraImages.join(", ")}`);
}

// 3. Text scans over tracked source.
console.log("\n[3] Text scans (dashes, phone, secrets, email, dead hrefs)");
const textFiles = walk(ROOT, (p) => /\.(ts|tsx|css|mjs|json|md|txt|yml|yaml)$/i.test(p)).filter(
  (p) => !p.includes(`${join(ROOT, "node_modules")}`)
);
for (const file of textFiles) {
  const rel = relative(ROOT, file);
  const content = readFileSync(file, "utf8");

  if (EMDASH.test(content)) {
    fail(`${rel}: contains an em dash (U+2014)`);
  }
  if (ENDASH.test(content)) {
    fail(`${rel}: contains an en dash (U+2013); use a plain hyphen`);
  }
  for (const pattern of PHONE_PATTERNS) {
    const match = content.match(pattern);
    if (match) {
      fail(`${rel}: possible phone number "${match[0]}"`);
    }
  }
  for (const pattern of SECRET_PATTERNS) {
    const match = content.match(pattern);
    if (match) {
      fail(`${rel}: possible credential "${match[0].slice(0, 12)}..."`);
    }
  }
  for (const match of content.matchAll(EMAIL_PATTERN)) {
    const email = match[0];
    const isAllowed = email === APPROVED_EMAIL;
    const isCodeArtefact =
      email.endsWith("@example.com") || email.startsWith("user@") || email === "test@test.com";
    if (!isAllowed && !isCodeArtefact && rel !== "package-lock.json") {
      fail(`${rel}: unexpected email address ${email}`);
    }
  }
  if (DEAD_HREF_PATTERN.test(content)) {
    fail(`${rel}: contains a placeholder link to #`);
  }
}
ok(`scanned ${textFiles.length} tracked text files`);

// 3. Required CV-derived strings.
console.log("\n[3] Required CV-derived content");
for (const [file, needles] of Object.entries(REQUIRED_STRINGS)) {
  const content = readFileSync(join(ROOT, file), "utf8");
  for (const needle of needles) {
    if (content.includes(needle)) {
      ok(`${file}: "${needle.slice(0, 60)}"`);
    } else {
      fail(`${file}: missing required string "${needle}"`);
    }
  }
}

// 4. Forbidden claims must not appear in source content.
console.log("\n[4] Forbidden phrasing");
const forbiddenPhrases = [
  "world-leading",
  "world class",
  "years of experience",
  "deployed VECTORA",
  "VECTORA is deployed",
  "Senior Engineer",
  "tel:",
  "phone:",
  // Retired positioning (January 2027 repositioning).
  "software & ai engineer",
  "software & data engineer",
  "founding healthcare software engineer",
  "data engineering and analytics",
  "healthcare analytics",
  "biostatistic",
  "statistical reporting",
  "orcid",
  "coming soon",
  "repository publication in progress",
  "intended github repository",
  // Tools absent from the final CV must not be claimed.
  "langchain",
  "faiss",
  "mlflow",
  "scikit-learn",
  "hashed sessions",
  "scrypt",
  // Clinical or legal inflation.
  "medical doctor",
  "clinical licence",
  "clinical license",
  "co-founder",
  "cofounder",
];
const contentFiles = walk(join(ROOT, "src"), (p) => /\.(ts|tsx)$/.test(p));
for (const file of contentFiles) {
  const rel = relative(ROOT, file);
  if (rel.endsWith("LegacySkillRedirect.tsx")) {
    continue; // compatibility map: retired anchor names appear only as redirect keys
  }
  const content = readFileSync(file, "utf8").toLowerCase();
  for (const phrase of forbiddenPhrases) {
    if (content.includes(phrase.toLowerCase())) {
      fail(`${rel}: forbidden phrasing "${phrase}"`);
    }
  }
}
ok(`checked ${contentFiles.length} source files for forbidden phrasing`);

// 4b. British spelling in content files.
console.log("\n[4b] British spelling");
const americanSpellings = [
  // "Specialization" is intentionally excluded: it appears only inside official
  // Coursera certification titles copied verbatim from the CV.
  /\bbehavior(s|al)?\b/i,
  /\bnormaliz(e|es|ed|ing)\b/i,
  /\banalyz(e|es|ed|ing)\b/i,
  /\blabeled\b/i,
  /\bmodeling\b/i,
  /\borganiz(e|es|ed|ing|ation)\b/i,
  /\bauthoriz(e|es|ed|ing|ation)\b/i,
  /\boptimiz(e|es|ed|ing|ation)\b/i,
  /\bsummariz(e|es|ed|ing)\b/i,
  /\bprioritiz(e|es|ed|ing)\b/i,
  /\brecogniz(e|es|ed)\b/i,
  /\butiliz(e|es|ed|ing)\b/i,
  /\bminimiz(e|es|ed|ing)\b/i,
  /\bmaximiz(e|es|ed|ing)\b/i,
  /\bcentraliz(e|es|ed|ing)\b/i,
];
const spellingFiles = walk(join(ROOT, "src/content"), (p) => /\.ts$/.test(p));
for (const file of spellingFiles) {
  const rel = relative(ROOT, file);
  const content = readFileSync(file, "utf8");
  for (const pattern of americanSpellings) {
    const match = content.match(pattern);
    if (match) {
      fail(`${rel}: American spelling "${match[0]}" (British spelling required)`);
    }
  }
}
ok(`checked ${spellingFiles.length} content files for British spelling`);

// 4c. "Data Analytics" may appear only inside the historical CV job title.
console.log("\n[4c] Analytics wording");
for (const file of contentFiles) {
  const rel = relative(ROOT, file);
  const content = readFileSync(file, "utf8");
  const allowed = "Data Analytics and Health Systems Intern";
  const stripped = content.split(allowed).join("");
  if (/data analytics/i.test(stripped)) {
    fail(`${rel}: "Data Analytics" used outside the historical job title`);
  }
}
ok(`checked "Data Analytics" usage across ${contentFiles.length} source files`);

if (warnings.length > 0) {
  console.log(`\nWarnings:`);
  for (const warning of warnings) {
    console.log(`  warn ${warning}`);
  }
}

console.log("");
if (errors.length > 0) {
  console.error(`Content verification FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
console.log("Content verification passed.");
