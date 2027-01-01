import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { PrincipleCard } from "@/components/about/PrincipleCard";
import { aboutPortrait } from "@/content/assets";
import { professionalIdentity, careerProgression } from "@/content/identity";
import { principles } from "@/content/principles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: professionalIdentity.metaDescription,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <BackLink label="Back to Home" href="/" />

      <PageHero
        eyebrow="About"
        title={professionalIdentity.headline}
        description={professionalIdentity.shortDescriptor}
      />

      <section aria-label="Professional biography">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <PortraitFrame asset={aboutPortrait} accent="gold" />
          </div>
          <div className="max-w-2xl space-y-5 text-ink-muted">
            {professionalIdentity.aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="leading-[1.75]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="engineer-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="engineer-heading" className="text-section-title text-ink">
            What I engineer
          </h2>
          <ul className="max-w-2xl list-disc space-y-3 pl-5 leading-[1.75] text-ink-muted marker:text-rose">
            {professionalIdentity.engineeringActivities.map((activity) => (
              <li key={activity} className="pl-1">
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="progression-heading">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="progression-heading" className="text-section-title text-ink">
            How I got here
          </h2>
          <ol className="relative max-w-2xl space-y-6 border-l border-line pl-6">
            {careerProgression.map((step) => (
              <li key={step.period} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(1.5rem+5px)] top-[7px] h-[11px] w-[11px] rounded-full border-2 border-rose bg-rose/30"
                />
                <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                  {step.period}
                </p>
                <p className="mt-1 leading-[1.75] text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="approach-heading" className="text-section-title text-ink">
            How I approach engineering
          </h2>
          <div className="mt-6 max-w-3xl space-y-4">
            <p className="leading-[1.75] text-ink-muted">
              I begin with the requirement and the constraints before choosing a framework. I
              look for clear API contracts, validation at every boundary, reliable persistence,
              server-side access control and tests that can distinguish valid behaviour from a
              plausible but incorrect result. I also care about the limits of a system. For
              healthcare software, an accurate statement of unsupported data, unavailable
              features or unvalidated outputs is part of engineering quality.
            </p>
            <p className="leading-[1.75] text-ink-muted">
              My portfolio projects show that approach in practice. MedLattice applies it to
              source provenance, reviewed exceptions and bounded interoperability in a full-stack
              healthcare application. MedCode Assurance Lab applies it to controlled execution,
              independent evaluation rules and immutable evidence when reviewing AI-assisted
              code changes. VECTORA applies it to public-health data sources, geographic
              coverage and comparability inside a full-stack web application.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="principles-heading" className="text-section-title text-ink">
            What I look for in a system
          </h2>
          <p className="mt-4 max-w-2xl text-body-lg text-ink-muted">
            These six principles guide how I design and evaluate software. Select a card to read
            how I apply the principle, how I assess it and the work that illustrates it.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <PrincipleCard key={principle.anchor} principle={principle} />
            ))}
          </ul>
          <p className="mt-10">
            <Link
              href="/principles/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              Read my engineering principles
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
