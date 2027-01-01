import { expect, test } from "@playwright/test";

/**
 * Design regression checks: key-cap technology badges (now navigable links),
 * panel backlighting, the VECTORA 16:9 banner, the navy-green evidence panel,
 * the header wordmark treatment, the portrait-derived favicon and the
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
      };
    });
    // Raised: layered shadow with an inset top bevel and a hard lower edge.
    expect(styles.shadow).toContain("inset");
    expect(styles.shadow).not.toBe("none");
    // Beveled rounded corners.
    expect(parseFloat(styles.radius)).toBeGreaterThan(3);
    // Shaped cap surface, not a flat pill.
    expect(styles.background).toContain("linear-gradient");
  });

  test("navigable badges are real links to anchored subsections", async ({ page }) => {
    await page.goto("/skills/");
    const chips = page.locator("a.tech-chip--link");
    const count = await chips.count();
    expect(count).toBeGreaterThan(10);
    for (const chip of await chips.all()) {
      // Every linked badge resolves to a routed reading page with a fragment.
      const href = await chip.getAttribute("href");
      expect(href).toMatch(/^\/skills\/[a-z-]+\/#[a-z0-9-]+$/);
      // Keycap appearance is preserved on the link variant.
      expect(await chip.getAttribute("title")).toBe("Read skill explanation");
    }
  });

  test("linked keycaps keep the keycap silhouette and gain a focus state", async ({ page }) => {
    await page.goto("/skills/");
    const chip = page.locator("a.tech-chip--link").first();
    const styles = await chip.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        shadow: computed.boxShadow,
        background: computed.backgroundImage,
        decoration: computed.textDecorationLine,
        cursor: computed.cursor,
      };
    });
    expect(styles.shadow).toContain("inset");
    expect(styles.background).toContain("linear-gradient");
    expect(styles.decoration).not.toContain("underline");
    expect(styles.cursor).toBe("pointer");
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

test.describe("header wordmark", () => {
  test("logo shows a monospace wordmark with a travelling border light", async ({ page }) => {
    await page.goto("/");
    const logo = page.locator(".site-logo");
    const styles = await logo.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        fontFamily: computed.fontFamily,
        background: computed.backgroundImage,
        animationName: computed.animationName,
      };
    });
    // Technical monospace treatment, distinct from the keycaps and role pills.
    expect(styles.fontFamily).toMatch(/mono/i);
    // Gradient border surface (two backgrounds: fill plus border ring).
    expect(styles.background).toContain("linear-gradient");
    expect(styles.background).toContain("conic-gradient");
    expect(styles.animationName).toBe("logo-travel");
  });

  test("logo cursor blinks", async ({ page }) => {
    await page.goto("/");
    const cursor = page.locator(".site-logo-cursor");
    await expect(cursor).toBeVisible();
    const styles = await cursor.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return { animationName: computed.animationName, opacity: computed.opacity };
    });
    expect(styles.animationName).toBe("logo-cursor-blink");
  });

  test("reduced motion stops the light travel and keeps the cursor steady", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");
    const logo = await page.locator(".site-logo").evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return { animationName: computed.animationName };
    });
    expect(logo.animationName).toBe("none");
    const cursor = await page.locator(".site-logo-cursor").evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return { animationName: computed.animationName, opacity: computed.opacity };
    });
    expect(cursor.animationName).toBe("none");
    expect(Number(cursor.opacity)).toBeGreaterThan(0.9);
    await context.close();
  });

  test("header uses the translucent navy-green surface", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header.site-header");
    const styles = await header.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        background: computed.backgroundImage,
        blur: computed.backdropFilter,
      };
    });
    expect(styles.background).toContain("radial-gradient");
    expect(styles.background).toContain("255, 92, 147");
    expect(styles.blur).toContain("blur");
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
  test("card shows the banner at its natural 3:1 ratio without empty bands", async ({ page }) => {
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
        naturalRatio: image.naturalWidth / image.naturalHeight,
        ratio: box.width / box.height,
        fit: style.objectFit,
      };
    });
    expect(info.loaded).toBe(true);
    // The approved file is 2048x682: a natural 3:1 artwork, so the media box
    // must match that ratio instead of the 16:9 name of the file.
    expect(info.naturalRatio).toBeGreaterThan(2.9);
    expect(info.naturalRatio).toBeLessThan(3.1);
    expect(info.ratio).toBeGreaterThan(2.9);
    expect(info.ratio).toBeLessThan(3.1);
    expect(info.fit).toBe("cover");
    // The square logo must not be the card visual.
    expect(await card.locator('img[src*="vectora-logo"]').count()).toBe(0);
  });
});

test.describe("hero orbital backlight", () => {
  test("orbit begins on load and loops continuously in 9 to 12 seconds", async ({ page }) => {
    await page.goto("/");
    const orbit = page.locator(".hero-orbit");
    await expect(orbit).toBeAttached();
    const head = orbit.locator(".hero-orbit-head");
    const animation = await head.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        name: computed.animationName,
        duration: computed.animationDuration,
        iterationCount: computed.animationIterationCount,
        timing: computed.animationTimingFunction,
      };
    });
    expect(animation.name).toBe("hero-orbit-dash");
    expect(animation.iterationCount).toBe("infinite");
    expect(animation.timing).toContain("linear");
    const seconds = parseFloat(animation.duration);
    expect(seconds).toBeGreaterThanOrEqual(9);
    expect(seconds).toBeLessThanOrEqual(12);
  });

  test("the light travels: the dash offset changes over time", async ({ page }) => {
    await page.goto("/");
    const head = page.locator(".hero-orbit-head");
    const read = () => head.evaluate((node) => window.getComputedStyle(node).strokeDashoffset);
    const first = parseFloat(await read());
    await page.waitForTimeout(700);
    const second = parseFloat(await read());
    await page.waitForTimeout(700);
    const third = parseFloat(await read());
    // The offset decreases continuously while the light advances.
    expect(second).toBeLessThan(first);
    expect(third).toBeLessThan(second);
  });

  test("all layers follow the same responsive rounded-rect path", async ({ page }) => {
    await page.goto("/");
    const paths = page.locator(".hero-orbit path");
    await expect(paths).toHaveCount(8);
    const info = await paths.first().evaluate((node) => {
      const path = node as SVGPathElement;
      const box = path.getBoundingClientRect();
      return {
        d: path.getAttribute("d"),
        pathLength: path.getAttribute("pathLength"),
        width: box.width,
        height: box.height,
      };
    });
    // A real rounded-rect path was written for the live panel geometry.
    expect(info.d).toContain("M");
    expect(info.d).toContain("A");
    expect(info.pathLength).toBe("100");
    expect(info.width).toBeGreaterThan(200);
    expect(info.height).toBeGreaterThan(200);
    // Every layer carries the same geometry.
    const dList = await paths.evaluateAll((nodes) =>
      nodes.map((node) => (node as SVGPathElement).getAttribute("d"))
    );
    expect(new Set(dList).size).toBe(1);
  });

  test("head is brighter than the trail and the palette stays pink and yellow", async ({
    page,
  }) => {
    await page.goto("/");
    const layers = await page.locator(".hero-orbit path").evaluateAll((nodes) =>
      nodes.map((node) => {
        const computed = window.getComputedStyle(node);
        return { stroke: computed.stroke, opacity: computed.opacity, cls: node.className.baseVal };
      })
    );
    const byClass = (cls: string) => layers.find((l) => l.cls.split(/\s+/).includes(cls))!;
    const head = byClass("hero-orbit-head");
    const trail = byClass("hero-orbit-trail-4");
    // Bright yellow-white head, pink trail, no rainbow colours.
    expect(head.stroke).toBe("rgb(255, 245, 216)");
    expect(trail.stroke).toBe("rgb(255, 92, 147)");
    expect(parseFloat(head.opacity)).toBeGreaterThan(parseFloat(trail.opacity));
    for (const layer of layers) {
      expect(["rgb(255, 245, 216)", "rgb(255, 226, 122)", "rgb(255, 92, 147)"]).toContain(
        layer.stroke
      );
    }
  });

  test("the glow layer bleeds beneath the panel surface and behind the content", async ({
    page,
  }) => {
    await page.goto("/");
    const glow = page.locator(".hero-orbit-glow");
    const info = await glow.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return {
        strokeWidth: computed.strokeWidth,
        blur: computed.filter,
        opacity: computed.opacity,
      };
    });
    expect(parseFloat(info.strokeWidth)).toBeGreaterThanOrEqual(40);
    expect(info.blur).toContain("blur");
    expect(parseFloat(info.opacity)).toBeLessThanOrEqual(0.2);
    // The decorative layer never intercepts pointer events.
    const pointerEvents = await page
      .locator(".hero-orbit")
      .evaluate((node) => window.getComputedStyle(node).pointerEvents);
    expect(pointerEvents).toBe("none");
  });

  test("hero content stays above the orbit and fully readable", async ({ page }) => {
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 1, name: "IMIWAK JUMBO" });
    const orbitBox = await page.locator(".hero-orbit").boundingBox();
    const headingBox = await heading.boundingBox();
    expect(orbitBox).not.toBeNull();
    expect(headingBox).not.toBeNull();
    // The heading paints above the decorative orbit layer.
    const zIndex = await heading.evaluate((node) => {
      let element = node;
      while (element && element.tagName !== "DIV") {
        element = element.parentElement;
      }
      return element ? window.getComputedStyle(element).zIndex : "auto";
    });
    expect(zIndex).not.toBe("0");
    await expect(heading).toBeVisible();
  });

  test("reduced motion stops the orbit and keeps the panel complete", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");
    // The moving light is removed entirely; the static gradient border of the
    // hero panel remains as the tasteful highlight.
    await expect(page.locator(".hero-orbit")).toBeHidden();
    const panel = page.locator(".hero-panel");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("heading", { level: 1, name: "IMIWAK JUMBO" })).toBeVisible();
    await expect(panel.locator(".role-badge").first()).toBeVisible();
    await context.close();
  });

  test("orbit works at mobile widths without overflow", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 320, height: 800 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto("/");
    const animation = await page
      .locator(".hero-orbit-head")
      .evaluate((node) => window.getComputedStyle(node).animationName);
    expect(animation).toBe("hero-orbit-dash");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await context.close();
  });
});

test.describe("contact badge icons", () => {
  test("GitHub mark renders white against the dark badge", async ({ page }) => {
    await page.goto("/");
    const github = page
      .getByRole("list", { name: "Contact links" })
      .getByRole("link", { name: "GitHub", exact: true });
    await expect(github).toHaveAttribute("href", "https://github.com/imiwakjumbo");
    const color = await github.locator("svg").evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return computed.color;
    });
    expect(color).toBe("rgb(255, 255, 255)");
  });

  test("LinkedIn icon uses the official brand blue", async ({ page }) => {
    await page.goto("/");
    const linkedin = page
      .getByRole("list", { name: "Contact links" })
      .getByRole("link", { name: "LinkedIn", exact: true });
    await expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/imiwak-jumbo");
    const color = await linkedin.locator("svg").evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return computed.color;
    });
    expect(color).toBe("rgb(10, 102, 194)");
  });

  test("Email badge shows the multicolor Gmail envelope and correct destination", async ({
    page,
  }) => {
    await page.goto("/");
    const email = page
      .getByRole("list", { name: "Contact links" })
      .getByRole("link", { name: "Email", exact: true });
    await expect(email).toHaveAttribute("href", "mailto:imiwakjumbo.tech@gmail.com");
    const fills = await email.locator("svg path").evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("stroke"))
    );
    // The flap fold carries Gmail's red, yellow, green and blue.
    expect(fills).toEqual(
      expect.arrayContaining(["#EA4335", "#FBBC04", "#34A853", "#4285F4"])
    );
    const envelope = await email.locator("svg rect").evaluate((node) => node.getAttribute("fill"));
    expect(envelope).toBe("#FFFFFF");
  });

  test("contact badges keep their hover lift and pink/yellow border glow", async ({ page }) => {
    await page.goto("/");
    const badge = page
      .getByRole("list", { name: "Contact links" })
      .getByRole("link", { name: "GitHub", exact: true });
    await badge.hover();
    await page.waitForTimeout(260);
    const hover = await badge.evaluate((node) => {
      const computed = window.getComputedStyle(node);
      return { transform: computed.transform, shadow: computed.boxShadow };
    });
    expect(hover.transform).toContain("matrix");
    expect(hover.shadow).toContain("255, 92, 147");
    expect(hover.shadow).toContain("255, 226, 122");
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

  test("recorded evidence content is preserved", async ({ page }) => {
    await page.goto("/projects/medlattice/");
    for (const text of [
      "129 passing pytest tests",
      "11.6 seconds across three runs",
      "fa2fc01174b4",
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
