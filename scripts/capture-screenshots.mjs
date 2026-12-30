import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:4173";
const OUT_DIR = "/tmp/render";

const shots = [
  { name: "home-desktop", url: "/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "home-mobile", url: "/", viewport: { width: 390, height: 844 }, fullPage: true },
  { name: "home-320", url: "/", viewport: { width: 320, height: 800 }, fullPage: true },
  { name: "projects-desktop", url: "/projects/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "medlattice-desktop", url: "/projects/medlattice/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "medcode-desktop", url: "/projects/medcode-assurance-lab/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "vectora-desktop", url: "/projects/vectora/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "about-desktop", url: "/about/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "principles-desktop", url: "/principles/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "skills-desktop", url: "/skills/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "skills-category-desktop", url: "/skills/engineering-apis/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "skills-category-mobile", url: "/skills/security-delivery/", viewport: { width: 390, height: 844 }, fullPage: true },
  { name: "experience-desktop", url: "/experience/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "education-desktop", url: "/education/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "publications-desktop", url: "/publications/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "contact-mobile", url: "/contact/", viewport: { width: 390, height: 844 }, fullPage: true },
];

const browser = await chromium.launch();
mkdirSync(OUT_DIR, { recursive: true });

for (const shot of shots) {
  const context = await browser.newContext({ viewport: shot.viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${BASE}${shot.url}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1900);
  await page.screenshot({ path: `${OUT_DIR}/${shot.name}.png`, fullPage: shot.fullPage });
  await context.close();
  console.log(`captured ${shot.name}`);
}

await browser.close();
