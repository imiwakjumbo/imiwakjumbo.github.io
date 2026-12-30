import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ExpertiseCard } from "@/components/ui/ExpertiseCard";
import { ContactCta } from "@/components/home/ContactCta";
import { skills } from "@/content/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Expertise",
  description:
    "Technical expertise of Imiwak Jumbo: Python and TypeScript engineering, FastAPI APIs, PostgreSQL, healthcare interoperability, data analytics and AI evaluation.",
  path: "/skills/",
});

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Technical expertise"
        description="Capabilities grouped by function and sourced from verified work. Developing skills are labelled as developing, and infrastructure experience is stated at the level recorded in the CV."
      />

      <section aria-label="Expertise categories">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <ul className="grid gap-6 md:grid-cols-2">
            {skills.map((category) => (
              <li key={category.id}>
                <ExpertiseCard category={category} headingLevel="h2" />
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-xl border border-line bg-section/70 p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              How to read this page
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              Gold-outlined chips such as HL7 v2 and SMART on FHIR are developing
              competencies, not established specialties. Infrastructure items are
              listed at the competency level stated in the CV: Kubernetes is recorded
              as fundamentals. Nothing on this page upgrades a skill beyond what
              verified work supports.
            </p>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
