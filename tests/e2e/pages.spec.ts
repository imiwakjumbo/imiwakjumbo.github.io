import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", h1: "IMIWAK JUMBO" },
  { path: "/about/", h1: "Software Engineer | Full-Stack Developer | HealthTech Engineer" },
  { path: "/principles/", h1: "What I look for in a system" },
  { path: "/skills/", h1: "Technical expertise" },
  { path: "/skills/software-engineering-architecture/", h1: "Software Engineering & Architecture" },
  { path: "/skills/frontend-interaction/", h1: "Full-Stack Frontend Development" },
  { path: "/skills/engineering-apis/", h1: "Backend Engineering & APIs" },
  { path: "/skills/databases-integration/", h1: "Databases & Application Integration" },
  { path: "/skills/healthcare-systems/", h1: "Healthcare Technology & Interoperability" },
  { path: "/skills/security-delivery/", h1: "Software Quality, Security & Deployment" },
  { path: "/skills/ai-evaluation/", h1: "AI Evaluation Tooling" },
  { path: "/skills/data-analytics/", h1: "This expertise page has moved" },
  { path: "/experience/", h1: "Professional experience" },
  { path: "/projects/", h1: "Selected Software Engineering Projects" },
  { path: "/projects/medlattice/", h1: "MedLattice™" },
  { path: "/projects/medcode-assurance-lab/", h1: "MedCode Assurance Lab" },
  { path: "/projects/vectora/", h1: "VECTORA™" },
  { path: "/education/", h1: "Education" },
  { path: "/publications/", h1: "Publications" },
  { path: "/contact/", h1: "Contact" },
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

