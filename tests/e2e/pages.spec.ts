import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", h1: "IMIWAK JUMBO" },
  { path: "/about/", h1: "Software engineered to be trusted" },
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
  test("hero content is exact", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "IMIWAK JUMBO" })
    ).toBeVisible();
    const roleBadges = page.locator(".role-badge");
    await expect(roleBadges).toHaveCount(3);
    await expect(roleBadges.nth(0)).toHaveText("SOFTWARE & AI ENGINEER");
    await expect(roleBadges.nth(1)).toHaveText("FULL-STACK DEVELOPER");
    await expect(roleBadges.nth(2)).toHaveText("DATA ANALYTICS");
    await expect(
      page.getByRole("list", { name: "Professional roles" })
    ).toBeVisible();
    await expect(
      page.getByText(
        "I design and build reliable APIs, data platforms and evaluation systems, with deep experience in healthcare."
      )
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

  test("hero contact badges carry the exact destinations", async ({ page }) => {
    await page.goto("/");
    const contacts = page.getByRole("list", { name: "Contact links" });

    const github = contacts.getByRole("link", { name: "GitHub", exact: true });
    await expect(github).toHaveAttribute("href", "https://github.com/imiwakjumbo");
    await expect(github).toHaveAttribute("target", "_blank");
    await expect(github).toHaveAttribute("rel", "noopener noreferrer");

    const linkedin = contacts.getByRole("link", { name: "LinkedIn", exact: true });
    await expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/imiwak-jumbo"
    );
    await expect(linkedin).toHaveAttribute("target", "_blank");
    await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");

    const email = contacts.getByRole("link", { name: "Email", exact: true });
    await expect(email).toHaveAttribute("href", "mailto:imiwakjumbo.tech@gmail.com");

    // Each contact badge shows an inline icon plus its label.
    for (const name of ["GitHub", "LinkedIn", "Email"]) {
      const badge = contacts.getByRole("link", { name, exact: true });
      await expect(badge.locator("svg")).toHaveCount(1);
    }
  });

  test("hero uses the formal studio portrait", async ({ page }) => {
    await page.goto("/");
    const img = page.locator('img[src*="imiwak-portrait"]');
    await expect(img).toBeVisible();
    const loaded = await img.evaluate((node) => {
      const image = node as HTMLImageElement;
      return image.complete && image.naturalWidth > 0;
    });
    expect(loaded).toBe(true);
    const office = await page.locator('img[src*="imiwak-office"]').count();
    expect(office).toBe(0);
  });

  test("hero portrait keeps its proportions without distortion", async ({ page }) => {
    await page.goto("/");
    const img = page.locator('img[src*="imiwak-portrait"]');
    const box = await img.boundingBox();
    expect(box).not.toBeNull();
    const ratio = box!.width / box!.height;
    expect(ratio).toBeGreaterThan(0.75);
    expect(ratio).toBeLessThan(0.85);
  });

  test("homepage sections are present", async ({ page }) => {
    await page.goto("/");
    for (const heading of [
      "Software engineered to be trusted",
      "What I work with",
      "Selected engineering projects",
      "Career snapshot",
      "Education",
    ]) {
      await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
    }
  });

  test("removed education heading and description stay absent", async ({ page }) => {
    await page.goto("/");
    expect(await page.getByText("From microbiology to computer engineering").count()).toBe(0);
    expect(
      await page.getByText("An academic route through microbiology and bioinformatics").count()
    ).toBe(0);
  });

  test("home About preview carries the exact owner copy", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText(
        "I build backend systems, data pipelines and AI evaluation tools where correctness matters. Healthcare is where I put that discipline to work."
      )
    ).toBeVisible();
    await expect(
      page.getByText(
        "I am a software engineer specializing in backend development, data systems and AI evaluation, with a strong focus in healthcare technology."
      )
    ).toBeVisible();
  });

  test("home Education section keeps the three qualifications", async ({ page }) => {
    await page.goto("/");
    for (const award of [
      "M.Sc. in Computer Engineering",
      "Postgraduate Diploma (PGD) in Bioinformatics",
      "B.Sc. in Microbiology",
    ]) {
      await expect(page.getByText(award, { exact: true })).toBeVisible();
    }
  });
});

