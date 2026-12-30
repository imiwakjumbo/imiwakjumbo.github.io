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

const REQUIRED_STRINGS = {
  "src/content/experience.ts": [
    "Founding Healthcare Software Engineer & Healthcare Technology Lead",
    "Atlanai",
    "Healthcare AI Evaluation & Clinical Benchmark Development Specialist",
    "GenMD",
    "Clinical Software & Data Systems Developer",
    "ivolve Care and Support",
    "Junior Backend Developer, Healthcare Data Systems",
    "Reliance Health",
    "Data Analytics and Health Systems Intern",
    "eHealth Africa",
    "Medical Data and EHR Intern",
    "Helium Health",
    "Oct 2026",
    "Jan 2026",
    "Oct 2024",
    "Jul 2023",
    "Jun 2022",
    "Sep 2021",
  ],
  "src/content/projects.ts": [
    "https://github.com/imiwakjumbo/medlattice-data-platform",
    "https://github.com/imiwakjumbo/medcode-assurance-lab",
    "https://github.com/imiwakjumbo/vectora-health-analytics",
    "isPublic: false",
    "Repository details to follow",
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
  ],
  "src/content/site.ts": [
    "Colchester, United Kingdom",
    "imiwakjumbo.tech@gmail.com",
    "https://github.com/imiwakjumbo",
    "https://www.linkedin.com/in/imiwak-jumbo",
  ],
  "src/content/publications.ts": [
    "Publication title",
    "ORCID to be added",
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
const extraImages = [...imageFiles, ...srcImageFiles].filter((p) => !APPROVED_ASSETS.has(p));
if (extraImages.length === 0) {
  ok("no image files beyond the six approved assets");
} else {
  fail(`unexpected image files introduced: ${extraImages.join(", ")}`);
}

// 2. Text scans over tracked source.
console.log("\n[2] Text scans (dashes, phone, secrets, email, dead hrefs)");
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
];
const contentFiles = walk(join(ROOT, "src"), (p) => /\.(ts|tsx)$/.test(p));
for (const file of contentFiles) {
  const rel = relative(ROOT, file);
  const content = readFileSync(file, "utf8").toLowerCase();
  for (const phrase of forbiddenPhrases) {
    if (content.includes(phrase.toLowerCase())) {
      fail(`${rel}: forbidden phrasing "${phrase}"`);
    }
  }
}
ok(`checked ${contentFiles.length} source files for forbidden phrasing`);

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