test.describe("browser titles follow the canonical identity", () => {
  test("home title is exact", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(
      "Imiwak Jumbo | Software Engineer | Full-Stack Developer | HealthTech Engineer"
    );
  });

  for (const [path, title] of [
    ["/about/", "About | Imiwak Jumbo"],
    ["/skills/", "Technical expertise | Imiwak Jumbo"],
    ["/projects/", "Software engineering projects | Imiwak Jumbo"],
    ["/skills/security-delivery/", "Software Quality, Security & Deployment | Imiwak Jumbo"],
    ["/education/", "Education | Imiwak Jumbo"],
    ["/experience/", "Experience | Imiwak Jumbo"],
    ["/publications/", "Publications | Imiwak Jumbo"],
    ["/contact/", "Contact | Imiwak Jumbo"],
  ] as const) {
    test(`title for ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
    });
  }
});

test.describe("header", () => {
  test("logo displays the literal wordmark and links to the page top", async ({ page }) => {
    await page.goto("/");
    const logo = page.locator("header").getByRole("link", { name: /Imiwak Jumbo/ }).first();
    await expect(logo).toHaveAttribute("href", "/#top");
    await expect(logo).toContainText("<Imiwak Jumbo />");
  });

  test("the home page has a #top anchor target", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator("#top").count()).toBe(1);
  });

  test("nav links use sliding underlines and mark the current page", async ({ page }) => {
    await page.goto("/about/");
    const desktopNav = page.locator('header nav[aria-label="Primary"]');
    test.skip(
      !(await desktopNav.isVisible()),
      "the desktop navigation bar is hidden below the lg breakpoint"
    );
    const about = page.locator("header nav").getByRole("link", { name: "About", exact: true });
    await expect(about).toHaveAttribute("aria-current", "page");
    const active = await about.evaluate((node) => {
      const after = window.getComputedStyle(node, "::after");
      return { content: after.content, transform: after.transform };
    });
    // The underline pseudo-element exists and is fully extended for the
    // current page (scaleX(1) serialises as matrix(1, ...)).
    expect(active.content).not.toBe("none");
    expect(active.transform).toContain("matrix(1");

    const projects = page
      .locator("header nav")
      .getByRole("link", { name: "Projects", exact: true });
    const idle = await projects.evaluate((node) => {
      const after = window.getComputedStyle(node, "::after");
      return after.transform;
    });
    // Other links keep the underline retracted until hover or focus.
    expect(idle).toContain("matrix(0");
  });

  test("header actions expose GitHub and Email me", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header");
    // Presence check (the desktop bar hides below lg; the mobile menu keeps
    // the actions and is covered by the mobile navigation tests).
    await expect(header.locator('a[href="https://github.com/imiwakjumbo"]').first()).toHaveCount(
      1
    );
    await expect(
      header.locator('a[href="mailto:imiwakjumbo.tech@gmail.com"]').first()
    ).toHaveCount(1);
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
    await expect(roleBadges.nth(0)).toHaveText("SOFTWARE ENGINEER");
    await expect(roleBadges.nth(1)).toHaveText("FULL-STACK DEVELOPER");
    await expect(roleBadges.nth(2)).toHaveText("HEALTHTECH ENGINEER");
    await expect(
      page.getByRole("list", { name: "Professional roles" })
    ).toBeVisible();
    await expect(
      page.getByText(
        "I design, build and test full-stack software applications for healthcare technology, combining modern frontend development, backend engineering, secure APIs, database integration and reliable system architecture."
      )
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore Software Projects" })).toHaveAttribute(
      "href",
      "/projects/"
    );
    await expect(page.getByRole("link", { name: "View Experience" })).toHaveAttribute(
      "href",
      "/experience/"
    );
  });

  test("hero Core Stack shows the 12 approved badges in order with destinations", async ({
    page,
  }) => {
    await page.goto("/");
    const stack = page.getByRole("list", { name: "Core stack" });
    await expect(page.getByText("CORE STACK", { exact: true })).toBeVisible();
    const badges = stack.locator("a.tech-chip");
    await expect(badges).toHaveCount(12);

    const expected: [string, string][] = [
      ["Python", "/skills/engineering-apis/#python"],
      ["TypeScript", "/skills/frontend-interaction/#typescript"],
      ["JavaScript", "/skills/frontend-interaction/#javascript"],
      ["FastAPI", "/skills/engineering-apis/#fastapi"],
      ["React", "/skills/frontend-interaction/#react"],
      ["Next.js", "/skills/frontend-interaction/#next-js"],
      ["PostgreSQL", "/skills/databases-integration/#postgresql"],
      ["SQL", "/skills/databases-integration/#sql"],
      ["Pandas", "/skills/databases-integration/#pandas"],
      ["NumPy", "/skills/databases-integration/#numpy"],
      ["PyTorch", "/skills/ai-evaluation/#pytorch"],
      ["Docker", "/skills/security-delivery/#docker"],
    ];

    for (let index = 0; index < expected.length; index += 1) {
      const [label, href] = expected[index]!;
      await expect(badges.nth(index)).toHaveText(label);
      await expect(badges.nth(index)).toHaveAttribute("href", href);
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
  });

  test("homepage sections carry the engineering-first headings", async ({ page }) => {
    await page.goto("/");
    for (const heading of [
      "Software engineered to be trusted",
      "Software engineering expertise",
      "Selected software engineering projects",
      "From healthcare systems intern to healthcare software lead",
      "Education",
      "Let's discuss software engineering",
    ]) {
      await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
    }
  });

  test("home About preview leads with hands-on software engineering", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText(
        "I am a software engineer and full-stack developer building healthcare technology applications: frontend interfaces, backend services, secure APIs and PostgreSQL-backed persistence."
      )
    ).toBeVisible();
    await expect(
      page.getByText(
        "Building reliable healthcare software through practical programming, full-stack engineering and a foundation in computer engineering and biomedical sciences."
      )
    ).toBeVisible();
  });

  test("homepage expertise preview shows the six primary categories only", async ({ page }) => {
    await page.goto("/");
    const section = page.locator('section[aria-labelledby="home-skills-heading"]');
    const cards = section.locator("article");
    await expect(cards).toHaveCount(6);
    await expect(section.getByText("AI Evaluation Tooling")).toHaveCount(0);
    for (const title of [
      "Software Engineering & Architecture",
      "Full-Stack Frontend Development",
      "Backend Engineering & APIs",
      "Databases & Application Integration",
      "Healthcare Technology & Interoperability",
      "Software Quality, Security & Deployment",
    ]) {
      await expect(cards.getByRole("heading", { name: title })).toBeVisible();
    }
  });

  test("homepage experience preview shows CV bullets for the three most recent roles", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator('section[aria-labelledby="home-experience-heading"]');
    await expect(
      section.getByRole("heading", { name: "Founding Software Engineer & Healthcare Technology Lead" })
    ).toBeVisible();
    await expect(
      section.getByText(
        "Lead software engineering direction for healthcare-oriented applications, converting biomedical and healthcare workflow requirements into technical specifications, user stories, service interfaces and implementation priorities."
      )
    ).toBeVisible();
    await expect(
      section.getByText("Developed Python-based evaluation tooling for clinical AI systems")
    ).toBeVisible();
    await expect(
      section.getByText(
        "Developed Python and Node.js REST endpoints for healthcare application workflows"
      )
    ).toBeVisible();
    // Earlier internships stay on the full experience page.
    await expect(section.getByText("Medical Data and EHR Intern")).toHaveCount(0);
  });

  test("home project cards open the case study first", async ({ page }) => {
    await page.goto("/");
    const section = page.locator('section[aria-labelledby="home-projects-heading"]');
    const cards = section.locator("article");
    await expect(cards).toHaveCount(3);
    for (const card of await cards.all()) {
      await expect(
        card.getByRole("link", { name: "Read case study", exact: true })
      ).toBeVisible();
      // Repository buttons must not appear on the cards.
      expect(await card.getByRole("link", { name: /repository/i }).count()).toBe(0);
    }
  });
});

test.describe("about page", () => {
  test("biography, engineering scope and approach sections are present", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator("h1")).toHaveText(
      "Software Engineer | Full-Stack Developer | HealthTech Engineer"
    );
    await expect(
      page.getByRole("heading", { name: "How I approach engineering" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "What I engineer" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "How I got here" })).toBeVisible();
    await expect(
      page.getByText(
        "Software Engineer and Full-Stack Developer specialising in healthcare technology, with a multidisciplinary academic foundation in Computer Engineering, Bioinformatics and Microbiology."
      )
    ).toBeVisible();
    await expect(
      page.getByText("Backend services and REST APIs in Python, FastAPI and Node.js")
    ).toBeVisible();
    await expect(
      page.getByText(
        "I begin with the requirement and the constraints before choosing a framework."
      )
    ).toBeVisible();
    // The biomedical foundation is context, never a clinical qualification.
    expect(await page.getByText(/medical doctor|clinical licence/i).count()).toBe(0);
  });

  test("about page uses the office portrait", async ({ page }) => {
    await page.goto("/about/");
    const img = page.locator('img[src*="imiwak-office"]');
    await expect(img).toBeVisible();
    const loaded = await img.evaluate((node) => {
      const image = node as HTMLImageElement;
      return image.complete && image.naturalWidth > 0;
    });
    expect(loaded).toBe(true);
  });

  test("six principle cards link to their anchored principle sections", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.getByRole("heading", { name: "What I look for in a system" })).toBeVisible();
    const expected: Record<string, string> = {
      "Requirements become executable contracts": "/principles/#executable-requirements",
      "Clear boundaries and maintainable architecture": "/principles/#clear-application-boundaries",
      "Security enforced at the server": "/principles/#security-at-the-server",
      "Testing and evidence before release": "/principles/#evidence-over-assertion",
      "Bounded healthcare interoperability": "/principles/#interoperability-with-limits",
      "Traceability and honest limits": "/principles/#traceability-and-honest-limits",
    };
    for (const [title, href] of Object.entries(expected)) {
      const card = page.locator("a", { hasText: title }).first();
      await expect(card).toHaveAttribute("href", href);
    }
    await expect(page.getByRole("link", { name: "Read my engineering principles" })).toHaveAttribute(
      "href",
      "/principles/"
    );
  });

  test("back link returns home", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
  });
});

test.describe("principles page", () => {
  test("six principles render with their four labelled aspects", async ({ page }) => {
    await page.goto("/principles/");
    for (const anchor of [
      "executable-requirements",
      "clear-application-boundaries",
      "security-at-the-server",
      "evidence-over-assertion",
      "interoperability-with-limits",
      "traceability-and-honest-limits",
    ]) {
      expect(await page.locator(`#${anchor}`).count()).toBe(1);
    }
    await expect(page.getByText("What I look for").first()).toBeVisible();
    await expect(page.getByText("Why it matters").first()).toBeVisible();
    await expect(page.getByText("How I assess it").first()).toBeVisible();
    await expect(page.getByText("Where my work shows it").first()).toBeVisible();
  });

  test("back link returns to About", async ({ page }) => {
    await page.goto("/principles/");
    await expect(page.getByRole("link", { name: "Back to About" })).toHaveAttribute(
      "href",
      "/about/"
    );
  });
});

