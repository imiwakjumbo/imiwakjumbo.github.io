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

type LightGeometry = {
  boxDelta: number;
  maxDeviation: number;
  width: number;
  height: number;
};

/** Measures a perimeter light against the border box of its element. */
async function measureLight(
  page: import("@playwright/test").Page,
  svgSelector: string,
  targetSelector: string,
  inset: number
): Promise<LightGeometry> {
  return page.evaluate(
    ([svgSel, targetSel, insetPx]) => {
      const svg = document.querySelector(svgSel) as SVGSVGElement;
      const target = document.querySelector(targetSel) as HTMLElement;
      const path = svg.querySelector("[data-layer]") as SVGPathElement;
      const s = svg.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0;
      const total = path.getTotalLength();
      const signedDistance = (px: number, py: number) => {
        const r = Math.min(radius, t.width / 2, t.height / 2);
        const cx = Math.min(Math.max(px, r), t.width - r);
        const cy = Math.min(Math.max(py, r), t.height - r);
        return Math.hypot(px - cx, py - cy) - r;
      };
      let maxDeviation = 0;
      for (let i = 0; i < 200; i += 1) {
        const point = path.getPointAtLength((i / 200) * total);
        maxDeviation = Math.max(maxDeviation, Math.abs(signedDistance(point.x, point.y) + insetPx));
      }
      return {
        boxDelta: Math.max(
          Math.abs(s.left - t.left),
          Math.abs(s.top - t.top),
          Math.abs(s.width - t.width),
          Math.abs(s.height - t.height)
        ),
        maxDeviation,
        width: t.width,
        height: t.height,
      };
    },
    [svgSelector, targetSelector, inset]
  );
}

/** Walks one revolution with the animations paused and returns the side visited at each phase. */
async function walkRevolution(page: import("@playwright/test").Page, svgSelector: string, phases: number) {
  return page.evaluate(
    ([svgSel, count]) => {
      const svg = document.querySelector(svgSel) as SVGSVGElement;
      const moving = [...svg.querySelectorAll(".perimeter-light__moving")];
      // The head is always the last painted layer.
      const head = moving[moving.length - 1] as SVGPathElement;
      const path = svg.querySelector("[data-layer]") as SVGPathElement;
      const total = path.getTotalLength();
      const duration = parseFloat(getComputedStyle(head).animationDuration);
      const t = svg.getBoundingClientRect();
      const animations = moving.flatMap((node) => node.getAnimations());
      animations.forEach((animation) => animation.pause());
      const sides: string[] = [];
      for (let k = 0; k < count; k += 1) {
        animations.forEach((animation) => {
          animation.currentTime = (k / count) * duration * 1000 + 1;
        });
        const offset = parseFloat(getComputedStyle(head).strokeDashoffset);
        const units = ((-offset % 100) + 100) % 100;
        const point = path.getPointAtLength((units / 100) * total);
        const distances = { T: point.y, R: t.width - point.x, B: t.height - point.y, L: point.x };
        sides.push(
          (Object.entries(distances).sort((a, b) => a[1] - b[1])[0] as [string, number])[0]
        );
      }
      animations.forEach((animation) => animation.play());
      return { duration, sides };
    },
    [svgSelector, phases]
  );
}

const PORTRAIT_FRAME = ".hero-portrait > div > div.relative.overflow-hidden";

/** Waits until both lights have been measured against their elements. */
async function lightsReady(page: import("@playwright/test").Page) {
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll(".perimeter-light")].filter((node) =>
        node.hasAttribute("viewBox")
      ).length === 2
  );
}

