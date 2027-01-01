import { expect, test } from "@playwright/test";

/**
 * Hero redesign regression checks: the unified panel, the role badge
 * entrance sequence, contact badge interactions, portrait illumination
 * and reduced-motion behaviour.
 */

test.describe("unified hero panel", () => {
  test("panel renders with the layered gradient treatment", async ({ page }) => {
    await page.goto("/");
    const panel = page.locator(".hero-panel");
    await expect(panel).toBeVisible();
    const styles = await panel.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        radius: computed.borderRadius,
        borderImage: computed.borderImageSource,
        shadow: computed.boxShadow,
        background: computed.backgroundImage,
      };
    });
    expect(parseFloat(styles.radius)).toBeGreaterThanOrEqual(20);
    // Fine pink-to-yellow gradient border via the two-background technique.
    expect(styles.background).toContain("linear-gradient");
    expect(styles.background).toContain("radial-gradient");
    expect(styles.shadow).not.toBe("none");
  });

  test("panel contains every hero element", async ({ page }) => {
    await page.goto("/");
    const panel = page.locator(".hero-panel");
    await expect(panel.getByText("Colchester, United Kingdom")).toBeVisible();
    await expect(panel.getByRole("heading", { level: 1, name: "IMIWAK JUMBO" })).toBeVisible();
    await expect(panel.locator(".role-badge")).toHaveCount(3);
    await expect(
      panel.getByText(
        "I design, build and test full-stack software applications for healthcare technology, combining modern frontend development, backend engineering, secure APIs, database integration and reliable system architecture."
      )
    ).toBeVisible();
    await expect(panel.getByRole("link", { name: "Explore Software Projects" })).toBeVisible();
    await expect(panel.getByRole("link", { name: "View Experience" })).toBeVisible();
    await expect(panel.locator(".tech-chip")).toHaveCount(12);
    await expect(panel.locator(".contact-badge")).toHaveCount(3);
    await expect(panel.locator('img[src*="imiwak-portrait"]')).toBeVisible();
  });
});

test.describe("role badge entrance sequence", () => {
  test("all three badges complete within 1.5 seconds", async ({ page }) => {
    await page.goto("/");
    const badges = page.locator(".role-badge");
    const completions = await badges.evaluateAll((nodes) =>
      nodes.map((node) => {
        const computed = window.getComputedStyle(node);
        return parseFloat(computed.animationDelay) + parseFloat(computed.animationDuration);
      })
    );
    expect(completions).toHaveLength(3);
    for (const completion of completions) {
      expect(completion).toBeLessThanOrEqual(1.5);
    }
    // Staggered order: increasing completion times.
    expect(completions[0]).toBeLessThan(completions[1]);
    expect(completions[1]).toBeLessThan(completions[2]);
  });

  test("the light sweep runs exactly once and finishes within 1.5 seconds", async ({
    page,
  }) => {
    await page.goto("/");
    const sweep = await page
      .locator(".role-badges")
      .evaluate((node) => {
        const computed = window.getComputedStyle(node, "::after");
        return {
          delay: parseFloat(computed.animationDelay),
          duration: parseFloat(computed.animationDuration),
          iterations: computed.animationIterationCount,
          name: computed.animationName,
        };
      });
    expect(sweep.name).toBe("role-sweep");
    expect(sweep.iterations).toBe("1");
    expect(sweep.delay + sweep.duration).toBeLessThanOrEqual(1.5);
  });

  test("badges settle at full opacity without blur", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1600);
    const states = await page.locator(".role-badge").evaluateAll((nodes) =>
      nodes.map((node) => {
        const computed = window.getComputedStyle(node);
        return {
          opacity: computed.opacity,
          filter: computed.filter,
          transform: computed.transform,
        };
      })
    );
    for (const state of states) {
      expect(state.opacity).toBe("1");
      // The animation's to-state may persist as blur(0px), visually identical.
      expect(["none", "blur(0px)"]).toContain(state.filter);
      expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(state.transform);
    }
  });

  test("entrance animation causes no layout shift", async ({ page }) => {
    await page.goto("/");
    const group = page.locator(".role-badges");
    // Measured as early as possible after load, while the animation runs.
    const initial = await group.boundingBox();
    const initialScroll = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    expect(initial).not.toBeNull();
    expect(initial!.height).toBeGreaterThan(10);
    await page.waitForTimeout(1700);
    const settled = await group.boundingBox();
    const settledScroll = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    expect(settled).not.toBeNull();
    expect(settled!.width).toBe(initial!.width);
    expect(settled!.height).toBe(initial!.height);
    expect(settled!.x).toBe(initial!.x);
    expect(settledScroll).toBe(initialScroll);
  });

  test("reduced motion shows the badges immediately without animation", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");
    const states = await page.locator(".role-badge").evaluateAll((nodes) =>
      nodes.map((node) => {
        const computed = window.getComputedStyle(node);
        return {
          animationName: computed.animationName,
          opacity: computed.opacity,
          transform: computed.transform,
        };
      })
    );
    expect(states).toHaveLength(3);
    for (const state of states) {
      expect(state.animationName).toBe("none");
      expect(state.opacity).toBe("1");
      expect(state.transform).toBe("none");
    }
    const sweep = await page
      .locator(".role-badges")
      .evaluate((node) => window.getComputedStyle(node, "::after").animationName);
    expect(sweep).toBe("none");
    await context.close();
  });

  test("role badges are visually distinct from skill chips", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1600);
    const roleStyles = await page.locator(".role-badge").first().evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        radius: computed.borderRadius,
        weight: computed.fontWeight,
        spacing: computed.letterSpacing,
      };
    });
    const chipStyles = await page.locator(".tech-chip").first().evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        radius: computed.borderRadius,
        weight: computed.fontWeight,
        spacing: computed.letterSpacing,
      };
    });
    const spacing = (value: string) =>
      value === "normal" ? 0 : Math.abs(parseFloat(value));
    // Pills versus key caps: fully rounded, bolder, wider tracking.
    expect(parseFloat(roleStyles.radius)).toBeGreaterThan(
      parseFloat(chipStyles.radius)
    );
    expect(Number(roleStyles.weight)).toBeGreaterThan(Number(chipStyles.weight));
    expect(spacing(roleStyles.spacing)).toBeGreaterThan(spacing(chipStyles.spacing));
  });
});