test.describe("expertise pages", () => {
  test("landing shows six primary categories then the supporting AI group", async ({ page }) => {
    await page.goto("/skills/");
    await expect(
      page.getByRole("heading", { name: "Explore by engineering discipline" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Supporting capability" })).toBeVisible();
    for (const title of [
      "Software Engineering & Architecture",
      "Full-Stack Frontend Development",
      "Backend Engineering & APIs",
      "Databases & Application Integration",
      "Healthcare Technology & Interoperability",
      "Software Quality, Security & Deployment",
      "AI Evaluation Tooling",
    ]) {
      await expect(page.getByRole("heading", { name: title })).toBeVisible();
    }
    // Primary categories appear before the supporting group.
    const primaryIndex = await page
      .getByRole("heading", { name: "Software Quality, Security & Deployment" })
      .evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
    const supportingIndex = await page
      .getByRole("heading", { name: "AI Evaluation Tooling" })
      .evaluate((node) => node.getBoundingClientRect().top + window.scrollY);
    expect(primaryIndex).toBeLessThan(supportingIndex);
    // Every category card links to its reading page.
    for (const id of [
      "software-engineering-architecture",
      "frontend-interaction",
      "engineering-apis",
      "databases-integration",
      "healthcare-systems",
      "security-delivery",
      "ai-evaluation",
    ]) {
      await expect(
        page.locator("main").getByRole("link", { name: new RegExp(`^Read .+$`) }).filter({
          has: page.locator("span", { hasText: "→" }),
        }).first()
      ).toBeVisible();
      expect(await page.locator(`a[href="/skills/${id}/"]`).count()).toBeGreaterThanOrEqual(1);
    }
    await expect(
      page.getByText(
        "I label HL7 v2 and SMART on FHIR as developing familiarity, and Kubernetes, AWS and Vercel as toolkit-level competencies."
      )
    ).toBeVisible();
    // The retired analytics category is no longer a listed expertise.
    expect(await page.getByText("Data engineering and analytics").count()).toBe(0);
  });

  test("landing skill badges open the exact subsections", async ({ page }) => {
    await page.goto("/skills/");
    await expect(
      page.locator('a[href="/skills/engineering-apis/#python"]')
    ).toHaveCount(1);
    await expect(page.locator('a[href="/skills/healthcare-systems/#synthetic-fhir-r4-exports"]')).toHaveCount(
      1
    );
    await expect(page.locator('a[href="/skills/databases-integration/#postgresql"]')).toHaveCount(
      1
    );
    await expect(page.locator('a[href="/skills/security-delivery/#playwright"]')).toHaveCount(1);
  });

  for (const category of [
    { path: "/skills/software-engineering-architecture/", skill: "REST API contracts", anchor: "rest-api-contracts", count: 11 },
    { path: "/skills/frontend-interaction/", skill: "Next.js", anchor: "next-js", count: 12 },
    { path: "/skills/engineering-apis/", skill: "FastAPI", anchor: "fastapi", count: 10 },
    { path: "/skills/databases-integration/", skill: "PostgreSQL", anchor: "postgresql", count: 13 },
    { path: "/skills/healthcare-systems/", skill: "HL7 v2", anchor: "hl7-v2", count: 7 },
    { path: "/skills/security-delivery/", skill: "Playwright", anchor: "playwright", count: 16 },
    { path: "/skills/ai-evaluation/", skill: "PyTorch", anchor: "pytorch", count: 4 },
  ]) {
    test(`category page ${category.path}`, async ({ page }) => {
      await page.goto(category.path);
      await expect(
        page.getByRole("heading", { name: "How I check the work" })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: "Capabilities in this area" })
      ).toBeVisible();
      // Every skill has its own anchored subsection.
      const sections = page.locator("section[id]");
      await expect(sections).toHaveCount(category.count);
      await expect(page.locator(`#${category.anchor}`)).toBeVisible();
      // Subsection content pairs a capability with its evidence.
      const subsection = page.locator(`#${category.anchor}`);
      await expect(subsection.getByRole("heading", { name: category.skill, exact: true })).toBeVisible();
      await expect(subsection.getByText("Related work:").first()).toBeVisible();
      // Back link returns to the expertise landing.
      await expect(
        page.getByRole("link", { name: "Back to expertise" })
      ).toHaveAttribute("href", "/skills/");
    });
  }

  test("sticky header does not cover a targeted skill subsection", async ({ page }) => {
    await page.goto("/skills/engineering-apis/#rest");
    // The hash jump and the font-load corrector animate smoothly; wait for
    // the targeted subsection to settle below the sticky header.
    await page.waitForFunction(
      () => {
        const el = document.getElementById("rest");
        if (!el) {
          return false;
        }
        const top = el.getBoundingClientRect().top;
        return top >= 0 && top < window.innerHeight;
      },
      undefined,
      { timeout: 5000 }
    );
    const section = page.locator("#rest");
    const margin = await section.evaluate((node) =>
      Number(window.getComputedStyle(node).scrollMarginTop.replace("px", ""))
    );
    expect(margin).toBeGreaterThan(60);
  });
});

test.describe("expertise cards navigate on full-card interaction", () => {
  test("clicking the card surface opens the category reading page", async ({ page }) => {
    await page.goto("/skills/");
    const card = page.locator("article", { hasText: "Full-Stack Frontend Development" }).first();
    // Click a noninteractive part of the card (the descriptive intro).
    const summary = card.getByText(
      "I build accessible, responsive React and Next.js interfaces with typed API integration, clear loading and error states, and components that reflect real healthcare workflows.",
      { exact: true }
    );
    await summary.scrollIntoViewIfNeeded();
    const box = await summary.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await expect(page.locator("h1")).toHaveText("Full-Stack Frontend Development");
  });

  test("clicking the card heading opens the category reading page", async ({ page }) => {
    await page.goto("/skills/");
    const card = page.locator("article", { hasText: "Databases & Application Integration" }).first();
    const heading = card.getByRole("heading", { name: "Databases & Application Integration" });
    await heading.scrollIntoViewIfNeeded();
    const headingBox = await heading.boundingBox();
    expect(headingBox).not.toBeNull();
    await page.mouse.click(headingBox!.x + 10, headingBox!.y + 10);
    await expect(page.locator("h1")).toHaveText("Databases & Application Integration");
  });

  test("a skill badge click takes precedence over the card navigation", async ({ page }) => {
    await page.goto("/skills/");
    const card = page.locator("article", { hasText: "Backend Engineering & APIs" }).first();
    await card.getByRole("link", { name: "Pydantic", exact: true }).click();
    await expect(page).toHaveURL(/\/skills\/engineering-apis\/#pydantic$/);
    await expect(page.locator("#pydantic")).toBeVisible();
  });

  test("keyboard activation opens the reading page from the card", async ({ page }) => {
    await page.goto("/skills/");
    const read = page
      .locator("article")
      .filter({ hasText: "AI Evaluation Tooling" })
      .first()
      .getByRole("link", { name: "Read about AI evaluation tooling" });
    await read.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("h1")).toHaveText("AI Evaluation Tooling");
  });

  test("cards never nest anchors and the stretched surface is a real link", async ({ page }) => {
    await page.goto("/skills/");
    const cards = page.locator("main article");
    const count = await cards.count();
    expect(count).toBe(7);
    for (const card of await cards.all()) {
      expect(await card.locator("a a").count()).toBe(0);
    }
    const read = page
      .locator("article")
      .filter({ hasText: "Healthcare Technology & Interoperability" })
      .first()
      .getByRole("link", { name: "Read about healthcare technology and interoperability" });
    const overlay = await read.evaluate((node) => {
      const after = window.getComputedStyle(node, "::after");
      return { content: after.content, position: after.position, inset: after.inset };
    });
    expect(overlay.content).not.toBe("none");
    expect(overlay.position).toBe("absolute");
    expect(overlay.inset).toBe("0px");
  });
});

test.describe("project cards navigate on full-card interaction", () => {
  test("clicking the card surface opens the case study", async ({ page }) => {
    await page.goto("/projects/");
    const card = page.locator("article", { hasText: "VECTORA" }).first();
    const body = card.getByText(
      "A full-stack web application, built with Python, FastAPI, PostgreSQL and React with TypeScript, that lets users explore UK public-health indicators through API-backed browsing, geographic comparison views and carefully gated analytical features."
    );
    await body.scrollIntoViewIfNeeded();
    const box = await body.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await expect(page.locator("h1")).toHaveText("VECTORA™");
  });

  test("clicking the card heading opens the case study", async ({ page }) => {
    await page.goto("/projects/");
    const card = page.locator("article", { hasText: "MedLattice" }).first();
    const heading = card.getByRole("heading", { name: "MedLattice" });
    await heading.scrollIntoViewIfNeeded();
    const headingBox = await heading.boundingBox();
    expect(headingBox).not.toBeNull();
    await page.mouse.click(headingBox!.x + 12, headingBox!.y + 12);
    await expect(page.locator("h1")).toHaveText("MedLattice™");
  });

  test("clicking the Read case study button opens the case study", async ({ page }) => {
    await page.goto("/projects/");
    await page
      .getByRole("link", { name: "Read MedCode case study", exact: true })
      .click();
    await expect(page.locator("h1")).toHaveText("MedCode Assurance Lab");
  });

  test("keyboard activation opens the case study from the card", async ({ page }) => {
    await page.goto("/projects/");
    const read = page.getByRole("link", { name: "Read VECTORA case study", exact: true });
    await read.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("h1")).toHaveText("VECTORA™");
  });

  test("cards never nest anchors", async ({ page }) => {
    await page.goto("/projects/");
    for (const card of await page.locator("main article").all()) {
      expect(await card.locator("a a").count()).toBe(0);
    }
  });
});

