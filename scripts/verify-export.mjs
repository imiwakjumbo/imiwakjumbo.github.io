#!/usr/bin/env node
/**
 * Static export verification. Runs after `next build` against out/.
 *
 * Checks that:
 *  - every expected route produced an index.html with real content,
 *  - every page carries title, description, canonical, Open Graph and
 *    Twitter metadata, plus exactly one h1,
 *  - every local resource referenced by the HTML resolves to a file in out/,
 *  - the VECTORA repository URL is displayed as selectable text, never a link,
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
  { path: "skills/engineering-apis/index.html", titleIncludes: "Engineering and APIs" },
  { path: "skills/frontend-interaction/index.html", titleIncludes: "Frontend and interaction" },
  { path: "skills/data-analytics/index.html", titleIncludes: "Data engineering and analytics" },
  { path: "skills/healthcare-systems/index.html", titleIncludes: "Healthcare systems" },
  { path: "skills/security-delivery/index.html", titleIncludes: "Security, reliability" },
  { path: "skills/ai-evaluation/index.html", titleIncludes: "AI and machine learning evaluation" },
  { path: "experience/index.html", titleIncludes: "Experience" },
  { path: "projects/index.html", titleIncludes: "Engineering projects" },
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
  const hasTitle = /<title>[^<]{1,}<\/title>/.test(html) && html.includes(route.titleIncludes);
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
      route.path === "index.html"
        ? `${SITE_URL}/`
        : `${SITE_URL}/${route.path.replace("index.html", "")}`;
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
  `${SITE_URL}/skills/engineering-apis/`,
  `${SITE_URL}/skills/frontend-interaction/`,
  `${SITE_URL}/skills/data-analytics/`,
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

console.log("\n[4] VECTORA repository display policy");
// Owner decision (copy master v1.0): VECTORA is locally implemented and
// tested, but its GitHub repository is not yet publicly accessible. While the
// destination returns 404, the exact stored URL is shown as selectable
// nonlinked text under an "Intended GitHub repository" label with a
// publication-in-progress status. No page may render it as an href.
{
  const vectoraFile = join(OUT, "projects/vectora/index.html");
  const vectoraHtml = readFileSync(vectoraFile, "utf8");
  if (!vectoraHtml.includes(VECTORA_URL)) {
    fail("VECTORA case study does not display the repository address");
  } else if (vectoraHtml.includes(`href="${VECTORA_URL}"`)) {
    fail("VECTORA case study renders the repository address as a link while it returns 404");
  } else if (!vectoraHtml.includes("Intended GitHub repository")) {
    fail("VECTORA case study is missing the Intended GitHub repository label");
  } else if (!vectoraHtml.includes("Repository publication in progress")) {
    fail("VECTORA case study is missing the publication-in-progress status");
  } else {
    ok("VECTORA repository shown as selectable text with publication-in-progress status");
  }
  const projectsHtml = readFileSync(join(OUT, "projects/index.html"), "utf8");
  if (!projectsHtml.includes("Locally implemented and tested")) {
    fail("VECTORA project card is missing its locally implemented and tested status");
  } else if (projectsHtml.includes(`href="${VECTORA_URL}"`)) {
    fail("VECTORA project card renders the repository address as a link while it returns 404");
  } else {
    ok("VECTORA project card shows the honest status without a repository link");
  }
  const homePageHtml = readFileSync(join(OUT, "index.html"), "utf8");
  if (homePageHtml.includes(`href="${VECTORA_URL}"`)) {
    fail("homepage links the VECTORA repository while it returns 404");
  } else {
    ok("homepage never links the VECTORA repository");
  }
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    if (/VECTORA[^<]{0,120}(verified public repository|active public repository|completed public repository|published repository)/i.test(html)) {
      fail(`${relative(OUT, file)} describes the VECTORA repository as verified, active or published`);
    }
  }
  ok("VECTORA repository never described as verified, active or published");
}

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
