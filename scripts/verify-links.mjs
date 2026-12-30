#!/usr/bin/env node
/**
 * Link verification against the exported site.
 *
 *  - every internal link in every generated page resolves to a file in out/,
 *  - every external link that is rendered resolves over the network,
 *  - the VECTORA repository is a documented temporary exception: the owner
 *    displays the intended address with a coming-soon status while the
 *    repository is being developed separately. Its HTTP 404 is recorded as
 *    an expected state, not a build failure, and the coming-soon status must
 *    be present next to the link.
 *
 * Network failures are reported, never hidden. LinkedIn answers automated
 * requests with HTTP 999 (bot wall); that is reported as reachable with a
 * note rather than a failure.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
const SITE_URL = "https://imiwakjumbo.github.io";
const VECTORA_URL = "https://github.com/imiwakjumbo/vectora-health-analytics";
const USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const errors = [];
const notes = [];
const ok = (message) => console.log(`  ok  ${message}`);
const fail = (message) => {
  errors.push(message);
  console.log(`  FAIL ${message}`);
};
const note = (message) => {
  notes.push(message);
  console.log(`  note ${message}`);
};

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

async function fetchStatus(url, method = "GET") {
  try {
    const response = await fetch(url, {
      method,
      redirect: "follow",
      headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml" },
    });
    return { status: response.status, finalUrl: response.url };
  } catch (error) {
    if (method === "GET") {
      return { status: 0, finalUrl: url, error: String(error) };
    }
    return fetchStatus(url, "GET");
  }
}

console.log("Link verification");
console.log("=================");

const htmlFiles = walkFiles(OUT).filter((file) => file.endsWith(".html"));
const internalLinks = new Map();
const externalLinks = new Map();

console.log("\n[1] Internal links");
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    internalLinks.set(match[1], (internalLinks.get(match[1]) ?? 0) + 1);
  }
  for (const match of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith(`${SITE_URL}/`) || href === SITE_URL) {
      // Same-origin absolute URLs (canonical links) are internal.
      internalLinks.set(href, (internalLinks.get(href) ?? 0) + 1);
    } else {
      externalLinks.set(href, (externalLinks.get(href) ?? 0) + 1);
    }
  }
}

let internalChecked = 0;
for (const href of internalLinks.keys()) {
  const localPath = href.startsWith("http")
    ? resolveLocalPath(href.slice(SITE_URL.length) || "/")
    : resolveLocalPath(href);
  internalChecked += 1;
  if (!existsSync(localPath)) {
    fail(`internal link ${href} does not resolve to a file in out/`);
  }
}
ok(`${internalChecked} unique internal links resolve`);

console.log("\n[2] External links");
// Documented temporary exception: the VECTORA repository is in development
// elsewhere; the owner chose to display the intended address now.
const EXPECTED_TEMPORARY_404 = new Set([VECTORA_URL]);
for (const [href, count] of externalLinks) {
  const { status, finalUrl, error } = await fetchStatus(href);
  if (status >= 200 && status < 400) {
    ok(`${href} (${status})`);
  } else if (status === 999 && href.includes("linkedin.com")) {
    note(`${href} reachable but returns 999 to automated requests (LinkedIn bot wall), linked ${count} time(s)`);
  } else if (status === 404 && EXPECTED_TEMPORARY_404.has(href)) {
    const vectoraHtml = readFileSync(join(OUT, "projects/vectora/index.html"), "utf8");
    if (vectoraHtml.includes("Repository coming soon")) {
      note(`${href} currently 404 as expected (repository in development, displayed with a coming-soon status)`);
    } else {
      fail(`${href} is 404 and the VECTORA page lacks the coming-soon status`);
    }
  } else {
    fail(`external link ${href} returned ${status}${error ? ` (${error})` : ""}${finalUrl !== href ? ` after redirect to ${finalUrl}` : ""}`);
  }
}

console.log("\n[3] VECTORA repository recheck");
const vectora = await fetchStatus(VECTORA_URL);
if (vectora.status === 404) {
  note("VECTORA repository still 404 (development in progress by the separate engineering effort); link displayed with coming-soon status as intended.");
} else if (vectora.status >= 200 && vectora.status < 400) {
  note(
    `VECTORA repository is now reachable (${vectora.status}). Consider updating the coming-soon status copy once publication is confirmed.`
  );
} else {
  note(`VECTORA repository returned ${vectora.status}; keeping the coming-soon status.`);
}

console.log("");
if (errors.length > 0) {
  console.error(`Link verification FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Link verification passed with ${notes.length} note(s).`);
