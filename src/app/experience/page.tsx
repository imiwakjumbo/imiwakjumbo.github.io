import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience, experiencePage } from "@/content/experience";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description: experiencePage.introduction,
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <>
      <BackLink label={experiencePage.backLabel} href="/" />

      <PageHero
        eyebrow="Experience"
        title={experiencePage.h1}
        description={experiencePage.introduction}
      />

      <section aria-label="Career timeline">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <ExperienceTimeline roles={experience} headingLevel="h2" />
        </div>
      </section>
    </>
  );
}
