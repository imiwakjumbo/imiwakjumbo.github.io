import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PublicationPlaceholder } from "@/components/ui/PublicationPlaceholder";
import { ContactCta } from "@/components/home/ContactCta";
import {
  orcidPlaceholder,
  publicationPlaceholders,
  publicationsNote,
} from "@/content/publications";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Research and Publications",
  description:
    "Research and technical publications by Imiwak Jumbo. Publication details will be listed here once they are published and confirmed.",
  path: "/publications/",
});

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Research and publications"
        title="Research & Technical Publications"
        description="Details forthcoming. This page reserves space for genuine publications; nothing is invented to fill it."
      />

      <section aria-labelledby="publications-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="publications-heading" className="text-section-title text-ink">
            Details forthcoming
          </h2>
          <div aria-hidden="true" className="gold-rule mt-4 h-[2px] w-16 rounded-full" />
          <p className="mt-5 max-w-2xl text-ink-muted">{publicationsNote}</p>

          <ul className="mt-8 max-w-2xl space-y-4">
            {publicationPlaceholders.map((entry) => (
              <PublicationPlaceholder key={entry.title} entry={entry} />
            ))}
          </ul>

          <div className="mt-8 max-w-2xl rounded-xl border border-line bg-surface p-6">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
              Research identifiers
            </h3>
            <p className="mt-3 text-sm text-ink-muted">
              {orcidPlaceholder}
            </p>
            <p className="mt-2 text-caption leading-relaxed text-ink-muted">
              The ORCID identifier will be published as plain text, and linked only
              once the exact value is supplied and confirmed.
            </p>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
