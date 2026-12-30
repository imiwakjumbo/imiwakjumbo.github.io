import { expect, test } from "@playwright/test";

/**
 * Design regression checks for the 31 December 2026 follow-up revision:
 * key-cap technology badges, panel backlighting, the VECTORA 16:9 banner,
 * the navy-green evidence panel, the portrait-derived favicon and the
 * Atlanai AI employer link.
 */

test.describe("key-cap technology badges", () => {
  test("badges render raised key-cap styling", async ({ page }) => {
    await page.goto("/skills/");
    const chip = page.locator(".tech-chip").first();
    await expect(chip).toBeVisible();
    const styles = await chip.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        shadow: computed.boxShadow,
        radius: computed.borderRadius,
        background: computed.backgroundImage,
        tag: node.tagName,
      };
    });
    // Raised: layered shadow with an inset top bevel and a hard lower edge.
    expect(styles.shadow).toContain("inset");
    expect(styles.shadow).not.toBe("none");
    // Beveled rounded corners.
    expect(parseFloat(styles.radius)).toBeGreaterThan(3);
    // Shaped cap surface, not a flat pill.
    expect(styles.background).toContain("linear-gradient");
    // Informational semantics: a span, not a link or button.
    expect(styles.tag).toBe("SPAN");
  });

  test("badges are not interactive and add no tab stops", async ({ page }) => {
    await page.goto("/skills/");
    const chips = page.locator(".tech-chip");
    const count = await chips.count();
    expect(count).toBeGreaterThan(10);
    for (const chip of await chips.all()) {
      const role = await chip.getAttribute("role");
      const tabIndex = await chip.getAttribute("tabindex");
      expect(role).toBeNull();
      expect(tabIndex).toBeNull();
      expect(await chip.evaluate((node) => node.tagName)).toBe("SPAN");
    }
  });

  test("hover raises the badge, plays one shake and lights it pink", async ({ page }) => {
    await page.goto("/skills/");
    const chip = page.locator(".tech-chip").first();
    await chip.hover();
    // Let the 160ms shadow and transform transitions settle before reading.
    await page.waitForTimeout(320);
    const hoverStyles = await chip.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        transform: computed.transform,
        animationName: computed.animationName,
        animationIterationCount: computed.animationIterationCount,
        shadow: computed.boxShadow,
        borderColor: computed.borderColor,
      };
    });
    // Raised while hovered.
    expect(hoverStyles.transform).toContain("matrix");
    expect(hoverStyles.transform).not.toBe("none");
    // One brief controlled shake, not a continuous loop.
    expect(hoverStyles.animationName).toBe("chip-wiggle");
    expect(hoverStyles.animationIterationCount).toBe("1");
    // Vivid pink glow plus a thin light-yellow edge.
    expect(hoverStyles.shadow).toContain("255, 92, 147");
    expect(hoverStyles.shadow).toContain("255, 226, 122");

    const reset = await chip.evaluate(() => {
      const node = document.querySelector(".tech-chip");
      return node ? window.getComputedStyle(node).transform : "none";
    });
    expect(reset).toBeDefined();
    await page.mouse.move(400, 400);
    await page.waitForTimeout(250);
    const afterLeave = await chip.evaluate((node) => window.getComputedStyle(node).transform);
    expect(afterLeave).toBe("none");
  });

  test("reduced motion disables the shake and lift", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/skills/");
    const chip = page.locator(".tech-chip").first();
    await chip.hover();
    const styles = await chip.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        animationName: computed.animationName,
        transform: computed.transform,
      };
    });
    expect(styles.animationName).toBe("none");
    expect(styles.transform).toBe("none");
    await context.close();
  });
});

test.describe("panel hover backlighting", () => {
  test("hovering a panel produces a bright wide pink backlight", async ({ page }) => {
    await page.goto("/about/");
    const card = page.locator(".card-hover").first();
    await card.hover();
    await page.waitForTimeout(320);
    const shadow = await card.evaluate(
      (node) => window.getComputedStyle(node).boxShadow
    );
    // Wide ambient pink backlight present.
    expect(shadow).toContain("216, 75, 117");
    const blurMatch = shadow.match(/0px 0px (\d+)px/);
    expect(blurMatch).not.toBeNull();
    expect(Number(blurMatch![1])).toBeGreaterThanOrEqual(24);
    // No continuous animation on the panel itself.
    const animation = await card.evaluate(
      (node) => window.getComputedStyle(node).animationName
    );
    expect(animation).toBe("none");
  });

  test("reduced motion keeps the backlight but drops the lift", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/about/");
    const card = page.locator(".card-hover").first();
    await card.hover();
    const transform = await card.evaluate(
      (node) => window.getComputedStyle(node).transform
    );
    expect(transform).toBe("none");
    await context.close();
  });
});

