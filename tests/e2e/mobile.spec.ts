import { expect, test } from "@playwright/test";

/**
 * Mobile behaviour at small widths. The mobile-chromium project runs this
 * file at 390px; the 320px and 375px sweeps run at explicit viewports.
 */

test.describe("mobile navigation", () => {
  // The hamburger menu only exists below the lg breakpoint, so these tests
  // create their own mobile viewport instead of using the project viewport.
  test("menu opens, closes on Escape and returns focus", async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();
    // The accessible label switches to the close state while the menu is open.
    await expect(
      page.getByRole("button", { name: "Close navigation menu" })
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Expertise", exact: true }).first()
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
    // Focus must return to the toggle, whose label is back to its closed state.
    const focusedOnToggle = await page.evaluate(() => {
      const active = document.activeElement;
      return (
        active?.tagName === "BUTTON" &&
        active.getAttribute("aria-label") === "Open navigation menu"
      );
    });
    expect(focusedOnToggle).toBe(true);
    await context.close();
  });

  test("menu closes after following a navigation link", async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "Projects", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Selected Software Engineering Projects" })
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
    await context.close();
  });

  test("menu toggle meets the 44px touch target", async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto("/");
    const box = await page
      .getByRole("button", { name: "Open navigation menu" })
      .boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
    await context.close();
  });
});

test.describe("no horizontal overflow at small viewports", () => {
  for (const width of [320, 375, 390, 768, 1024, 1280]) {
    test(`width ${width}px has no horizontal scroll`, async ({ browser }) => {
      const isMobileWidth = width < 768;
      const context = await browser.newContext({
        viewport: { width, height: 800 },
        isMobile: isMobileWidth,
        hasTouch: isMobileWidth,
      });
      const page = await context.newPage();
      for (const route of [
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
      ]) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow, `route ${route} overflows by ${overflow}px`).toBeLessThanOrEqual(0);
      }
      await context.close();
    });
  }
});

test.describe("mobile content checks", () => {
  test("hero portrait remains visible and uncropped", async ({ page }) => {
    await page.goto("/");
    const img = page.locator('img[src*="imiwak-portrait"]');
    await expect(img).toBeVisible();
    const loaded = await img.evaluate((node) => {
      const image = node as HTMLImageElement;
      return image.complete && image.naturalWidth > 0;
    });
    expect(loaded).toBe(true);
  });

  test("project cards stack and remain readable", async ({ page }) => {
    await page.goto("/projects/");
    const cards = page.locator("article");
    expect(await cards.count()).toBeGreaterThanOrEqual(3);
    for (const card of await cards.all()) {
      await expect(card).toBeVisible();
      const box = await card.boundingBox();
      expect(box!.width).toBeLessThanOrEqual(390);
    }
  });
});
