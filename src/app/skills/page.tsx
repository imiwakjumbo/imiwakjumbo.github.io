import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { ExpertiseCard } from "@/components/ui/ExpertiseCard";
import { skills, skillsLanding } from "@/content/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Technical expertise",
  description: skillsLanding.introduction,
  path: "/skills/",
});

export default function SkillsPage() {
  const primaryCategories = skills.filter((category) => category.group === "primary");
  const supportingCategories = skills.filter((category) => category.group === "supporting");

  return (
    <>
      <BackLink label="Back to Home" href="/" />

      <PageHero
        eyebrow="Expertise"
        title={skillsLanding.h1}
        description={skillsLanding.introduction}
      />

      <section aria-labelledby="categories-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="categories-heading" className="text-section-title text-ink">
            {skillsLanding.sectionHeading}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {primaryCategories.map((category) => (
              <li key={category.id}>
                <ExpertiseCard category={category} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="supporting-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="supporting-heading" className="text-section-title text-ink">
            {skillsLanding.supportingHeading}
          </h2>
          <p className="mt-4 max-w-3xl text-body-lg text-ink-muted">
            {skillsLanding.supportingNote}
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {supportingCategories.map((category) => (
              <li key={category.id}>
                <ExpertiseCard category={category} headingLevel="h3" />
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-xl border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-semibold text-ink">How to read this page</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              {skillsLanding.statusNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
