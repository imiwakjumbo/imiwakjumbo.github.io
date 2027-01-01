// Geometric verification of the perimeter lights (run against out/ on :4173).
// Usage: node scripts/verify-perimeter.mjs [baseUrl]
import { chromium } from "@playwright/test";

const BASE = process.argv[2] ?? "http://127.0.0.1:4173";
const browser = await chromium.launch();
let failures = 0;
const fail = (message) => {
  failures += 1;
  console.log(`  FAIL ${message}`);
};

for (const width of [1440, 1024, 768, 390, 320]) {
  console.log(`\n[${width}px]`);
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  const result = await page.evaluate(() => {
    /**
     * Signed distance from a point to the boundary of a rounded rectangle:
     * 0 on the border, negative inside, positive outside.
     */
    function roundedRectDistance(px, py, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      const cx = Math.min(Math.max(px, x + r), x + w - r);
      const cy = Math.min(Math.max(py, y + r), y + h - r);
      return Math.hypot(px - cx, py - cy) - r;
    }
    const report = {};
    const measure = (svgSelector, targetSelector, inset) => {
      const svg = document.querySelector(svgSelector);
      const target = document.querySelector(targetSelector);
      const path = svg.querySelector("[data-layer]");
      const s = svg.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0;
      const total = path.getTotalLength();
      let maxDeviation = 0;
      for (let i = 0; i < 240; i += 1) {
        const p = path.getPointAtLength((i / 240) * total);
        // The stroke centre sits `inset` inside the outer edge: on the
        // border line itself, so the signed distance must equal -inset.
        const d = roundedRectDistance(p.x, p.y, 0, 0, t.width, t.height, radius);
        maxDeviation = Math.max(maxDeviation, Math.abs(d + inset));
      }
      return {
        inset,
        svgVsTarget: {
          dx: Math.abs(s.left - t.left),
          dy: Math.abs(s.top - t.top),
          dw: Math.abs(s.width - t.width),
          dh: Math.abs(s.height - t.height),
        },
        target: { w: t.width, h: t.height, radius },
        maxDeviation,
        total,
      };
    };
    report.panel = measure(".perimeter-light.panel-light", ".hero-panel", 0.5);
    report.portrait = measure(".perimeter-light.portrait-light", ".hero-portrait > div > div.relative.overflow-hidden", -1);

    // Walk one revolution by pausing the animations and setting their time.
    const head = document.querySelector(".perimeter-light.panel-light .panel-light__head");
    const portraitHead = document.querySelector(".perimeter-light.portrait-light .portrait-light__head");
    const animations = [...document.querySelectorAll(".perimeter-light__moving")].flatMap((n) => n.getAnimations());
    const sample = (headEl, svgSelector, phases) => {
      const svg = document.querySelector(svgSelector);
      const path = svg.querySelector("[data-layer]");
      const total = path.getTotalLength();
      const dur = parseFloat(getComputedStyle(headEl).animationDuration);
      const points = [];
      animations.forEach((a) => a.pause());
      for (let k = 0; k < phases; k += 1) {
        const time = (k / phases) * dur * 1000 + 1;
        animations.forEach((a) => {
          a.currentTime = time;
        });
        const offset = parseFloat(getComputedStyle(headEl).strokeDashoffset);
        const s = ((-offset % 100) + 100) % 100;
        const p = path.getPointAtLength((s / 100) * total);
        points.push({ phase: k, x: p.x, y: p.y });
      }
      animations.forEach((a) => a.play());
      return { dur, points };
    };
    report.panelWalk = sample(head, ".perimeter-light.panel-light", 16);
    report.portraitWalk = sample(portraitHead, ".perimeter-light.portrait-light", 16);
    report.orbitLeft = document.querySelectorAll(".hero-orbit").length;
    report.perimeterLights = [...document.querySelectorAll(".perimeter-light")].map((n) => ({
      cls: n.getAttribute("class"),
      parent: n.parentElement.getAttribute("class").slice(0, 40),
    }));
    return report;
  });

  for (const key of ["panel", "portrait"]) {
    const m = result[key];
    const boxOk = Object.values(m.svgVsTarget).every((v) => v <= 0.6);
    console.log(
      `  ${key}: svg vs border box ${JSON.stringify(m.svgVsTarget)} ${boxOk ? "ok" : "MISALIGNED"}; ` +
        `target ${m.target.w.toFixed(1)}x${m.target.h.toFixed(1)} r=${m.target.radius}; ` +
        `max path deviation from the border line ${m.maxDeviation.toFixed(3)}px`
    );
    if (!boxOk) fail(`${key}: SVG box differs from the element border box at ${width}px`);
    if (m.maxDeviation > 1) fail(`${key}: path deviates ${m.maxDeviation}px from the rounded border at ${width}px`);
  }
  for (const [key, m] of [["panel", result.panelWalk], ["portrait", result.portraitWalk]]) {
    const t = key === "panel" ? result.panel.target : result.portrait.target;
    const sides = m.points.map((p) => {
      const fromLeft = p.x;
      const fromRight = t.w - p.x;
      const fromTop = p.y;
      const fromBottom = t.h - p.y;
      const min = Math.min(fromLeft, fromRight, fromTop, fromBottom);
      return min === fromTop ? "T" : min === fromRight ? "R" : min === fromBottom ? "B" : "L";
    });
    const firstVisits = ["T", "R", "B", "L"].map((side) => sides.indexOf(side));
    const clockwise = firstVisits.every((v, i, arr) => v >= 0 && (i === 0 || v > arr[i - 1]));
    console.log(
      `  ${key}: ${m.dur}s revolution; sides visited in phase order: ${sides.join("")} ` +
        `${clockwise ? "(clockwise: top, right, bottom, left)" : "NOT CLOCKWISE"}`
    );
    if (!clockwise) fail(`${key}: light does not travel clockwise through all four sides at ${width}px`);
  }
  if (result.orbitLeft !== 0) fail("old .hero-orbit layer still present");
  if (result.perimeterLights.length !== 2) fail(`expected exactly two perimeter lights, found ${result.perimeterLights.length}`);
  await context.close();
}

await browser.close();
if (failures > 0) {
  console.log(`\nPerimeter verification FAILED with ${failures} error(s).`);
  process.exit(1);
}
console.log("\nPerimeter verification passed.");