test.describe("experience page", () => {
  test("all six CV roles are present with exact titles", async ({ page }) => {
    await page.goto("/experience/");
    for (const role of [
      "Founding Software Engineer & Healthcare Technology Lead",
      "Healthcare AI Evaluation & Clinical Benchmark Development Specialist",
      "Clinical Software & Data Systems Developer",
      "Junior Backend Developer, Healthcare Data Systems",
      "Data Analytics and Health Systems Intern",
      "Medical Data and EHR Intern",
    ]) {
      await expect(page.getByRole("heading", { name: role })).toBeVisible();
    }
  });

  test("dates use the CV range format", async ({ page }) => {
    await page.goto("/experience/");
    await expect(page.getByText("Oct 2026 to Present").first()).toBeVisible();
    await expect(page.getByText("Jan 2026 to Oct 2026").first()).toBeVisible();
    await expect(page.getByText("Sep 2021 to Dec 2021").first()).toBeVisible();
  });

  test("roles carry CV bullets and related reading links", async ({ page }) => {
    await page.goto("/experience/");
    await expect(
      page.getByText(
        "Design Python/FastAPI endpoints, PostgreSQL-backed application structures, validation layers and TypeScript-compatible API contracts to connect healthcare features across frontend and backend components."
      )
    ).toBeVisible();
    await expect(
      page.getByText(
        "Containerised selected application services using Docker, documented integration-test cases and evaluated deployment considerations; Kubernetes work remained exploratory."
      )
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "AI Evaluation Tooling" })
    ).toHaveAttribute("href", "/skills/ai-evaluation/");
    await expect(
      page.getByRole("link", { name: "Software Engineering & Architecture" }).first()
    ).toHaveAttribute("href", "/skills/software-engineering-architecture/");
  });

  test("Atlanai AI employer links to the company site safely", async ({ page }) => {
    await page.goto("/experience/");
    const link = page.getByRole("link", { name: "Atlanai AI" }).first();
    await expect(link).toHaveAttribute("href", "https://atlanai.net");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

test.describe("projects listing", () => {
  test("cards carry the CV project titles, statuses and actions", async ({ page }) => {
    await page.goto("/projects/");
    for (const cta of [
      "Read MedLattice case study",
      "Read MedCode case study",
      "Read VECTORA case study",
    ]) {
      await expect(
        page.locator("main").getByRole("link", { name: cta, exact: true })
      ).toHaveCount(1);
    }
    await expect(
      page.getByText("Public source | Synthetic demonstration")
    ).toBeVisible();
    await expect(page.getByText("Public source | Restricted execution")).toBeVisible();
    await expect(page.getByText("Public source | CI verified")).toBeVisible();
    for (const descriptor of [
      "Full-Stack Healthcare Integration & Interoperability Platform",
      "Healthcare Software Testing & AI Code Assurance",
      "Full-Stack Healthcare Web Application",
    ]) {
      await expect(page.getByText(descriptor).first()).toBeVisible();
    }
  });
});

test.describe("project case studies", () => {
  test("medlattice case study shows its scope, contribution, evidence and repository button", async ({
    page,
  }) => {
    await page.goto("/projects/medlattice/");
    await expect(page.getByRole("heading", { level: 1, name: "MedLattice™" })).toBeVisible();
    for (const heading of [
      "The problem",
      "Functional scope",
      "Architecture",
      "My contribution",
      "Engineering decisions",
      "Testing and documented evidence",
      "Release and implementation limits",
      "Source repository",
    ]) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }
    await expect(
      page.getByText("I directed AI-assisted development of MedLattice", { exact: false })
    ).toBeVisible();
    await expect(page.getByText("129 passing pytest tests")).toBeVisible();
    await expect(page.getByText("fa2fc01174b4")).toBeVisible();
    await expect(page.getByText("previously documented test results", { exact: false })).toBeVisible();
    const button = page.getByRole("link", { name: "View MedLattice repository" });
    await expect(button).toHaveAttribute(
      "href",
      "https://github.com/imiwakjumbo/medlattice-data-platform"
    );
    // The repository button appears after the content, inside the final section.
    const sourceSection = page.locator("#source-heading").locator("..");
    await expect(sourceSection.getByRole("link", { name: "View MedLattice repository" })).toHaveCount(
      1
    );
  });

  test("medcode case study keeps both verification contexts separate", async ({ page }) => {
    await page.goto("/projects/medcode-assurance-lab/");
    await expect(
      page.getByRole("heading", { level: 1, name: "MedCode Assurance Lab" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "My contribution" })).toBeVisible();
    await expect(page.getByText("12 validated healthcare coding tasks")).toBeVisible();
    await expect(page.getByText("52 passing backend tests and 41 skips")).toBeVisible();
    await expect(page.getByText("52 sanitised recorded replays").first()).toBeVisible();
    await expect(page.getByText("no independent external security review", { exact: false })).toBeVisible();
    await expect(page.getByRole("link", { name: "View MedCode repository" })).toHaveAttribute(
      "href",
      "https://github.com/imiwakjumbo/medcode-assurance-lab"
    );
  });

  test("vectora case study links its public repository and keeps its limits", async ({ page }) => {
    await page.goto("/projects/vectora/");
    await expect(page.getByRole("heading", { level: 1, name: "VECTORA™" })).toBeVisible();
    await expect(page.getByText("Public source | CI verified")).toBeVisible();
    const button = page.getByRole("link", { name: "View VECTORA repository" });
    await expect(button).toHaveAttribute(
      "href",
      "https://github.com/imiwakjumbo/vectora-health-analytics"
    );
    await expect(button).toHaveAttribute("target", "_blank");
    await expect(button).toHaveAttribute("rel", "noopener noreferrer");
    // The application is presented as full-stack software with gated features.
    await expect(
      page.getByText("I developed VECTORA locally as a full-stack application", { exact: false })
    ).toBeVisible();
    await expect(page.getByText("106 passing backend tests")).toBeVisible();
    await expect(page.getByText("117 passing Playwright tests")).toBeVisible();
    await expect(page.getByText("ccd45d0").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Coverage and implementation limits" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Release assurance" })).toBeVisible();
    await expect(
      page.getByText("The container image is defined but has not been built", { exact: false })
    ).toBeVisible();
    await expect(page.getByText("not clinical advice", { exact: false })).toBeVisible();
    // Retired publication-in-progress wording is gone.
    expect(await page.getByText(/publication in progress|Intended GitHub repository/i).count()).toBe(0);
  });

  test("case studies link back to all projects", async ({ page }) => {
    for (const slug of ["medlattice", "medcode-assurance-lab", "vectora"]) {
      await page.goto(`/projects/${slug}/`);
      await expect(page.getByRole("link", { name: "Back to Projects" })).toHaveAttribute(
        "href",
        "/projects/"
      );
      await expect(
        page.locator("main").getByRole("link", { name: "All projects", exact: true })
      ).toHaveAttribute("href", "/projects/");
    }
  });
});

