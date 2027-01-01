# Imiwak Jumbo | Software Engineering Portfolio

The personal portfolio of Imiwak Jumbo, Software Engineer | Full-Stack Developer | HealthTech Engineer, published at
[https://imiwakjumbo.github.io/](https://imiwakjumbo.github.io/).

Built as a statically exported Next.js application and served from the GitHub Pages
user-site repository `imiwakjumbo/imiwakjumbo.github.io` at the domain root, with no
project subpath.

## Stack

- Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`)
- React 19, TypeScript 5 (strict)
- Tailwind CSS 4 with semantic design tokens
- Fraunces and Inter, self-hosted via Fontsource (no runtime font CDN)
- Playwright for end-to-end tests, axe-core for accessibility scans
- GitHub Actions for verification and Pages deployment

No database, backend service, analytics or tracking is used. The site is fully static.

## Content and structure

All copy is derived from the CV-derived typed content modules under `src/content/`.
The canonical professional identity (headline, role badges, hero introduction,
About narrative) lives in `identity.ts`; every route and metadata field reads
its positioning from that constant.

| Module | Contents |
|---|---|
| `identity.ts` | Canonical headline, role badges, hero introduction, About narrative |
| `site.ts` | Site identity, header and footer navigation, contact channels |
| `profile.ts` | Hero copy and homepage previews |
| `experience.ts` | Six CV roles with exact titles, employers, dates and bullets |
| `skills.ts` | Six primary engineering categories plus one supporting AI evaluation group |
| `projects.ts` | Three healthcare software applications with full case studies |
| `principles.ts` | Six engineering principles in engineering-first order |
| `education.ts` | Three degrees and four certifications |
| `publications.ts` | Neutral placeholder (nothing invented, no topic or identifier) |
| `assets.ts` | The six approved images and their alt text |

The three project case studies follow the same structure: problem, functional
scope, architecture, personal contribution (including AI-assisted development
attribution), engineering decisions, testing with documented evidence, and
release limits. Recorded test results are labelled as previously documented
evidence with the commit they were observed against. All three repositories are
public and linked from their case studies.

`/skills/data-analytics/` is an archived, noindex compatibility page for inbound
links to the retired analytics category. It redirects known legacy anchors to
their new engineering destinations, is excluded from the sitemap and is not
linked from navigation.

Only the six owner-supplied images under `public/images/` appear on the site. Their
SHA-256 hashes are pinned in `scripts/verify-content.mjs` so the approved artwork
cannot be swapped or retouched accidentally. One documented exception exists: the
favicon files (`src/app/icon.png`, `src/app/apple-icon.png`, `public/favicon.ico`)
are deterministic square crops and resizes of the approved formal portrait,
produced by `scripts/generate-favicon.py` with fixed constants, and their hashes
and dimensions are pinned alongside the original assets. The originals remain
byte-identical.

## Commands

```bash
npm ci                # install pinned dependencies
npm run dev           # local development server
npm run lint          # ESLint
npm run typecheck     # TypeScript strict check
npm run verify:content  # content, privacy and asset integrity checks
npm run build         # static export to out/
npm run verify:export   # route, metadata, asset and published-text checks
npm run verify:links    # internal and external link checks
npm run test:e2e      # Playwright desktop and mobile suites against out/
npm run verify        # everything above in order
```

## Verification

`npm run verify` runs, in order: lint, typecheck, content verification, production
build, export verification, link verification and the Playwright suites at desktop
(1440 px) and mobile (390 px) viewports. The same sequence runs in CI on every pull
request and on every push to `main` before the Pages deployment step.

Content checks include: no em dashes in public copy, no telephone numbers, no
credentials in tracked files, the exact headline and role badges, exact CV role,
employer and date strings, exact repository URLs, British spelling in content,
no retired positioning wording, byte-identical approved images, pinned favicon
derivatives, and no additional image files. Export checks confirm the canonical
identity on the homepage and About page, the category order, linked project
repositories, the neutral publications placeholder and the noindex status of the
archived compatibility page.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy-pages.yml`, which verifies the
build and uploads `out/` through the official Pages artifact actions. The repository
Pages source is configured to GitHub Actions, not a branch. The deployed site serves
from the repository root at `https://imiwakjumbo.github.io/`.

## Privacy notes

- No telephone number is published anywhere.
- No CV download is offered; one can be added only after explicit owner approval.
- The only published email is the approved contact address.
- No analytics, cookies or tracking.