test.describe("contact badge interactions", () => {
  test("hover raises the badge and increases the illumination", async ({ page }) => {
    await page.goto("/");
    const badge = page.locator(".contact-badge").first();
    await badge.hover();
    await page.waitForTimeout(260);
    const hover = await badge.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return { transform: computed.transform, shadow: computed.boxShadow };
    });
    expect(hover.transform).toContain("matrix");
    expect(hover.shadow).toContain("255, 92, 147");
    await page.mouse.move(500, 500);
    await page.waitForTimeout(260);
    const rest = await badge.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return { transform: computed.transform, shadow: computed.boxShadow };
    });
    expect(rest.transform).toBe("none");
  });

  test("keyboard focus keeps a visible focus indicator", async ({ page }) => {
    await page.goto("/");
    // Tab through the skip link and header controls into the hero content.
    const badge = page.locator('.contact-badge[href^="https://github"]');
    await badge.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    const outline = await badge.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return `${computed.outlineStyle}/${computed.outlineWidth}`;
    });
    expect(outline).not.toBe("none/0px");
    expect(outline).not.toBe("");
  });

  test("contact badges keep 44px touch targets", async ({ page }) => {
    await page.goto("/");
    const boxes = await page.locator(".contact-badge").evaluateAll((nodes) =>
      nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      })
    );
    for (const box of boxes) {
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("portrait illumination", () => {
  test("portrait keeps its proportions inside the panel", async ({ page }) => {
    await page.goto("/");
    const img = page.locator(".hero-portrait img");
    const info = await img.evaluate((node) => {
      const image = node as HTMLImageElement;
      const rect = image.getBoundingClientRect();
      return {
        loaded: image.complete && image.naturalWidth > 0,
        ratio: rect.width / rect.height,
        src: image.getAttribute("src"),
      };
    });
    expect(info.loaded).toBe(true);
    expect(info.src).toContain("imiwak-portrait.jpeg");
    expect(info.ratio).toBeGreaterThan(0.75);
    expect(info.ratio).toBeLessThan(0.85);
  });

  test("hovering the portrait lifts it and intensifies the glow", async ({ page }) => {
    await page.goto("/");
    const portrait = page.locator(".hero-portrait");
    const glowBefore = await portrait.evaluate((node) => {
      const computed = window.getComputedStyle(node, "::before");
      return {
        exists: computed.content === '""',
        background: computed.backgroundImage,
        opacity: computed.opacity,
        transform: computed.transform,
      };
    });
    expect(glowBefore.exists).toBe(true);
    expect(glowBefore.background).toContain("radial-gradient");

    await portrait.hover();
    await page.waitForTimeout(420);
    const hover = await portrait.evaluate((node) => {
      const container = window.getComputedStyle(node);
      const glow = window.getComputedStyle(node, "::before");
      return {
        containerTransform: container.transform,
        glowOpacity: glow.opacity,
        glowAnimation: glow.animationName,
      };
    });
    expect(hover.containerTransform).toContain("matrix");
    expect(hover.glowAnimation).toBe("portrait-pulse");
    await page.waitForTimeout(600);
    const settled = await portrait.evaluate(
      (node) => window.getComputedStyle(node, "::before").opacity
    );
    expect(parseFloat(settled)).toBeGreaterThan(parseFloat(glowBefore.opacity));
  });

  test("reduced motion removes the portrait pulse and lift", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");
    const portrait = page.locator(".hero-portrait");
    await portrait.hover();
    await page.waitForTimeout(120);
    const state = await portrait.evaluate((node) => {
      const container = window.getComputedStyle(node);
      const glow = window.getComputedStyle(node, "::before");
      return {
        containerTransform: container.transform,
        glowAnimation: glow.animationName,
        glowPresent: glow.backgroundImage !== "none",
      };
    });
    expect(state.containerTransform).toBe("none");
    expect(state.glowAnimation).toBe("none");
    expect(state.glowPresent).toBe(true);
    await context.close();
  });
});

test.describe("hero across viewports", () => {
  for (const width of [320, 375, 390, 768, 1024, 1280, 1440]) {
    test(`width ${width}px has no overflow and keeps all hero content`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        isMobile: width < 768,
        hasTouch: width < 768,
      });
      const page = await context.newPage();
      await page.goto("/");
      await page.waitForTimeout(1600);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `hero overflows by ${overflow}px at ${width}px`).toBeLessThanOrEqual(
        0
      );
      // Every role badge label renders fully.
      for (const label of [
        "SOFTWARE ENGINEER",
        "FULL-STACK DEVELOPER",
        "HEALTHTECH ENGINEER",
      ]) {
        const badge = page.locator(".role-badge", { hasText: label });
        await expect(badge).toHaveCount(1);
        const box = await badge.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.width).toBeGreaterThan(0);
      }
      await context.close();
    });
  }
});
