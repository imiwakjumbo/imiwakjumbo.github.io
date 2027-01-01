import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import { principles, principlesPage } from "@/content/principles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Engineering principles",
  description:
    "The engineering principles I apply to healthcare software: executable requirements, clear application boundaries, server-side security, testing and evidence before release, bounded interoperability, and traceability with honest limits.",
  path: "/principles/",
});

const sections: { label: string; key: "whatILookFor" | "whyItMatters" | "howIAssessIt" | "whereMyWorkShowsIt" }[] = [
  { label: "What I look for", key: "whatILookFor" },
  { label: "Why it matters", key: "whyItMatters" },
  { label: "How I assess it", key: "howIAssessIt" },
  { label: "Where my work shows it", key: "whereMyWorkShowsIt" },
];

export default function PrinciplesPage() {
  return (
    <>
      <BackLink label={principlesPage.backLabel} href="/about/" />

      <section className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-6 md:px-8 md:pb-14">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
            Engineering principles
          </p>
          <h1 className="mt-3 text-page-title text-ink">{principlesPage.h1}</h1>
          <div aria-hidden="true" className="gold-rule mt-5 h-[2px] w-16 rounded-full" />
          <p className="mt-5 max-w-3xl text-body-lg text-ink-muted">
            {principlesPage.introduction}
          </p>
        </div>
      </section>

      <section aria-label="Engineering principles">
        <div className="mx-auto max-w-[1200px] space-y-8 px-5 py-14 md:px-8 md:py-20">
          {principles.map((principle) => (
            <article
              key={principle.anchor}
              id={principle.anchor}
              aria-labelledby={`${principle.anchor}-heading`}
              className="scroll-mt-28 rounded-2xl border border-line bg-surface p-6 md:p-8"
            >
              <h2
                id={`${principle.anchor}-heading`}
                className="font-display text-2xl font-semibold text-ink md:text-[1.75rem]"
              >
                {principle.title}
              </h2>
              <div aria-hidden="true" className="gold-rule mt-4 h-px w-12" />
              <dl className="mt-5 grid gap-5 md:grid-cols-2">
                {sections.map((section) => (
                  <div key={section.key}>
                    <dt className="text-caption font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                      {section.label}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-muted md:text-base md:leading-[1.75]">
                      {principle[section.key]}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5">
                <span className="text-caption font-semibold uppercase tracking-wide text-gold-light">
                  Related work:{" "}
                </span>
                {principle.related.map((link, index) => (
                  <span key={link.href}>
                    {index > 0 ? <span aria-hidden="true"> · </span> : null}
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted underline decoration-rose/50 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
