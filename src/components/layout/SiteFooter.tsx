import Link from "next/link";
import { primaryNav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/70 bg-section">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-ink">Imiwak Jumbo</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{site.footerText}</p>
          <p className="mt-4 text-sm text-ink-muted">{site.locationLabel}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-gold-light">
            Navigation
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-2">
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
            Links
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                Email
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
        <div className="mx-auto max-w-[1200px] px-5 py-6 md:px-8">
          <p className="text-caption text-ink-muted">{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
