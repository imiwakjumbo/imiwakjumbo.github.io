import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCta } from "@/components/home/ContactCta";
import { aboutPortrait } from "@/content/assets";
import { profile } from "@/content/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Professional profile of Imiwak Jumbo: healthcare software engineering, clinical data systems, AI evaluation and the path from microbiology to computer engineering.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Engineering reliable healthcare software"
        description="A healthcare software engineer working across clinical data systems, backend engineering and AI evaluation, with a career built inside health data."
      />

      <section aria-label="Professional biography">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <PortraitFrame asset={aboutPortrait} accent="gold" />
          </div>
          <div className="max-w-2xl space-y-5 text-ink-muted">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="leading-[1.75]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-interests-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <SectionHeading
            id="about-interests-heading"
            eyebrow="Engineering interests"
            title="What I look for in a system"
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Data quality first",
                detail: "Validation rules, provenance and audit trails before dashboards.",
              },
              {
                title: "Interoperability with limits",
                detail: "Bounded, well-documented exchange subsets rather than vague standards claims.",
              },
              {
                title: "Evidence over assertion",
                detail: "Deterministic tests and recorded evidence for every behaviour that matters.",
              },
              {
                title: "Security at the server",
                detail: "Server-side authorisation, hashed sessions and least privilege by default.",
              },
              {
                title: "Reproducibility",
                detail: "Seeded fixtures and stable environments so results can be re-run, not re-told.",
              },
              {
                title: "Honest AI evaluation",
                detail: "Benchmarks and failure analysis that measure what clinical AI actually does.",
              },
            ].map((interest) => (
              <li
                key={interest.title}
                className="card-hover rounded-xl border border-line bg-surface p-5"
              >
                <h3 className="font-display text-lg font-semibold text-ink">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {interest.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <Link
              href="/skills/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              See the full expertise breakdown
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
