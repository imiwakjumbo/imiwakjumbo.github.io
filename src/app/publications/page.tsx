import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { publicationsPage } from "@/content/publications";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Publications",
  description: publicationsPage.introduction,
  path: "/publications/",
});

export default function PublicationsPage() {
  return (
    <>
      <BackLink label={publicationsPage.backLabel} href="/" />

      <PageHero
        title={publicationsPage.h1}
        description={publicationsPage.introduction}
      />

      <section aria-labelledby="publications-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="max-w-2xl rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 id="publications-heading" className="font-display text-xl font-semibold text-ink">
              {publicationsPage.cardHeading}
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{publicationsPage.cardBody}</p>
            <p className="mt-5 inline-flex items-center rounded-full border border-line px-3 py-1 text-caption text-ink-muted">
              {publicationsPage.status}
            </p>
          </div>

          <div className="mt-8 max-w-2xl rounded-2xl border border-line bg-section/70 p-6 md:p-8">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
              {publicationsPage.orcidLabel}
            </h2>
            <p className="mt-3 font-mono text-sm text-ink-muted">
              {publicationsPage.orcidPlaceholder}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {publicationsPage.orcidStatus}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