test.describe("education page", () => {
  test("qualifications and certifications are unchanged", async ({ page }) => {
    await page.goto("/education/");
    await expect(
      page.getByText(
        "My M.Sc. in Computer Engineering underpins the software engineering work I do: architecture, services, testing and application integration."
      )
    ).toBeVisible();
    await expect(
      page.getByText("They are not clinical qualifications", { exact: false })
    ).toBeVisible();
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
    await expect(page.getByRole("heading", { name: "Professional certifications" })).toBeVisible();
    await expect(page.getByText("Oct 2025 to Sep 2026").first()).toBeVisible();
  });
});

test.describe("publications placeholder", () => {
  test("publications page is a neutral placeholder with no topic or identifier", async ({ page }) => {
    await page.goto("/publications/");
    await expect(page.getByRole("heading", { level: 1, name: "Publications" })).toBeVisible();
    await expect(
      page.getByText(
        "Publications will be added here when a completed work is available for public release."
      )
    ).toBeVisible();
    await expect(page.getByText("No publication is currently listed.")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "View selected software projects" })
    ).toHaveAttribute("href", "/projects/");
    await expect(page.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
    // No identifier placeholder, no pending badge, no publication cards.
    const mainText = (await page.locator("main").innerText()).toLowerCase();
    expect(mainText).not.toContain("orcid");
    expect(mainText).not.toContain("coming soon");
    expect(mainText).not.toContain("doi");
    expect(await page.locator("main article").count()).toBe(0);
  });

  test("publications stays out of the primary navigation and the homepage", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: "Publications" })).toHaveCount(0);
    const main = page.locator("main");
    expect(await main.locator('a[href^="/publications/"]').count()).toBe(0);
    // The footer keeps a subtle link so the future route exists.
    await expect(
      page.locator("footer").getByRole("link", { name: "Publications" })
    ).toHaveAttribute("href", "/publications/");
  });

  test("archived analytics expertise URL resolves to a noindex compatibility page", async ({
    page,
  }) => {
    const response = await page.goto("/skills/data-analytics/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText("This expertise page has moved");
    await expect(
      page.locator('meta[name="robots"]').first()
    ).toHaveAttribute("content", /noindex/);
    await expect(
      page.getByRole("link", { name: "Databases & Application Integration" })
    ).toHaveAttribute("href", "/skills/databases-integration/");
    // It is not presented as an analytics speciality.
    const mainText = await page.locator("main").innerText();
    expect(mainText).not.toContain("Data engineering and analytics");
    expect(mainText).not.toContain("Biostatistics");
  });

  test("legacy analytics anchors redirect to their engineering destinations", async ({ page }) => {
    await page.goto("/skills/data-analytics/#postgresql");
    await expect(page).toHaveURL(/\/skills\/databases-integration\/#postgresql$/);
    await page.goto("/skills/data-analytics/#healthcare-analytics");
    await expect(page).toHaveURL(/\/skills\/healthcare-systems\/?$/);
  });
});

