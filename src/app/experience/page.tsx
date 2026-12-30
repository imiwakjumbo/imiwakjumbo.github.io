import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { ContactCta } from "@/components/home/ContactCta";
import { experience } from "@/content/experience";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description:
    "Professional experience of Imiwak Jumbo: six software engineering and healthcare data roles, from EHR data work at Helium Health to Atlanai.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Professional experience"
        description="A progression through backend engineering, healthcare data systems and clinical AI evaluation. Role titles, employers and dates are preserved exactly from the CV."
      />

      <section aria-label="Career timeline">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <ExperienceTimeline roles={experience} headingLevel="h2" />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