test.describe("about page", () => {
  test("concise software engineering biography is exact", async ({ page }) => {
    await page.goto("/about/");
    await expect(
      page.getByText(
        "I am a software engineer specializing in backend development, data systems and AI evaluation, with a strong focus in healthcare technology. As Founding Healthcare Software Engineer and Healthcare Technology Lead at Atlanai, I translate complex requirements into software architectures, REST APIs, database systems and reliable data workflows using Python, FastAPI, PostgreSQL and TypeScript. My work combines practical software development with data quality, automated testing, interoperability and secure system design."
      )
    ).toBeVisible();
    await expect(page.getByText("career built inside health data")).toHaveCount(0);
  });
});

test.describe("project case studies", () => {
  test("project cards link case studies and repositories", async ({ page }) => {
    await page.goto("/projects/");
    await expect(
      page.locator("main").getByRole("link", { name: "Case study", exact: true })
    ).toHaveCount(3);
    await expect(
      page.locator("main").getByRole("link", { name: "GitHub", exact: true })
    ).toHaveCount(3);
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

  test("vectora case study links the intended repository with a coming-soon status", async ({
    page,
  }) => {
    await page.goto("/projects/vectora/");
    await expect(page.getByRole("heading", { level: 1, name: "VECTORA" })).toBeVisible();
    const repoLink = page.getByRole("link", { name: "View repository on GitHub" });
    await expect(repoLink).toHaveAttribute(
      "href",
      "https://github.com/imiwakjumbo/vectora-health-analytics"
    );
    await expect(repoLink).toHaveAttribute("target", "_blank");
    await expect(repoLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.getByText("Repository coming soon").first()).toBeVisible();
    await expect(page.getByText("Architecture and methodology").first()).toBeVisible();
    await expect(page.getByText("Concept illustration.")).toBeVisible();
  });

  test("vectora project card shows the repository link and coming-soon status", async ({
    page,
  }) => {
    await page.goto("/projects/");
    const card = page.locator("article", { hasText: "VECTORA" }).first();
    await expect(
      card.getByRole("link", { name: "GitHub", exact: true })
    ).toHaveAttribute("href", "https://github.com/imiwakjumbo/vectora-health-analytics");
    await expect(card.getByText("Repository coming soon")).toBeVisible();
  });
});

test.describe("experience page", () => {
  test("all six CV roles are present with exact titles", async ({ page }) => {
    await page.goto("/experience/");
    for (const role of [
      "Founding Healthcare Software Engineer & Healthcare Technology Lead",
      "Healthcare AI Evaluation & Clinical Benchmark Development Specialist",
      "Clinical Software & Data Systems Developer",
      "Junior Backend Developer, Healthcare Data Systems",
      "Data Analytics and Health Systems Intern",
      "Medical Data and EHR Intern",
    ]) {
      await expect(page.getByRole("heading", { name: role })).toBeVisible();
    }
  });

  test("Atlanai AI employer links to the company site safely", async ({ page }) => {
    await page.goto("/experience/");
    const link = page.getByRole("link", { name: "Atlanai AI" }).first();
    await expect(link).toHaveAttribute("href", "https://atlanai.net");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

test.describe("education page", () => {
  test("academic records and certifications are unchanged", async ({ page }) => {
    await page.goto("/education/");
    for (const entry of [
      "M.Sc. in Computer Engineering",
      "Postgraduate Diploma (PGD) in Bioinformatics",
      "B.Sc. in Microbiology",
      "IBM Full Stack Software Developer Professional Certificate",
      "AI in Healthcare Specialization",
      "Introduction to Programming with Python and Java Specialization",
      "Google IT Automation with Python Professional Certificate",
    ]) {
      await expect(page.getByText(entry, { exact: true })).toBeVisible();
    }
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
