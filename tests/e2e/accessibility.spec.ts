import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about/",
  "/principles/",
  "/skills/",
  "/skills/software-engineering-architecture/",
  "/skills/frontend-interaction/",
  "/skills/engineering-apis/",
  "/skills/databases-integration/",
  "/skills/healthcare-systems/",
  "/skills/security-delivery/",
  "/skills/ai-evaluation/",
  "/skills/data-analytics/",
  "/experience/",
  "/projects/",
  "/projects/medlattice/",
  "/projects/medcode-assurance-lab/",
  "/projects/vectora/",
  "/education/",
  "/publications/",
  "/contact/",
];

test.describe("automated accessibility checks (desktop)", () => {
  for (const route of routes) {
    test(`axe scan ${route}`, async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      const violations = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical"
      );
      expect(
        violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          nodes: violation.nodes.length,
        })),
        `axe violations on ${route}: ${violations
          .map((v) => v.id)
          .join(", ")}`
      ).toEqual([]);
    });
  }
});

test.describe("keyboard navigation", () => {
  test("skip link is the first focus stop and jumps to main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.textContent);
    expect(focused).toContain("Skip to main content");
    await page.keyboard.press("Enter");
    const mainFocused = await page.evaluate(() =>
      document.activeElement?.id === "main"
    );
    expect(mainFocused).toBe(true);
  });

  test("desktop navigation links are keyboard reachable", async ({ page }) => {
    await page.goto("/");
    const about = page.getByRole("link", { name: "About", exact: true }).first();
    await about.focus();
    expect(await about.evaluate((node) => node === document.activeElement)).toBe(true);
  });

  test("keyboard focus shows a visible focus indicator", async ({ page }) => {
    await page.goto("/");
    const link = page.getByRole("link", { name: "Explore Software Projects" });
    await link.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => {
      const node = document.activeElement;
      if (!node) {
        return "none/0px";
      }
      const style = window.getComputedStyle(node);
      return `${style.outlineStyle}/${style.outlineWidth}`;
    });
    expect(outline).not.toBe("none/0px");
    expect(outline).not.toBe("");
  });

  test("linked keycap badges show a clear focus state", async ({ page }) => {
    await page.goto("/skills/");
    const chip = page.locator("a.tech-chip--link").first();
    await chip.focus();
    const outline = await chip.evaluate((node) => {
      const style = window.getComputedStyle(node);
      return `${style.outlineStyle}/${style.outlineWidth}`;
    });
    expect(outline).not.toBe("none/0px");
  });

  test("principle cards are focusable links with visible text", async ({ page }) => {
    await page.goto("/about/");
    const card = page.getByRole("link", { name: /Requirements become executable contracts/ }).first();
    await card.focus();
    expect(await card.evaluate((node) => node === document.activeElement)).toBe(true);
  });
});

test.describe("reduced motion", () => {
  test("prefers-reduced-motion disables transitions", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/projects/");
    const card = page.locator("article").first();
    const duration = await card.evaluate((node) =>
      window.getComputedStyle(node).transitionDuration
    );
    expect(parseFloat(duration)).toBeLessThanOrEqual(0.02);
    await context.close();
  });
});
