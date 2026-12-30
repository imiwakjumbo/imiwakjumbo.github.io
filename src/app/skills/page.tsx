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
            {skills.map((category) => (
              <li key={category.id}>
                <ExpertiseCard category={category} headingLevel="h3" />
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-xl border border-line bg-section/70 p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              How to read this page
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              {skillsLanding.statusNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
