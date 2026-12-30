#!/usr/bin/env node
/**
 * Copy manifest generator.
 *
 * Reads the approved website copy master (an owner-supplied document that is
 * NOT committed to this repository) and mechanically extracts every
 * visitor-facing string into scripts/copy-manifest.json. The manifest is
 * committed; scripts/verify-copy.mjs then proves that every one of those
 * strings survives the static render verbatim, with no paraphrasing.
 *
 * Usage: node scripts/generate-copy-manifest.mjs --input <master.md>
 *
 * Extraction rules:
 *  - Sections C to P are processed; A (route registry), B (shared labels,
 *    listed explicitly below), and Q (implementation instructions) are handled
 *    separately.
 *  - Values of whitelisted "Label:" fields become entries.
 *  - Standalone paragraphs, "###" headings and "- **Lead:** text" bullets
 *    become entries.
 *  - Button labels drop a trailing sentence period ("Read engineering and
 *    APIs." renders as the button text "Read engineering and APIs"), and any
 *    parenthesised URL is dropped because it is a href, not visible text.
 *  - Markdown links reduce to their text; **bold** and `code` markers are
 *    removed (the render pipeline keeps the words, not the markers).
 *  - Values containing " | " are split into separate entries, because the
 *    render may place the parts in different elements.
 *  - The home description is emitted as an attribute-only entry (it lives in
 *    the meta description, not the body text).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const inputIndex = args.indexOf("--input");
if (inputIndex === -1 || !args[inputIndex + 1]) {
  console.error("Usage: node scripts/generate-copy-manifest.mjs --input <master.md>");
  process.exit(1);
}

const master = readFileSync(resolve(process.cwd(), args[inputIndex + 1]), "utf8");
const lines = master.split(/\r?\n/);

/** Labels whose values are rendered public copy. */
const VALUE_LABELS = new Set([
  "H1",
  "Heading",
  "Eyebrow",
  "Body",
  "Supporting body",
  "Introduction",
  "Subtitle",
  "Opening",
  "CTA",
  "Card CTA",
  "Card action (all)",
  "Descriptor",
  "Card body",
  "Card title",
  "Card heading",
  "Status",
  "Status text",
  "Status note",
  "Footer text",
  "Location label",
  "Footer copyright",
  "Home title",
  "Browser title",
  "Home description",
  "About title",
  "Expertise title",
  "Projects title",
  "Education title",
  "Experience title",
  "Publications title",
  "Contact title",
  "Skip link",
  "Mobile menu open",
  "Mobile menu close",
  "Qualification",
  "Certification",
  "Employer",
  "Location",
  "Email link label",
  "GitHub link label",
  "LinkedIn link label",
  "Privacy copy",
  "ORCID label",
  "ORCID status",
  "ORCID placeholder",
  "Visible label",
  "Visible URL",
  "Button",
  "Section heading",
  "How I check the work",
  "What I look for",
  "Why it matters",
  "How I assess it",
  "Where my work shows it",
  "Six preview card titles",
  "Role badges, in order",
  "Hero introductory copy",
  "Hero primary actions",
  "Hero skills",
  "Hero contact actions",
  "Links",
  "Site logo, visible",
  "Cards",
]);

/** Button-like labels where a trailing sentence period is dropped. */
const BUTTON_LABELS = new Set(["CTA", "Card CTA", "Card action (all)", "Button"]);

/** Labels that are structural or implementation notes only. */
const SKIP_LABELS = new Set([
  "Anchor",
  "Anchor rule",
  "Button rule (implementation only)",
  "Logo interaction (implementation only)",
  "ORCID activation rule",
  "Publication route rule",
  "Image",
  "Image mapping",
  "Portrait",
  "Hero image",
  "Hero skill destination mapping",
]);

/** Section B lines to process, by exact label. */
const SECTION_B_LABELS = new Set([
  "Site logo, visible",
  "Footer text",
  "Location label",
  "Links",
]);

/** Section P lines to process, by exact label. */
const SECTION_P_LABELS = new Set([
  "Home title",
  "Home description",
  "About title",
  "Expertise title",
  "Projects title",
  "Education title",
  "Experience title",
  "Publications title",
  "Contact title",
  "Back link labels",
  "Skip link",
  "Mobile menu open",
  "Mobile menu close",
  "Footer copyright",
]);

function normalize(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripParentheticalUrl(value) {
  return value
    .replace(/\s*\((?:https?:\/\/|mailto:|\/)[^)]*\)/g, "")
    .trim();
}

/** Editorial sub-headings inside section C that name document sections, not page copy. */
const SKIP_HEADINGS = new Set([
  "About preview",
  "Expertise preview",
  "Projects preview",
  "Experience preview",
  "Education preview",
  "Contact preview",
]);

/** Rendered shared labels whose wording comes from the master's field labels. */
const FIXED_ENTRIES = [
  "How I check the work",
  "What I look for",
  "Why it matters",
  "How I assess it",
  "Where my work shows it",
  "Related work",
];

/** Strings that live in attributes rather than body text. */
const FIXED_ATTR_ENTRIES = ["Read skill explanation"];