test.describe("perimeter lights", () => {
  for (const width of [1440, 1024, 768, 390, 320]) {
    test(`panel and portrait lights coincide with their borders at ${width}px`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      await page.goto("/");
    await lightsReady(page);
      await lightsReady(page);
      await expect(page.locator(".perimeter-light.panel-light")).toBeAttached();
      await expect(page.locator(".perimeter-light.portrait-light")).toBeAttached();
      const panel = await measureLight(page, ".perimeter-light.panel-light", ".hero-panel", 0.5);
      expect(panel.boxDelta, "panel light box equals the panel border box").toBeLessThanOrEqual(0.6);
      expect(panel.maxDeviation, "panel path stays on the border line").toBeLessThanOrEqual(1);
      const portrait = await measureLight(
        page,
        ".perimeter-light.portrait-light",
        PORTRAIT_FRAME,
        -1
      );
      expect(portrait.boxDelta, "portrait light box equals the frame border box").toBeLessThanOrEqual(0.6);
      expect(portrait.maxDeviation, "portrait path stays just outside the frame edge").toBeLessThanOrEqual(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
      await context.close();
    });
  }

  test("both lights travel clockwise through the top, right, bottom and left sides", async ({
    page,
  }) => {
    await page.goto("/");
    await lightsReady(page);
    const panel = await walkRevolution(page, ".perimeter-light.panel-light", 16);
    expect(panel.duration).toBeGreaterThanOrEqual(10);
    expect(panel.duration).toBeLessThanOrEqual(14);
    const portrait = await walkRevolution(page, ".perimeter-light.portrait-light", 16);
    expect(portrait.duration).toBeGreaterThanOrEqual(6);
    expect(portrait.duration).toBeLessThanOrEqual(9);
    for (const [name, walk] of [
      ["panel", panel],
      ["portrait", portrait],
    ] as const) {
      const visits = ["T", "R", "B", "L"].map((side) => walk.sides.indexOf(side));
      expect(visits.every((index) => index >= 0), `${name} light visits every side`).toBe(true);
      expect(
        visits.every((index, i, all) => i === 0 || index > all[i - 1]!),
        `${name} light visits the sides clockwise`
      ).toBe(true);
    }
  });

  test("the lights animate continuously with linear timing", async ({ page }) => {
    await page.goto("/");
    await lightsReady(page);
    for (const selector of [".panel-light__head", ".portrait-light__head"]) {
      const animation = await page.locator(selector).evaluate((node) => {
        const computed = window.getComputedStyle(node);
        return {
          names: computed.animationName,
          timing: computed.animationTimingFunction,
          iteration: computed.animationIterationCount,
        };
      });
      expect(animation.names.split(",")[0]?.trim()).toBe("perimeter-dash");
      expect(animation.timing).toContain("linear");
      expect(animation.iteration).toContain("infinite");
    }
    const read = () =>
      page.locator(".panel-light__head").evaluate((node) =>
        parseFloat(window.getComputedStyle(node).strokeDashoffset)
      );
    const first = await read();
    await page.waitForTimeout(600);
    expect(await read()).not.toBe(first);
  });

  test("panel light is warm candlelight and the portrait light cycles RGB colours", async ({
    page,
  }) => {
    await page.goto("/");
    await lightsReady(page);
    const panelStrokes = await page
      .locator(".perimeter-light.panel-light .perimeter-light__moving")
      .evaluateAll((nodes) => nodes.map((node) => window.getComputedStyle(node).stroke));
    const warm = new Set([
      "rgb(255, 210, 122)",
      "rgb(255, 233, 168)",
      "rgb(255, 92, 147)",
      "rgb(255, 184, 107)",
      "rgb(255, 226, 122)",
      "rgb(255, 240, 194)",
      "rgb(255, 247, 224)",
    ]);
    for (const stroke of panelStrokes) {
      expect(warm.has(stroke), `unexpected panel light colour ${stroke}`).toBe(true);
    }
    const portrait = await page
      .locator(".perimeter-light.portrait-light .perimeter-light__moving")
      .evaluateAll((nodes) =>
        nodes.map((node) => ({
          names: window.getComputedStyle(node).animationName,
          stroke: window.getComputedStyle(node).stroke,
        }))
      );
    expect(portrait.length).toBe(7);
    for (const layer of portrait) {
      expect(layer.names).toContain("perimeter-dash");
      expect(layer.names).toContain("perimeter-stroke");
    }
    const keyframes = await page.evaluate(() =>
      [...document.styleSheets]
        .flatMap((sheet) => {
          try {
            return [...sheet.cssRules];
          } catch {
            return [];
          }
        })
        .filter((rule): rule is CSSKeyframesRule => rule instanceof CSSKeyframesRule)
        .filter((rule) => rule.name.startsWith("perimeter-stroke"))
        .flatMap((rule) => [...rule.cssRules].map((frame) => (frame as CSSKeyframeRule).style.stroke))
    );
    for (const colour of ["rgb(255, 92, 147)", "rgb(63, 214, 255)", "rgb(167, 139, 250)", "rgb(255, 217, 138)"]) {
      expect(keyframes, `RGB palette includes ${colour}`).toContain(colour);
    }
  });

  test("no light exists outside the hero panel and portrait frame", async ({ page }) => {
    await page.goto("/");
    await lightsReady(page);
    expect(await page.locator(".hero-orbit").count()).toBe(0);
    const lights = await page.locator(".perimeter-light").evaluateAll((nodes) =>
      nodes.map((node) => ({
        cls: node.getAttribute("class"),
        parent: node.parentElement?.getAttribute("class") ?? "",
      }))
    );
    expect(lights).toHaveLength(2);
    expect(lights[0]!.cls).toContain("panel-light");
    expect(lights[0]!.parent).toContain("hero-panel");
    expect(lights[1]!.cls).toContain("portrait-light");
    expect(lights[1]!.parent).toContain("max-w-[400px]");
    // Every light sits inside the hero panel's box (halo may bleed a little).
    const panel = await page.locator(".hero-panel").boundingBox();
    for (const selector of [".perimeter-light.panel-light", ".perimeter-light.portrait-light"]) {
      const box = await page.locator(selector).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(panel!.x - 1);
      expect(box!.y).toBeGreaterThanOrEqual(panel!.y - 1);
      expect(box!.x + box!.width).toBeLessThanOrEqual(panel!.x + panel!.width + 1);
      expect(box!.y + box!.height).toBeLessThanOrEqual(panel!.y + panel!.height + 1);
    }
  });

  test("lights never intercept pointers and content paints above them", async ({ page }) => {
    await page.goto("/");
    await lightsReady(page);
    for (const selector of [".perimeter-light.panel-light", ".perimeter-light.portrait-light"]) {
      expect(
        await page.locator(selector).evaluate((node) => window.getComputedStyle(node).pointerEvents)
      ).toBe("none");
      await expect(page.locator(selector)).toHaveAttribute("aria-hidden", "true");
    }
    const heading = page.getByRole("heading", { level: 1, name: "IMIWAK JUMBO" });
    const top = await heading.evaluate((node) => {
      const r = node.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + 40, r.top + r.height / 2);
      return hit?.closest("svg") ? "svg" : (hit?.tagName ?? "none");
    });
    expect(top).not.toBe("svg");
    // The photograph, not the light, is the topmost element on the frame edge.
    await page.locator(PORTRAIT_FRAME).scrollIntoViewIfNeeded();
    const frameHit = await page.evaluate((selector) => {
      const frame = document.querySelector(selector) as HTMLElement;
      const r = frame.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + 3);
      return hit?.tagName;
    }, PORTRAIT_FRAME);
    expect(frameHit).toBe("IMG");
  });

  test("lights realign when the viewport is resized", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await lightsReady(page);
    await page.setViewportSize({ width: 820, height: 900 });
    await page.waitForTimeout(400);
    const panel = await measureLight(page, ".perimeter-light.panel-light", ".hero-panel", 0.5);
    expect(panel.boxDelta).toBeLessThanOrEqual(0.6);
    expect(panel.maxDeviation).toBeLessThanOrEqual(1);
    expect(panel.width).toBeLessThan(1000);
  });

  test("reduced motion stops the lights and shows static illuminated borders", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");
    await lightsReady(page);
    for (const selector of [".perimeter-light.panel-light", ".perimeter-light.portrait-light"]) {
      await expect(page.locator(`${selector} .perimeter-light__moving`).first()).toBeHidden();
      await expect(page.locator(`${selector} .perimeter-light__static`)).toBeVisible();
    }
    const running = await page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === "running").length
    );
    expect(running).toBe(0);
    await expect(page.locator(".hero-panel").getByRole("heading", { level: 1 })).toBeVisible();
    await context.close();
  });

  test("the About page portrait has no backlight", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator('img[src*="imiwak-office"]')).toBeVisible();
    expect(await page.locator(".perimeter-light").count()).toBe(0);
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
