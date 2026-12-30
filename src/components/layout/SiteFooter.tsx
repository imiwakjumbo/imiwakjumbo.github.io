import Link from "next/link";
import { primaryNav, site } from "@/content/site";
import { projects } from "@/content/projects";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const projectSlugs = projects.map((project) => ({
    label: project.name,
    href: `/projects/${project.slug}/`,
  }));

  return (
    <footer className="border-t border-line/70 bg-section">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-semibold text-ink">
            Imiwak Jumbo<span aria-hidden="true" className="text-rose">.</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{site.footerNote}</p>
          <p className="mt-4 text-sm text-ink-muted">{site.location}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-caption font-sans text-xs font-semibold uppercase tracking-wider text-gold-light">
            Explore
          </h2>
          <ul className="mt-4 space-y-2">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-gold-light">
            Case studies
          </h2>
          <ul className="mt-4 space-y-2">
            {projectSlugs.map((project) => (
              <li key={project.href}>
                <Link
                  href={project.href}
                  className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {project.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 font-sans text-xs font-semibold uppercase tracking-wider text-gold-light">
            Source code
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                GitHub profile
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-gold-light">
            Contact
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-caption text-ink-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>&copy; {year} Imiwak Jumbo. All rights reserved.</p>
          <p>No analytics or tracking on this site.</p>
        </div>
      </div>
    </footer>
  );
}