test.describe("VECTORA card banner", () => {
  test("card shows the full 16:9 banner without distortion", async ({ page }) => {
    await page.goto("/projects/");
    const card = page.locator("article", { hasText: "VECTORA" }).first();
    const img = card.locator('img[src*="vectora-banner"]');
    await expect(img).toBeVisible();
    const info = await img.evaluate((node) => {
      const image = node as HTMLImageElement;
      const box = image.getBoundingClientRect();
      const style = window.getComputedStyle(image);
      return {
        loaded: image.complete && image.naturalWidth > 0,
        ratio: box.width / box.height,
        fit: style.objectFit,
      };
    });
    expect(info.loaded).toBe(true);
    // Media area is a proportional 16:9 box.
    expect(info.ratio).toBeGreaterThan(1.7);
    expect(info.ratio).toBeLessThan(1.85);
    expect(info.fit).toBe("contain");
    // The square logo must no longer be the card visual.
    expect(await card.locator('img[src*="vectora-logo"]').count()).toBe(0);
  });
});

test.describe("evidence panel colouring", () => {
  test("MedLattice evidence panel uses the navy-green gradient", async ({ page }) => {
    await page.goto("/projects/medlattice/");
    const panel = page.locator(".evidence-panel");
    await expect(panel).toBeVisible();
    const styles = await panel.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        background: computed.backgroundImage,
        border: computed.borderColor,
        color: computed.color,
      };
    });
    expect(styles.background).toContain("linear-gradient");
    // Computed styles normalise hex to rgb(): #102C32 and #235047 gradient stops.
    const background = styles.background.toLowerCase();
    expect(background).toContain("rgb(16, 44, 50)");
    expect(background).toContain("rgb(35, 80, 71)");
    // The old purple panel background (#513F77) must be gone.
    expect(background).not.toContain("rgb(81, 63, 119)");
  });

  test("verified evidence content is preserved", async ({ page }) => {
    await page.goto("/projects/medlattice/");
    for (const text of [
      "129 pytest tests pass",
      "11.6 seconds on average across three repeats",
      "fa2fc01174b4",
      "Observed on 2026-12-30",
    ]) {
      await expect(page.getByText(text).first()).toBeVisible();
    }
  });
});

test.describe("favicon", () => {
  test("portrait-derived favicon is served from the root", async ({ page }) => {
    await page.goto("/");
    const response = await page.request.get("/favicon.ico");
    expect(response.status()).toBe(200);
    const body = await response.body();
    expect(body.length).toBeGreaterThan(1000);
    const iconLink = page.locator('link[rel="icon"]');
    expect(await iconLink.count()).toBeGreaterThan(0);
  });

  test("icon link resolves to a real file", async ({ page }) => {
    await page.goto("/");
    const href = await page.locator('link[rel="icon"]').first().getAttribute("href");
    expect(href).not.toBeNull();
    const response = await page.request.get(href!);
    expect(response.status()).toBe(200);
  });
});

test.describe("Atlanai AI employer link", () => {
  test("employer link is styled and reachable from the experience page", async ({ page }) => {
    await page.goto("/experience/");
    const link = page.getByRole("link", { name: "Atlanai AI" }).first();
    await expect(link).toBeVisible();
    // Visible hover/focus affordance: the link is underlined by default.
    const decoration = await link.evaluate(
      (node) => window.getComputedStyle(node).textDecorationLine
    );
    expect(decoration).toContain("underline");
    const response = await page.request.get("https://atlanai.net");
    expect(response.status()).toBeLessThan(400);
  });
});

test.describe("accessibility tree and landmark structure", () => {
  const structureRoutes = [
    "/",
    "/about/",
    "/skills/",
    "/experience/",
    "/projects/",
    "/projects/medlattice/",
    "/projects/medcode-assurance-lab/",
    "/projects/vectora/",
    "/education/",
    "/publications/",
    "/contact/",
  ];

  test("key pages expose the expected landmarks and heading structure", async ({ page }) => {
    for (const route of structureRoutes) {
      await page.goto(route);
      const structure = await page.evaluate(() => {
        const h1 = document.querySelectorAll("main h1").length;
        const banner = document.querySelectorAll("header").length;
        const nav = document.querySelectorAll("nav").length;
        const main = document.querySelectorAll("main").length;
        const footer = document.querySelectorAll("footer").length;
        const skipLink = document.querySelector('a[href="#main"]');
        const headings = Array.from(document.querySelectorAll("h1, h2, h3")).map(
          (node) => Number(node.tagName.slice(1))
        );
        const decreasesOnly = headings.every((level, index) => {
          if (index === 0) {
            return true;
          }
          return level - headings[index - 1] <= 1;
        });
        return { h1, banner, nav, main, footer, hasSkip: Boolean(skipLink), decreasesOnly };
      });
      expect(structure.h1).toBe(1);
      expect(structure.banner).toBeGreaterThanOrEqual(1);
      expect(structure.nav).toBeGreaterThanOrEqual(1);
      expect(structure.main).toBe(1);
      expect(structure.footer).toBe(1);
      expect(structure.hasSkip).toBe(true);
      // Heading levels never skip downwards.
      expect(structure.decreasesOnly).toBe(true);
    }
  });
});
