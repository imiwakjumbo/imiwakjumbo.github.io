import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { PrincipleCard } from "@/components/about/PrincipleCard";
import { aboutPortrait } from "@/content/assets";
import { profile } from "@/content/profile";
import { principles } from "@/content/principles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "I build backend systems, data pipelines and AI evaluation tools where correctness matters. Healthcare is where I put that discipline to work.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <BackLink label="Back to Home" href="/" />

      <PageHero
        eyebrow="About"
        title={profile.aboutHeading}
        description={profile.aboutIntro}
      />

      <section aria-label="Professional biography">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <PortraitFrame asset={aboutPortrait} accent="gold" />
          </div>
          <div className="max-w-2xl space-y-5 text-ink-muted">
            <p className="leading-[1.75]">{profile.aboutParagraph}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="approach-heading" className="text-section-title text-ink">
            How I approach engineering
          </h2>
          <div className="mt-6 max-w-3xl space-y-4">
            <p className="leading-[1.75] text-ink-muted">
              I begin with the problem and the constraints before choosing a framework. I look
              for clear input contracts, explicit data-quality rules, reliable persistence,
              understandable APIs and tests that can distinguish valid behavior from a
              plausible but incorrect result. I also care about the limits of a system. For
              healthcare software, an accurate statement of unsupported data, unavailable
              features or unvalidated outputs is part of engineering quality.
            </p>
            <p className="leading-[1.75] text-ink-muted">
              My work across healthcare data systems and AI evaluation has reinforced that
              approach. With MedLattice I focus on source provenance, reviewed exceptions and
              bounded interoperability. With MedCode Assurance Lab I focus on controlled
              execution, independent evaluation rules and immutable evidence. VECTORA extends
              the same thinking to public-health data sources, geographic coverage,
              comparability and conditional forecasting, with its engineering evidence
              currently documented from a local development environment.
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
            These six principles guide how I evaluate a software system. Select a card to read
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
