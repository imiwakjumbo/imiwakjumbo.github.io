import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", h1: "IMIWAK JUMBO" },
  { path: "/about/", h1: "Software engineered to be trusted" },
  { path: "/principles/", h1: "What I look for in a system" },
  { path: "/skills/", h1: "Technical expertise" },
  { path: "/skills/engineering-apis/", h1: "Engineering and APIs" },
  { path: "/skills/frontend-interaction/", h1: "Frontend and interaction" },
  { path: "/skills/data-analytics/", h1: "Data engineering and analytics" },
  { path: "/skills/healthcare-systems/", h1: "Healthcare systems and interoperability" },
  { path: "/skills/security-delivery/", h1: "Security, reliability and delivery" },
  { path: "/skills/ai-evaluation/", h1: "AI and machine learning evaluation" },
  { path: "/experience/", h1: "Professional experience" },
  { path: "/projects/", h1: "Selected engineering projects" },
  { path: "/projects/medlattice/", h1: "MedLattice" },
  { path: "/projects/medcode-assurance-lab/", h1: "MedCode Assurance Lab" },
  { path: "/projects/vectora/", h1: "VECTORA" },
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

test.describe("browser titles follow the copy master", () => {
  test("home title is exact", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Imiwak Jumbo | Software & AI Engineer");
  });

  for (const [path, title] of [
    ["/about/", "About | Imiwak Jumbo"],
    ["/skills/", "Technical expertise | Imiwak Jumbo"],
    ["/projects/", "Engineering projects | Imiwak Jumbo"],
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
      ["TypeScript", "/skills/engineering-apis/#typescript"],
      ["JavaScript", "/skills/engineering-apis/#javascript"],
      ["FastAPI", "/skills/engineering-apis/#fastapi"],
      ["React", "/skills/frontend-interaction/#react"],
      ["Next.js", "/skills/frontend-interaction/#next-js"],
      ["PostgreSQL", "/skills/data-analytics/#postgresql"],
      ["SQL", "/skills/engineering-apis/#sql"],
      ["Pandas", "/skills/data-analytics/#pandas"],
      ["NumPy", "/skills/data-analytics/#numpy"],
      ["PyTorch", "/skills/ai-evaluation/#pytorch"],
      ["Docker", "/skills/security-delivery/#docker-compose-configuration"],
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

  test("homepage sections carry the copy-master headings", async ({ page }) => {
    await page.goto("/");
    for (const heading of [
      "Software engineered to be trusted",
      "Engineering capabilities, explained",
      "Software systems and the evidence behind them",
      "Engineering work across the software lifecycle",
      "Education",
      "Let's discuss engineering work",
    ]) {
      await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
    }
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
        "I am a software engineer specializing in backend development, data systems and AI evaluation, with a strong focus on healthcare technology."
      )
    ).toBeVisible();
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
  test("biography and approach sections are exact", async ({ page }) => {
    await page.goto("/about/");
    await expect(
      page.getByRole("heading", { name: "How I approach engineering" })
    ).toBeVisible();
    await expect(
      page.getByText(
        "I begin with the problem and the constraints before choosing a framework. I look for clear input contracts, explicit data-quality rules, reliable persistence, understandable APIs and tests that can distinguish valid behavior from a plausible but incorrect result."
      )
    ).toBeVisible();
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
      "Data quality first": "/principles/#data-quality-first",
      "Interoperability with limits": "/principles/#interoperability-with-limits",
      "Evidence over assertion": "/principles/#evidence-over-assertion",
      "Security at the server": "/principles/#security-at-the-server",
      Reproducibility: "/principles/#reproducibility",
      "Honest AI evaluation": "/principles/#honest-ai-evaluation",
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
      "data-quality-first",
      "interoperability-with-limits",
      "evidence-over-assertion",
      "security-at-the-server",
      "reproducibility",
      "honest-ai-evaluation",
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
  test("landing shows six categories with linked badges and read links", async ({ page }) => {
    await page.goto("/skills/");
    await expect(
      page.getByRole("heading", { name: "Explore by engineering purpose" })
    ).toBeVisible();
    for (const title of [
      "Engineering and APIs",
      "Frontend and interaction",
      "Data engineering and analytics",
      "Healthcare systems and interoperability",
      "Security, reliability and delivery",
      "AI and machine learning evaluation",
    ]) {
      await expect(page.getByRole("heading", { name: title })).toBeVisible();
    }
    // Every category card links to its reading page.
    for (const id of [
      "engineering-apis",
      "frontend-interaction",
      "data-analytics",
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
        "I label HL7 v2 and SMART on FHIR as developing competencies and Kubernetes as fundamentals. A skill listed in my CV is not automatically evidence that I deployed it in one of the public projects."
      )
    ).toBeVisible();
  });

  test("landing skill badges open the exact subsections", async ({ page }) => {
    await page.goto("/skills/");
    await expect(
      page.locator('a[href="/skills/engineering-apis/#python"]')
    ).toHaveCount(1);
    await expect(page.locator('a[href="/skills/data-analytics/#healthcare-analytics"]')).toHaveCount(
      1
    );
    await expect(page.locator('a[href="/skills/security-delivery/#playwright"]')).toHaveCount(1);
  });

  for (const category of [
    { path: "/skills/engineering-apis/", skill: "FastAPI", anchor: "fastapi", count: 14 },
    { path: "/skills/frontend-interaction/", skill: "Next.js", anchor: "next-js", count: 8 },
    { path: "/skills/data-analytics/", skill: "Healthcare Analytics", anchor: "healthcare-analytics", count: 11 },
    { path: "/skills/healthcare-systems/", skill: "HL7 v2", anchor: "hl7-v2", count: 6 },
    { path: "/skills/security-delivery/", skill: "Playwright", anchor: "playwright", count: 16 },
    { path: "/skills/ai-evaluation/", skill: "PyTorch", anchor: "pytorch", count: 9 },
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
      // Subsection content follows the three-paragraph structure.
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
    await page.goto("/skills/engineering-apis/#api-design");
    // The hash jump and the font-load corrector animate smoothly; wait for
    // the targeted subsection to settle below the sticky header.
    await page.waitForFunction(
      () => {
        const el = document.getElementById("api-design");
        if (!el) {
          return false;
        }
        const top = el.getBoundingClientRect().top;
        return top >= 0 && top < window.innerHeight;
      },
      undefined,
      { timeout: 5000 }
    );
    const section = page.locator("#api-design");
    const margin = await section.evaluate((node) =>
      Number(window.getComputedStyle(node).scrollMarginTop.replace("px", ""))
    );
    expect(margin).toBeGreaterThan(60);
  });
});

test.describe("expertise cards navigate on full-card interaction", () => {
  test("clicking the card surface opens the category reading page", async ({ page }) => {
    await page.goto("/skills/");
    const card = page.locator("article", { hasText: "Frontend and interaction" }).first();
    // Click a noninteractive part of the card (the descriptive intro).
    const summary = card.getByText(
      "I build clear interfaces for navigating data, reviewing records and understanding application status.",
      { exact: true }
    );
    await summary.scrollIntoViewIfNeeded();
    const box = await summary.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await expect(page.locator("h1")).toHaveText("Frontend and interaction");
  });

  test("clicking the card heading opens the category reading page", async ({ page }) => {
    await page.goto("/skills/");
    const card = page.locator("article", { hasText: "Data engineering and analytics" }).first();
    const heading = card.getByRole("heading", { name: "Data engineering and analytics" });
    await heading.scrollIntoViewIfNeeded();
    const headingBox = await heading.boundingBox();
    expect(headingBox).not.toBeNull();
    await page.mouse.click(headingBox!.x + 10, headingBox!.y + 10);
    await expect(page.locator("h1")).toHaveText("Data engineering and analytics");
  });

  test("a skill badge click takes precedence over the card navigation", async ({ page }) => {
    await page.goto("/skills/");
    const card = page.locator("article", { hasText: "Engineering and APIs" }).first();
    await card.getByRole("link", { name: "Pydantic", exact: true }).click();
    await expect(page).toHaveURL(/\/skills\/engineering-apis\/#pydantic$/);
    await expect(page.locator("#pydantic")).toBeVisible();
  });

  test("keyboard activation opens the reading page from the card", async ({ page }) => {
    await page.goto("/skills/");
    const read = page
      .locator("article")
      .filter({ hasText: "AI and machine learning evaluation" })
      .first()
      .getByRole("link", { name: "Read AI and machine learning evaluation" });
    await read.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("h1")).toHaveText("AI and machine learning evaluation");
  });

  test("cards never nest anchors and the stretched surface is a real link", async ({ page }) => {
    await page.goto("/skills/");
    const cards = page.locator("main article");
    const count = await cards.count();
    expect(count).toBe(6);
    for (const card of await cards.all()) {
      expect(await card.locator("a a").count()).toBe(0);
    }
    const read = page
      .locator("article")
      .filter({ hasText: "Healthcare systems and interoperability" })
      .first()
      .getByRole("link", { name: "Read healthcare systems and interoperability" });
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
    const body = card.getByText("The source repository is being prepared for public access.");
    await body.scrollIntoViewIfNeeded();
    const box = await body.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await expect(page.locator("h1")).toHaveText("VECTORA");
  });

  test("clicking the card heading opens the case study", async ({ page }) => {
    await page.goto("/projects/");
    const card = page.locator("article", { hasText: "MedLattice" }).first();
    const heading = card.getByRole("heading", { name: "MedLattice" });
    await heading.scrollIntoViewIfNeeded();
    const headingBox = await heading.boundingBox();
    expect(headingBox).not.toBeNull();
    await page.mouse.click(headingBox!.x + 12, headingBox!.y + 12);
    await expect(page.locator("h1")).toHaveText("MedLattice");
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
    await expect(page.locator("h1")).toHaveText("VECTORA");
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

  test("dates use the copy-master range format", async ({ page }) => {
    await page.goto("/experience/");
    await expect(page.getByText("Oct 2026 to Present").first()).toBeVisible();
    await expect(page.getByText("Jan 2026 to Oct 2026").first()).toBeVisible();
    await expect(page.getByText("Sep 2021 to Dec 2021").first()).toBeVisible();
  });

  test("roles carry related reading links", async ({ page }) => {
    await page.goto("/experience/");
    await expect(
      page.getByRole("link", { name: "AI and machine learning evaluation" })
    ).toHaveAttribute("href", "/skills/ai-evaluation/");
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
  test("cards carry the copy-master bodies, statuses and actions", async ({ page }) => {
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
    await expect(
      page.getByText("Locally implemented and tested | Repository publication in progress")
    ).toBeVisible();
  });
});

test.describe("project case studies", () => {
  test("medlattice case study shows its evidence and repository button at the end", async ({
    page,
  }) => {
    await page.goto("/projects/medlattice/");
    await expect(page.getByRole("heading", { level: 1, name: "MedLattice" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Architecture and data flow" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Engineering decisions" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Verification and results" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Limitations and correct interpretation" })
    ).toBeVisible();
    await expect(page.getByText("129 passing pytest tests")).toBeVisible();
    await expect(page.getByText("fa2fc01174b4")).toBeVisible();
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
    await expect(
      page.getByRole("heading", { name: "Architecture and controlled execution" })
    ).toBeVisible();
    await expect(page.getByText("12 validated healthcare coding tasks")).toBeVisible();
    await expect(page.getByText("52 passing backend tests and 41 skips")).toBeVisible();
    await expect(page.getByText("52 recorded sanitized replay demonstrations").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "View MedCode repository" })).toHaveAttribute(
      "href",
      "https://github.com/imiwakjumbo/medcode-assurance-lab"
    );
  });

  test("vectora case study shows the address as text, not a link", async ({ page }) => {
    await page.goto("/projects/vectora/");
    await expect(page.getByRole("heading", { level: 1, name: "VECTORA" })).toBeVisible();
    await expect(
      page.getByText("Locally implemented and tested | Repository publication in progress")
    ).toBeVisible();
    await expect(page.getByText("Intended GitHub repository")).toBeVisible();
    await expect(
      page.getByText("https://github.com/imiwakjumbo/vectora-health-analytics")
    ).toBeVisible();
    await expect(
      page.getByText(
        "Repository publication in progress. I will use this destination for the source when it becomes publicly available."
      )
    ).toBeVisible();
    // The address must not be an anchor while it returns 404.
    expect(
      await page
        .getByRole("link", { name: "https://github.com/imiwakjumbo/vectora-health-analytics" })
        .count()
    ).toBe(0);
    // The local evidence is present.
    await expect(page.getByText("106 passing backend tests")).toBeVisible();
    await expect(page.getByText("117 passing Playwright tests")).toBeVisible();
    await expect(page.getByText("7,014 evaluated series")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Coverage and limitations" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Release assurance" })).toBeVisible();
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
        "I bring together computer engineering, bioinformatics and microbiology. This progression supports my work with software systems, data processing and healthcare-specific requirements."
      )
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

test.describe("publications honesty", () => {
  test("publications page keeps an honest Coming soon state", async ({ page }) => {
    await page.goto("/publications/");
    await expect(page.getByRole("heading", { name: "Coming soon" })).toBeVisible();
    await expect(page.getByText("Publication details not yet supplied")).toBeVisible();
    await expect(page.getByText("[ORCID ID]")).toBeVisible();
    await expect(
      page.getByText("I will link my ORCID record here once I provide the identifier.")
    ).toBeVisible();
    // The ORCID placeholder is nonclickable text.
    expect(await page.getByRole("link", { name: /\[ORCID ID\]/ }).count()).toBe(0);
    expect(await page.getByRole("link", { name: "Publication link" }).count()).toBe(0);
  });
});

test.describe("contact page", () => {
  test("contact page exposes the copy-master channels", async ({ page }) => {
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
  test("footer carries the copy-master text and links", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(
      footer.getByText(
        "I build software, data systems and AI evaluation workflows with particular experience in healthcare technology. Explore my projects or reach out to discuss engineering work."
      )
    ).toBeVisible();
    await expect(
      footer.getByText("Colchester, United Kingdom · Engineering Portfolio")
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