test.describe("contact page", () => {
  test("contact page exposes the contact channels", async ({ page }) => {
    await page.goto("/contact/");
    const main = page.locator("main");
    const email = main.locator('a[href="mailto:imiwakjumbo.tech@gmail.com"]').first();
    await expect(email).toContainText("Email me");
    const github = main
      .locator('a[href="https://github.com/imiwakjumbo"]')
      .first();
    await expect(github).toContainText("Explore my GitHub");
    const linkedin = main
      .locator('a[href="https://www.linkedin.com/in/imiwak-jumbo"]')
      .first();
    await expect(linkedin).toContainText("Connect on LinkedIn");
    await expect(
      page.getByText(
        "I share professional contact channels here. My telephone number is not published on this website."
      )
    ).toBeVisible();
  });

  test("external links open safely in a new tab", async ({ page }) => {
    await page.goto("/contact/");
    const linkedin = page.getByRole("link", { name: "Connect on LinkedIn" });
    await expect(linkedin).toHaveAttribute("target", "_blank");
    await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
  });
});

test.describe("footer", () => {
  test("footer carries the software-engineering text and links", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(
      footer.getByText(
        "I am a software engineer and full-stack developer building healthcare technology applications. Explore my software projects or get in touch to discuss engineering work."
      )
    ).toBeVisible();
    await expect(
      footer.getByText("Colchester, United Kingdom · Software Engineering Portfolio")
    ).toBeVisible();
    await expect(
      footer.getByText("© 2026 Imiwak Jumbo. Built with Next.js, TypeScript and Tailwind CSS.")
    ).toBeVisible();
    for (const label of ["Email", "LinkedIn", "GitHub"]) {
      await expect(
        footer.getByRole("list").getByRole("link", { name: label, exact: true }).first()
      ).toBeVisible();
    }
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
