import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", h1: "Imiwak Jumbo" },
  { path: "/about/", h1: "Engineering reliable healthcare software" },
  { path: "/skills/", h1: "Technical expertise" },
  { path: "/experience/", h1: "Professional experience" },
  { path: "/projects/", h1: "Selected engineering projects" },
  { path: "/projects/medlattice/", h1: "MedLattice" },
  { path: "/projects/medcode-assurance-lab/", h1: "MedCode Assurance Lab" },
  { path: "/projects/vectora/", h1: "VECTORA" },
  { path: "/education/", h1: "Academic awards and professional certifications" },
  { path: "/publications/", h1: "Research & Technical Publications" },
  { path: "/contact/", h1: "Get in touch" },
];

test.describe("static routes render on direct load", () => {
  for (const route of routes) {
    test(`route ${route.path} renders`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(route.h1, { timeout: 5000 });
      await expect(page).toHaveTitle(/Imiwak Jumbo/);
    });
  }

  test("unknown route serves the 404 page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist/");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  });
});

test.describe("homepage hero", () => {
  test("hero content is complete", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Imiwak Jumbo" })
    ).toBeVisible();
    await expect(
      page.getByText(
        "Software & AI Engineering | Healthcare Technology | Healthcare Data Analytics"
      )
    ).toBeVisible();
    await expect(
      page.getByText("I build healthcare software and data systems")
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore Projects" })).toHaveAttribute(
      "href",
      "/projects/"
    );
    await expect(page.getByRole("link", { name: "View Experience" })).toHaveAttribute(
      "href",
      "/experience/"
    );
    for (const chip of ["Python", "FastAPI", "TypeScript", "PostgreSQL", "Healthcare Analytics"]) {
      await expect(page.locator("main").getByText(chip, { exact: true }).first()).toBeVisible();
    }
  });

  test("hero portrait loads without distortion", async ({ page }) => {
    await page.goto("/");
    const img = page.locator('img[src*="imiwak-office"]');
    await expect(img).toBeVisible();
    const loaded = await img.evaluate((node) => {
      const image = node as HTMLImageElement;
      return image.complete && image.naturalWidth > 0;
    });
    expect(loaded).toBe(true);
    const box = await img.boundingBox();
    expect(box).not.toBeNull();
    const ratio = box!.width / box!.height;
    expect(ratio).toBeGreaterThan(0.75);
    expect(ratio).toBeLessThan(0.85);
  });

  test("homepage sections are present", async ({ page }) => {
    await page.goto("/");
    for (const heading of [
      "Engineering healthcare data you can trust",
      "What I work with",
      "Selected engineering projects",
      "Career snapshot",
      "From microbiology to computer engineering",
    ]) {
      await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
    }
  });
});

test.describe("project case studies", () => {
  test("project cards link to case studies and repositories", async ({ page }) => {
    await page.goto("/projects/");
    await expect(
      page.locator("main").getByRole("link", { name: "Case study", exact: true })
    ).toHaveCount(3);
    await expect(
      page.locator("main").getByRole("link", { name: "GitHub", exact: true })
    ).toHaveCount(2);
  });

  test("medlattice case study shows verified evidence and repository", async ({ page }) => {
    await page.goto("/projects/medlattice/");
    await expect(page.getByRole("heading", { level: 1, name: "MedLattice" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "View repository on GitHub" })
    ).toHaveAttribute(
      "href",
      "https://github.com/imiwakjumbo/medlattice-data-platform"
    );
    await expect(page.getByText("129 pytest tests pass")).toBeVisible();
    await expect(page.getByText("fa2fc01174b4")).toBeVisible();
    await expect(page.getByText("Architecture illustration.")).toBeVisible();
  });

  test("medcode case study keeps the original verification environment qualifier", async ({
    page,
  }) => {
    await page.goto("/projects/medcode-assurance-lab/");
    await expect(
      page.getByRole("heading", { level: 1, name: "MedCode Assurance Lab" })
    ).toBeVisible();
    await expect(page.getByText("original verification environment").first()).toBeVisible();
    await expect(page.getByText("deea54e11bf4")).toBeVisible();
  });

  test("vectora case study uses design verbs and no repository link", async ({ page }) => {
    await page.goto("/projects/vectora/");
    await expect(page.getByRole("heading", { level: 1, name: "VECTORA" })).toBeVisible();
    await expect(page.getByText("Repository details to follow")).toBeVisible();
    const repoLinks = await page
      .locator('a[href*="vectora-health-analytics"]')
      .count();
    expect(repoLinks).toBe(0);
    await expect(
      page.getByRole("heading", { name: "Architecture and methodology" })
    ).toBeVisible();
    await expect(page.getByText("Concept illustration.")).toBeVisible();
  });
});

test.describe("contact and external links", () => {
  test("contact page exposes the approved channels", async ({ page }) => {
    await page.goto("/contact/");
    const email = page.getByRole("link", { name: /Contact Me/ }).first();
    await expect(email).toHaveAttribute("href", "mailto:imiwakjumbo.tech@gmail.com");
    await expect(
      page.getByRole("link", { name: /linkedin\.com\/in\/imiwak-jumbo/ })
    ).toHaveAttribute("href", "https://www.linkedin.com/in/imiwak-jumbo");
    await expect(
      page.getByRole("link", { name: /github\.com\/imiwakjumbo/ }).first()
    ).toHaveAttribute("href", "https://github.com/imiwakjumbo");
  });

  test("external links open safely in a new tab", async ({ page }) => {
    await page.goto("/contact/");
    const linkedin = page.getByRole("link", { name: /linkedin\.com\/in\/imiwak-jumbo/ });
    await expect(linkedin).toHaveAttribute("target", "_blank");
    await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
  });
});

test.describe("publications honesty", () => {
  test("publications page shows nonclickable placeholders", async ({ page }) => {
    await page.goto("/publications/");
    await expect(
      page.getByRole("heading", { name: "Details forthcoming" })
    ).toBeVisible();
    await expect(page.getByText("Publication title")).toBeVisible();
    await expect(page.getByText("ORCID to be added")).toBeVisible();
    const placeholderLink = page.getByRole("link", { name: "Publication link" });
    await expect(placeholderLink).toHaveCount(0);
  });
});

test("no unexpected console or page errors across the site", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      problems.push(`console error: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => {
    problems.push(`page error: ${error.message}`);
  });
  for (const route of routes) {
    await page.goto(route.path);
  }
  expect(problems).toEqual([]);
});
