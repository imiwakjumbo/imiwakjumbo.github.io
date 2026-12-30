#!/usr/bin/env node
/**
 * Copy integrity verification (verbatim rendering gate).
 *
 * Loads scripts/copy-manifest.json, generated mechanically from the approved
 * website copy master, and proves that every public string survives the
 * static render verbatim: no paraphrasing, no dropped paragraphs.
 *
 * Body-text entries are matched against the concatenated, tag-stripped,
 * entity-decoded text of every exported HTML page. Attribute entries are
 * matched against the raw HTML (metadata and title attributes).
 *
 * Run after `next build` (expects ./out).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "out");
const MANIFEST = join(ROOT, "scripts", "copy-manifest.json");

const ENTITIES = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&middot;": "·",
  "&rarr;": "→",
  "&larr;": "←",
  "&copy;": "©",
  "&nbsp;": " ",
};

function decodeEntities(text) {
  let decoded = text;
  for (const [entity, character] of Object.entries(ENTITIES)) {
    decoded = decoded.split(entity).join(character);
  }
  return decoded.replace(/&#x?[0-9a-fA-F]+;/g, " ");
}

function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}

function htmlFiles(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      htmlFiles(full, acc);
    } else if (entry.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

console.log("Copy integrity verification");
console.log("==========================");

let manifest;
try {
  manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
} catch {
  console.error("  FAIL scripts/copy-manifest.json is missing or unreadable.");
  process.exit(1);
}

const files = htmlFiles(OUT);
if (files.length === 0) {
  console.error("  FAIL no HTML files found under out/. Run `npm run build` first.");
  process.exit(1);
}

let rawHtml = "";
let textTight = "";
let textSpaced = "";
for (const file of files) {
  const html = readFileSync(file, "utf8");
  rawHtml += html;
  const withoutHead = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ");
  textTight += withoutHead.replace(/<[^>]+>/g, "");
  textSpaced += withoutHead.replace(/<[^>]+>/g, " ");
}

const combinedTight = normalizeWhitespace(decodeEntities(textTight));
const combinedSpaced = normalizeWhitespace(decodeEntities(textSpaced));

const failures = [];
let checked = 0;

for (const entry of manifest.entries) {
  checked += 1;
  const needle = entry.text;
  if (entry.attr) {
    if (!rawHtml.includes(needle)) {
      failures.push(`[attr] "${needle}"`);
    }
    continue;
  }
  const inTight = combinedTight.includes(needle);
  const inSpaced = combinedSpaced.includes(needle);
  if (!inTight && !inSpaced) {
    failures.push(`[text] "${needle}"`);
  }
}

console.log(`  checked ${checked} manifest entries against ${files.length} exported pages`);

if (failures.length > 0) {
  console.error(`\n  ${failures.length} string(s) did not survive the render verbatim:`);
  for (const failure of failures) {
    console.error(`  FAIL ${failure}`);
  }
  console.error("\nCopy verification FAILED.");
  process.exit(1);
}

console.log("Every public string from the copy master renders verbatim.");
console.log("Copy verification passed.");
