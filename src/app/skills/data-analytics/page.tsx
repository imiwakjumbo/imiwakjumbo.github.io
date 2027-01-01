import type { Metadata } from "next";
import Link from "next/link";
import { LegacySkillRedirect } from "@/components/skills/LegacySkillRedirect";
import { createPageMetadata } from "@/lib/metadata";

/**
 * Archived compatibility route (noindex, not in navigation or sitemap). It
 * exists only so historic links to the retired analytics category resolve to
 * a useful page instead of a 404. Known old anchors redirect client-side.
 */
export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Expertise page moved",
    description:
      "The former analytics expertise category has been incorporated into the engineering categories on this site.",
    path: "/skills/data-analytics/",
  }),
  robots: { index: false, follow: true },
  alternates: { canonical: "/skills/" },
};

const destinations = [
  { href: "/skills/databases-integration/", label: "Databases & Application Integration" },
  { href: "/skills/healthcare-systems/", label: "Healthcare Technology & Interoperability" },
  { href: "/skills/software-engineering-architecture/", label: "Software Engineering & Architecture" },
  { href: "/skills/", label: "All expertise categories" },
];

export default function LegacyDataAnalyticsPage() {
  return (
    <>
      <LegacySkillRedirect />
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
          Expertise
        </p>
        <h1 className="mt-3 text-page-title text-ink">This expertise page has moved</h1>
        <div aria-hidden="true" className="gold-rule mt-5 h-[2px] w-16 rounded-full" />
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          The former analytics category is no longer a standalone area of this portfolio. Its
          engineering content now sits within the categories below, where each capability is
          explained alongside the evidence for it.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {destinations.map((destination) => (
            <li key={destination.href}>
              <Link
                href={destination.href}
                className="inline-flex min-h-11 items-center rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-rose"
              >
                {destination.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