/**
 * "Close navigation menu" exists only as client state (the static export
 * renders the closed menu, labelled "Open navigation menu"), so it cannot be
 * checked against static HTML. The e2e suite asserts it after interaction.
 */
const CLIENT_STATE_ENTRIES = new Set(["Close navigation menu"]);

const entries = [];

function add(text, { attr = false } = {}) {
  const normalized = normalize(text);
  if (!normalized) {
    return;
  }
  if (normalized.includes(" | ")) {
    for (const part of normalized.split(" | ")) {
      const trimmed = part.trim();
      if (trimmed) {
        entries.push({ text: trimmed, attr });
      }
    }
    return;
  }
  entries.push({ text: normalized, attr });
}

function labelOf(line) {
  const match = line.match(/^\*\*([^*]+):\*\*\s?(.*)$/);
  return match ? { label: match[1].trim(), value: match[2] } : null;
}

let section = null;

for (const line of lines) {
  const sectionMatch = line.match(/^## ([A-Q])\./);

  if (sectionMatch) {
    section = sectionMatch[1];
    continue;
  }

  if (!line.trim() || section === null) {
    continue;
  }

  // Skip section A (route registry) and Q (implementation instructions).
  if (section === "A" || section === "Q") {
    continue;
  }

  const labeled = labelOf(line);

  if (section === "B") {
    if (labeled && SECTION_B_LABELS.has(labeled.label)) {
      if (labeled.label === "Site logo, visible") {
        const codeSpan = labeled.value.match(/`([^`]+)`/);
        if (codeSpan) {
          add(codeSpan[1]);
        }
      } else {
        add(labeled.value);
      }
    }
    continue;
  }

  if (section === "P") {
    if (labeled && SECTION_P_LABELS.has(labeled.label)) {
      if (labeled.label === "Home description") {
        add(labeled.value, { attr: true });
      } else {
        add(labeled.value);
      }
    }
    continue;
  }

  if (labeled) {
    if (SKIP_LABELS.has(labeled.label)) {
      continue;
    }
    if (labeled.label === "Site logo, visible" && section === "B") {
      const codeSpan = labeled.value.match(/`([^`]+)`/);
      if (codeSpan) {
        add(codeSpan[1]);
      }
      continue;
    }
    if (VALUE_LABELS.has(labeled.label)) {
      let value = normalize(labeled.value);
      if (BUTTON_LABELS.has(labeled.label)) {
        value = stripParentheticalUrl(value);
        value = value.replace(/\.$/, "");
      } else if (
        labeled.label === "CTA" ||
        labeled.label === "Hero primary actions" ||
        labeled.label === "Card CTA"
      ) {
        value = stripParentheticalUrl(value);
      }
      add(value);
    }
    continue;
  }

  // "### Heading" lines are rendered section headings.
  const heading = line.match(/^###\s+(.+)$/);
  if (heading) {
    if (!SKIP_HEADINGS.has(heading[1].trim())) {
      add(heading[1]);
    }
    continue;
  }

  // "- **Lead:** excerpt" or "- **Lead.** text" bullets. Section E bullets
  // also carry a trailing "**Button:** label." that is split into its own
  // entry (rendered as a separate control with no sentence period).
  const bullet = line.match(/^-\s+\*\*(.+?)\*\*:?\s*(.*)$/);
  if (bullet) {
    add(bullet[1].replace(/:$/, ""));
    let rest = bullet[2];
    const button = rest.match(/^(.*)\s+\*\*Button:\*\*\s+(.+)$/);
    if (button) {
      rest = button[1];
      add(button[2].replace(/\.$/, ""));
    }
    if (rest) {
      add(rest);
    }
    continue;
  }

  // Standalone paragraph lines (not table rows, not notes).
  if (!line.startsWith("|") && !line.startsWith("#") && !line.startsWith("**Release") && !line.startsWith("**Editorial") && !line.startsWith("**Evidence boundary")) {
    add(line);
  }
}

const unique = [];
const seen = new Set();
for (const entry of entries) {
  if (!entry.attr && CLIENT_STATE_ENTRIES.has(entry.text)) {
    continue;
  }
  const key = `${entry.attr ? "attr:" : "text:"}${entry.text}`;
  if (!seen.has(key)) {
    seen.add(key);
    unique.push(entry);
  }
}

for (const text of FIXED_ENTRIES) {
  const key = `text:${text}`;
  if (!seen.has(key)) {
    seen.add(key);
    unique.push({ text, attr: false });
  }
}

for (const text of FIXED_ATTR_ENTRIES) {
  const key = `attr:${text}`;
  if (!seen.has(key)) {
    seen.add(key);
    unique.push({ text, attr: true });
  }
}

const manifest = {
  source: "Imiwak_Jumbo_Portfolio_Website_Copy_Master_v1.0.md (owner-supplied, not committed)",
  generated: new Date().toISOString(),
  entries: unique,
};

writeFileSync(
  resolve(process.cwd(), "scripts/copy-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`
);

console.log(`Wrote scripts/copy-manifest.json with ${unique.length} entries.`);
console.log(`  body-text entries: ${unique.filter((e) => !e.attr).length}`);
console.log(`  attribute entries: ${unique.filter((e) => e.attr).length}`);
