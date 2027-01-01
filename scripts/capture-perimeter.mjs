// Captures the perimeter lights at eight animation phases (run against out/).
// Usage: node scripts/capture-perimeter.mjs [baseUrl] [outDir]
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const BASE = process.argv[2] ?? "http://127.0.0.1:4173";
const OUT = process.argv[3] ?? "/tmp/render";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

for (const width of [1440, 390]) {
  // A tall viewport lets each full clip fit without scrolling.
  const context = await browser.newContext({ viewport: { width, height: width >= 1000 ? 1100 : 1700 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  for (const [name, svgSelector, pad] of [
    ["panel", ".perimeter-light.panel-light", 36],
    ["portrait", ".perimeter-light.portrait-light", 28],
  ]) {
    // Scroll the element into view so the clip lies inside the viewport.
    await page.evaluate((selector) => {
      document.querySelector(selector).scrollIntoView({ block: "start" });
      window.scrollBy(0, -60);
    }, svgSelector);
    await page.waitForTimeout(300);
    const shifted = await page.evaluate(
      ([selector, padding]) => {
        const r = document.querySelector(selector).getBoundingClientRect();
        return { x: r.left - padding, y: r.top - padding, width: r.width + padding * 2, height: r.height + padding * 2 };
      },
      [svgSelector, pad]
    );

    await page.evaluate((selector) => {
      const svg = document.querySelector(selector);
      svg
        .querySelectorAll(".perimeter-light__moving")
        .forEach((node) => node.getAnimations().forEach((a) => a.pause()));
    }, svgSelector);

    for (let k = 0; k < 8; k += 1) {
      await page.evaluate(
        ([selector, phase]) => {
          const svg = document.querySelector(selector);
          const dur = parseFloat(
            getComputedStyle(svg.querySelector(".perimeter-light__moving")).animationDuration
          );
          svg.querySelectorAll(".perimeter-light__moving").forEach((node) =>
            node.getAnimations().forEach((a) => {
              a.currentTime = phase * dur * 1000 + 1;
            })
          );
        },
        [svgSelector, k / 8]
      );
      await page.waitForTimeout(150);
      await page.screenshot({
        path: `${OUT}/frame-${name}-${width}-${k}.png`,
        clip: shifted,
      });
    }
    console.log(`captured 8 phases of ${name} at ${width}px (clip ${Math.round(shifted.width)}x${Math.round(shifted.height)})`);
  }
  await context.close();
}
await browser.close();
