import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { publicationsPage } from "@/content/publications";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Publications",
  description: publicationsPage.statement,
  path: "/publications/",
});

export default function PublicationsPage() {
  return (
    <>
      <BackLink label={publicationsPage.backLabel} href="/" />

      <PageHero title={publicationsPage.h1} description={publicationsPage.statement} />

      <section aria-labelledby="publications-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="max-w-2xl rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 id="publications-heading" className="font-display text-xl font-semibold text-ink">
              {publicationsPage.emptyLabel}
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              In the meantime, the engineering case studies on this site show the software I
              have built and the evidence behind it.
            </p>
            <p className="mt-6">
              <Link
                href="/projects/"
                className="inline-flex min-h-11 items-center rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-rose"
              >
                {publicationsPage.projectsLink}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
