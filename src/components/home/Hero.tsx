import Link from "next/link";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { TechnologyChip } from "@/components/ui/TechnologyChip";
import { heroPortrait } from "@/content/assets";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
            {profile.location} &middot; Engineering Portfolio
          </p>
          <h1 id="hero-name" className="mt-4 text-hero text-ink">
            {profile.heroName}
          </h1>
          <p className="mt-4 font-sans text-lg font-medium text-rose-heading md:text-xl">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-xl text-body-lg text-ink-muted">{profile.heroLede}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects/"
              className="rounded-md bg-rose-action px-5 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-rose"
            >
              Explore Projects
            </Link>
            <Link
              href="/experience/"
              className="rounded-md border border-line px-5 py-3 text-base font-medium text-ink transition-colors duration-150 hover:border-rose"
            >
              View Experience
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {profile.heroChips.map((chip) => (
              <li key={chip}>
                <TechnologyChip label={chip} variant="outline" />
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            <li>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-ink-muted underline decoration-rose/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                GitHub
              </a>
            </li>
            <li aria-hidden="true" className="text-line">&middot;</li>
            <li>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-ink-muted underline decoration-rose/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                LinkedIn
              </a>
            </li>
            <li aria-hidden="true" className="text-line">&middot;</li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center text-ink-muted underline decoration-rose/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                Email
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:justify-self-end">
          <PortraitFrame asset={heroPortrait} accent="rose" />
        </div>
      </div>
    </section>
  );
}
