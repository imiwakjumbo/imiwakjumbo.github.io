#!/usr/bin/env node
/**
 * Static export verification. Runs after `next build` against out/.
 *
 * Checks that:
 *  - every expected route produced an index.html with real content,
 *  - every page carries title, description, canonical, Open Graph and
 *    Twitter metadata, plus exactly one h1,
 *  - every local resource referenced by the HTML resolves to a file in out/,
 *  - the three project case studies link their public repositories, the
 *    publications placeholder carries no topic or identifier, the archived
 *    analytics compatibility page is noindex, and the published hero and
 *    metadata carry the canonical software-engineering identity,
 *  - no em dash, phone pattern, credential pattern or unapproved email
 *    appears anywhere in the published text files,
 *  - sitemap.xml and robots.txt are present and correct.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = join(process.cwd(), "out");
const SITE_URL = "https://imiwakjumbo.github.io";
const VECTORA_URL = "https://github.com/imiwakjumbo/vectora-health-analytics";
const APPROVED_EMAIL = "imiwakjumbo.tech@gmail.com";
// Built dynamically so this scanner does not flag its own pattern literals.
const DEAD_HREF_PATTERN = new RegExp(`href=${JSON.stringify("#")}`);

const errors = [];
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
const EMAIL_PATTERN = /\b[\w.+-]+@[\w-]+\.[\w.]+\b/g;

const ROUTES = [
  { path: "index.html", titleIncludes: "Imiwak Jumbo" },
  { path: "about/index.html", titleIncludes: "About" },
  { path: "principles/index.html", titleIncludes: "Engineering principles" },
  { path: "skills/index.html", titleIncludes: "Technical expertise" },
  { path: "skills/software-engineering-architecture/index.html", titleIncludes: "Software Engineering & Architecture" },
  { path: "skills/frontend-interaction/index.html", titleIncludes: "Full-Stack Frontend Development" },
  { path: "skills/engineering-apis/index.html", titleIncludes: "Backend Engineering & APIs" },
  { path: "skills/databases-integration/index.html", titleIncludes: "Databases & Application Integration" },
  { path: "skills/healthcare-systems/index.html", titleIncludes: "Healthcare Technology & Interoperability" },
  { path: "skills/security-delivery/index.html", titleIncludes: "Software Quality, Security & Deployment" },
  { path: "skills/ai-evaluation/index.html", titleIncludes: "AI Evaluation Tooling" },
  { path: "skills/data-analytics/index.html", titleIncludes: "Expertise page moved", archived: true, canonical: `${SITE_URL}/skills/` },
  { path: "experience/index.html", titleIncludes: "Experience" },
  { path: "projects/index.html", titleIncludes: "Software engineering projects" },
  { path: "projects/medlattice/index.html", titleIncludes: "MedLattice" },
  { path: "projects/medcode-assurance-lab/index.html", titleIncludes: "MedCode" },
  { path: "projects/vectora/index.html", titleIncludes: "VECTORA" },
  { path: "education/index.html", titleIncludes: "Education" },
  { path: "publications/index.html", titleIncludes: "Publications" },
  { path: "contact/index.html", titleIncludes: "Contact" },
];

function walkFiles(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walkFiles(full, acc);
    } else {
      acc.push(full);
    }
  }
  return acc;
}

function resolveLocalPath(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean || clean === "/") {
    return join(OUT, "index.html");
  }
  if (clean.endsWith("/")) {
    return join(OUT, clean, "index.html");
  }
  return join(OUT, clean);
}

console.log("Static export verification");
console.log("===========================");

console.log("\n[1] Expected routes");
for (const route of ROUTES) {
  const file = join(OUT, route.path);
  if (!existsSync(file)) {
    fail(`missing ${route.path}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  if (html.length < 2000) {
    fail(`${route.path} looks empty (${html.length} bytes)`);
    continue;
  }
  const titleText = (html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "").replace(/&amp;/g, "&");
  const hasTitle = titleText.length > 0 && titleText.includes(route.titleIncludes.replace(/&amp;/g, "&"));
  if (!hasTitle) {
    fail(`${route.path}: title missing or does not include "${route.titleIncludes}"`);
  }
  const h1Matches = html.match(/<h1[\s>]/g) ?? [];
  if (h1Matches.length !== 1) {
    fail(`${route.path}: expected exactly one h1, found ${h1Matches.length}`);
  }
  for (const required of [
    '<link rel="canonical"',
    'property="og:title"',
    'property="og:url"',
    'property="og:image"',
    'name="twitter:card"',
    'name="description"',
  ]) {
    if (!html.includes(required)) {
      fail(`${route.path}: missing metadata ${required}`);
    }
  }
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (canonical) {
    const expectedPath =
      route.canonical ??
      (route.path === "index.html"
        ? `${SITE_URL}/`
        : `${SITE_URL}/${route.path.replace("index.html", "")}`);
    if (canonical[1] !== expectedPath) {
      fail(`${route.path}: canonical is ${canonical[1]}, expected ${expectedPath}`);
    }
  }
  ok(`${route.path}`);
}

console.log("\n[2] sitemap and robots");
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const expectedUrls = [
  `${SITE_URL}`,
  `${SITE_URL}/about/`,
  `${SITE_URL}/principles/`,
  `${SITE_URL}/skills/`,
  `${SITE_URL}/skills/software-engineering-architecture/`,
  `${SITE_URL}/skills/frontend-interaction/`,
  `${SITE_URL}/skills/engineering-apis/`,
  `${SITE_URL}/skills/databases-integration/`,
  `${SITE_URL}/skills/healthcare-systems/`,
  `${SITE_URL}/skills/security-delivery/`,
  `${SITE_URL}/skills/ai-evaluation/`,
  `${SITE_URL}/experience/`,
  `${SITE_URL}/projects/`,
  `${SITE_URL}/projects/medlattice/`,
  `${SITE_URL}/projects/medcode-assurance-lab/`,
  `${SITE_URL}/projects/vectora/`,
  `${SITE_URL}/education/`,
  `${SITE_URL}/publications/`,
  `${SITE_URL}/contact/`,
];
for (const url of expectedUrls) {
  if (!sitemap.includes(`<loc>${url}</loc>`)) {
    fail(`sitemap.xml missing ${url}`);
  }
}
ok(`sitemap.xml contains all ${expectedUrls.length} routes`);
if (sitemap.includes("/skills/data-analytics/")) {
  fail("sitemap.xml lists the archived data-analytics compatibility page");
} else {
  ok("sitemap.xml excludes the archived compatibility page");
}
const robots = readFileSync(join(OUT, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://imiwakjumbo.github.io/sitemap.xml")) {
  fail("robots.txt does not reference the sitemap");
} else {
  ok("robots.txt references the sitemap");
}

console.log("\n[3] Local resources resolve");
const allFiles = walkFiles(OUT);
const htmlFiles = allFiles.filter((f) => f.endsWith(".html"));
let checkedRefs = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const refs = [
    ...html.matchAll(/(?:src|href)="(\/[^"]*|\.\/[^"]*)"/g),
  ].map((m) => m[1]);
  for (const ref of refs) {
    checkedRefs += 1;
    const resolved = resolveLocalPath(ref);
    if (!existsSync(resolved)) {
      fail(`${relative(OUT, file)}: referenced resource ${ref} does not exist in out/`);
    }
  }
  // ids used by in-page anchors
  for (const anchor of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${anchor[1]}"`)) {
      fail(`${relative(OUT, file)}: anchor target #${anchor[1]} does not exist`);
    }
  }
  // ids used by cross-page fragment anchors (skill badges, principle cards)
  for (const anchor of html.matchAll(/href="(\/[^"#]*)#([^"]+)"/g)) {
    const target = resolveLocalPath(anchor[1]);
    if (!existsSync(target)) {
      fail(`${relative(OUT, file)}: fragment link ${anchor[1]}#${anchor[2]} targets a missing page`);
      continue;
    }
    const targetHtml = readFileSync(target, "utf8");
    if (!targetHtml.includes(`id="${anchor[2]}"`)) {
      fail(`${relative(OUT, file)}: fragment target ${anchor[1]}#${anchor[2]} does not exist on the destination page`);
    }
  }
}
ok(`${checkedRefs} local resource references across ${htmlFiles.length} pages resolve`);

console.log("\n[4] Positioning, repository links and placeholder policies");
const HEADLINE = "Software Engineer | Full-Stack Developer | HealthTech Engineer";
const heroHtml = readFileSync(join(OUT, "index.html"), "utf8");

// 4a. Canonical identity on the homepage and About page.
for (const [label, file] of [["homepage", "index.html"], ["About page", "about/index.html"]]) {
  const html = readFileSync(join(OUT, file), "utf8");
  if (html.includes(HEADLINE)) {
    ok(`${label} carries the exact headline`);
  } else {
    fail(`${label} is missing the exact headline "${HEADLINE}"`);
  }
}
const homeTitle = heroHtml.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
if (homeTitle === `Imiwak Jumbo | ${HEADLINE}`) {
  ok("homepage title carries the exact headline");
} else {
  fail(`homepage title is "${homeTitle}", expected "Imiwak Jumbo | ${HEADLINE}"`);
}
const roleOrder = ["SOFTWARE ENGINEER", "FULL-STACK DEVELOPER", "HEALTHTECH ENGINEER"];
let lastIdx = -1;
for (const role of roleOrder) {
  const idx = heroHtml.indexOf(`>${role}<`);
  if (idx === -1) {
    fail(`homepage hero is missing the role badge ${role}`);
  } else if (idx < lastIdx) {
    fail(`homepage hero role badges are out of order at ${role}`);
  } else {
    lastIdx = idx;
  }
}
if (lastIdx !== -1) {
  ok("homepage hero role badges present in the canonical order");
}

// 4b. Retired positioning must not appear in any published page.
const retired = [
  "Software &amp; AI Engineer",
  "Software & AI Engineer",
  "Software &amp; Data Engineer",
  "Software & Data Engineer",
  "Founding Healthcare Software Engineer",
  "Data engineering and analytics",
  "ORCID",
  "Coming soon",
  "Repository publication in progress",
];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  if (relative(OUT, file) === "skills/data-analytics/index.html") {
    continue; // archived compatibility page, noindex and unlinked
  }
  for (const phrase of retired) {
    if (html.includes(phrase)) {
      fail(`${relative(OUT, file)} still contains retired wording "${phrase}"`);
    }
  }
}
ok(`no retired positioning across ${htmlFiles.length} pages`);

// 4c. Project case studies link their verified public repositories.
const repositories = {
  "projects/medlattice/index.html": "https://github.com/imiwakjumbo/medlattice-data-platform",
  "projects/medcode-assurance-lab/index.html": "https://github.com/imiwakjumbo/medcode-assurance-lab",
  "projects/vectora/index.html": VECTORA_URL,
};
for (const [file, url] of Object.entries(repositories)) {
  const html = readFileSync(join(OUT, file), "utf8");
  if (html.includes(`href="${url}"`)) {
    ok(`${file} links its public repository`);
  } else {
    fail(`${file} does not link its public repository ${url}`);
  }
}

// 4d. Publications placeholder: neutral statement, no topic, no identifier.
const publicationsHtml = readFileSync(join(OUT, "publications/index.html"), "utf8");
const publicationsBody = publicationsHtml.replace(/<script[\s\S]*?<\/script>/g, "");
for (const required of [
  "Publications will be added here when a completed work is available for public release.",
  "No publication is currently listed.",
]) {
  if (publicationsBody.includes(required)) {
    ok(`publications placeholder includes "${required.slice(0, 48)}"`);
  } else {
    fail(`publications placeholder is missing "${required}"`);
  }
}
if (/application\/ld\+json[^<]*"(ScholarlyArticle|Article|PublicationEvent|Dataset)"/.test(publicationsHtml)) {
  fail("publications page carries a publication structured-data schema");
} else {
  ok("publications page carries no publication structured-data schema");
}
if (!publicationsBody.includes('href="/projects/"')) {
  fail("publications placeholder does not link back to selected projects");
} else {
  ok("publications placeholder links back to selected projects");
}
// The footer navigation (shared by every route) may list Publications; the
// homepage body and header must not.
const homeBody = heroHtml
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/<footer[\s\S]*?<\/footer>/g, "");
if (/\/publications\//.test(homeBody)) {
  fail("homepage links the publications placeholder outside the footer");
} else {
  ok("homepage links the publications placeholder only from the footer");
}

// 4e. Navigation split: Publications in the footer only; archived page noindex.
const headerMatch = heroHtml.match(/<nav aria-label="Primary">[\s\S]*?<\/nav>/)?.[0] ?? "";
if (/\/publications\//.test(headerMatch)) {
  fail("primary navigation still lists Publications");
} else {
  ok("primary navigation lists six destinations without Publications");
}
const footerMatch = heroHtml.match(/<nav aria-label="Footer">[\s\S]*?<\/nav>/)?.[0] ?? "";
if (/\/publications\//.test(footerMatch)) {
  ok("footer navigation retains the Publications route");
} else {
  fail("footer navigation is missing the Publications route");
}
const compatHtml = readFileSync(join(OUT, "skills/data-analytics/index.html"), "utf8");
if (/<meta name="robots" content="noindex/.test(compatHtml) || /content="noindex, follow"/.test(compatHtml)) {
  ok("archived compatibility page is noindex");
} else {
  fail("archived compatibility page is indexable");
}
if (/rel="canonical" href="https:\/\/imiwakjumbo\.github\.io\/skills\/"/.test(compatHtml)) {
  ok("archived compatibility page canonicals to /skills/");
} else {
  fail("archived compatibility page canonical is not /skills/");
}
for (const file of htmlFiles) {
  if (relative(OUT, file) === "skills/data-analytics/index.html") {
    continue;
  }
  if (readFileSync(file, "utf8").includes('href="/skills/data-analytics/"')) {
    fail(`${relative(OUT, file)} links the archived compatibility page`);
  }
}
ok("no page links the archived compatibility page");

// 4f. Six primary expertise categories in order, then the supporting group.
const skillsHtml = readFileSync(join(OUT, "skills/index.html"), "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
const categoryOrder = [
  "Software Engineering &amp; Architecture",
  "Full-Stack Frontend Development",
  "Backend Engineering &amp; APIs",
  "Databases &amp; Application Integration",
  "Healthcare Technology &amp; Interoperability",
  "Software Quality, Security &amp; Deployment",
  "AI Evaluation Tooling",
];
let cursor = -1;
categoryOrder.forEach((title, index) => {
  const idx = skillsHtml.indexOf(title, cursor + 1);
  if (idx === -1) {
    fail(`expertise landing is missing category "${title}"`);
  } else {
    if (idx < cursor) {
      fail(`expertise landing category order is wrong at "${title}"`);
    }
    cursor = idx;
    ok(`expertise category ${index + 1}: ${title.replace(/&amp;/g, "&")}`);
  }
});

console.log("\n[5] Published text scan (dash, phone, secrets, email)");
const textFiles = allFiles.filter((f) => /\.(html|js|css|txt|xml|webmanifest|json)$/i.test(f));
for (const file of textFiles) {
  const rel = relative(OUT, file);
  const content = readFileSync(file, "utf8");
  if (EMDASH.test(content)) {
    fail(`${rel}: contains an em dash (U+2014)`);
  }
  if (ENDASH.test(content)) {
    fail(`${rel}: contains an en dash (U+2013)`);
  }
  for (const pattern of PHONE_PATTERNS) {
    const match = content.match(pattern);
    if (match) {
      fail(`${rel}: possible phone number "${match[0]}"`);
    }
  }
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(content)) {
      fail(`${rel}: possible credential pattern ${pattern}`);
    }
  }
  for (const match of content.matchAll(EMAIL_PATTERN)) {
    if (match[0] !== APPROVED_EMAIL && !match[0].endsWith("@users.noreply.github.com")) {
      fail(`${rel}: unexpected email address ${match[0]}`);
    }
  }
  if (DEAD_HREF_PATTERN.test(content)) {
    fail(`${rel}: contains a placeholder link to #`);
  }
}
ok(`scanned ${textFiles.length} published text files`);

console.log("\n[6] Self-hosted fonts, og image and favicon");
const woffCount = allFiles.filter((f) => f.endsWith(".woff2")).length;
if (woffCount >= 2) {
  ok(`${woffCount} font files bundled (self-hosted, no runtime font CDN)`);
} else {
  fail("expected self-hosted woff2 font files in the export");
}
if (existsSync(join(OUT, "images/portraits/imiwak-portrait.jpeg"))) {
  ok("og:image asset present at the referenced path");
} else {
  fail("og:image asset missing");
}

const homeHtml = readFileSync(join(OUT, "index.html"), "utf8");
const ogImage = homeHtml.match(/property="og:image" content="([^"]+)"/);
if (ogImage && ogImage[1].endsWith("/images/portraits/imiwak-portrait.jpeg")) {
  ok("og:image references the approved studio portrait");
} else if (ogImage) {
  fail(`og:image references ${ogImage[1]}, expected the studio portrait`);
} else {
  fail("og:image metadata missing");
}

if (existsSync(join(OUT, "favicon.ico"))) {
  ok("favicon.ico served from the site root");
} else {
  fail("favicon.ico missing from the export");
}
const iconLink = homeHtml.match(/<link[^>]+rel="icon"[^>]*>/);
if (iconLink) {
  const href = iconLink[0].match(/href="([^"]+)"/)?.[1] ?? "";
  const resolved = resolveLocalPath(href);
  if (existsSync(resolved)) {
    ok(`icon link tag present and resolves (${href})`);
  } else {
    fail(`icon link tag points to a missing file (${href})`);
  }
} else {
  fail("no rel=icon link tag in the exported HTML head");
}

console.log("");
if (errors.length > 0) {
  console.error(`Export verification FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
console.log("Static export verification passed.");
