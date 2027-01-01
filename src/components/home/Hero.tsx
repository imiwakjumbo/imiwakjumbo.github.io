import Link from "next/link";
import { HeroPanelLight } from "@/components/home/HeroPanelLight";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { TechnologyChip } from "@/components/ui/TechnologyChip";
import { heroPortrait } from "@/content/assets";
import { profile } from "@/content/profile";
import { coreStack, coreStackHref } from "@/content/skills";
import { site } from "@/content/site";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={{ color: "#ffffff" }}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={{ color: "#0A66C2" }}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

/**
 * Gmail envelope: a white envelope with the flap fold in Gmail's red,
 * yellow, green and blue. Inline SVG only; no image files are introduced.
 */
function GmailIcon() {
  return (
    <svg viewBox="0 0 52 40" aria-hidden="true" focusable="false">
      <rect x="1.5" y="2" width="49" height="36" rx="5" fill="#FFFFFF" />
      <g fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 7 V33" stroke="#EA4335" />
        <path d="M5 7 L26 21" stroke="#FBBC04" />
        <path d="M47 7 L26 21" stroke="#34A853" />
        <path d="M47 7 V33" stroke="#4285F4" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16 lg:pb-24 lg:pt-20">
        <div className="hero-panel relative p-6 sm:p-8 md:p-10 lg:p-12">
          <HeroPanelLight />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                {profile.location} &middot; Software Engineering Portfolio
              </p>
              <h1 id="hero-name" className="mt-4 text-hero text-ink">
                {profile.heroName}
              </h1>

              <ul className="role-badges mt-5" aria-label="Professional roles">
                {profile.heroRoles.map((role) => (
                  <li key={role}>
                    <span className="role-badge">{role}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 max-w-xl text-body-lg text-ink-muted">{profile.heroLede}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/projects/"
                  className="rounded-md bg-rose-action px-5 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-rose"
                >
                  Explore Software Projects
                </Link>
                <Link
                  href="/experience/"
                  className="rounded-md border border-line px-5 py-3 text-base font-medium text-ink transition-colors duration-150 hover:border-rose"
                >
                  View Experience
                </Link>
              </div>

              <div className="mt-8">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                  {profile.heroCoreStackLabel}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Core stack">
                  {coreStack.map((chip) => (
                    <li key={chip}>
                      <TechnologyChip
                        label={chip}
                        variant="outline"
                        href={coreStackHref(chip)}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-8 flex flex-wrap items-center gap-3" aria-label="Contact links">
                <li>
                  <a
                    href={site.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-badge"
                  >
                    <GitHubIcon />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-badge"
                  >
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="contact-badge">
                    <GmailIcon />
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="hero-portrait mx-auto lg:justify-self-end">
              <PortraitFrame asset={heroPortrait} accent="rose" backlight="rgb" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
