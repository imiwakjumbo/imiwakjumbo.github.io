import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { CredentialList } from "@/components/ui/CredentialList";
import { certifications, education, educationPage } from "@/content/education";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Education",
  description: educationPage.introduction,
  path: "/education/",
});

export default function EducationPage() {
  return (
    <>
      <BackLink label={educationPage.backLabel} href="/" />

      <PageHero
        title={educationPage.h1}
        description={educationPage.introduction}
      />

      <section aria-label="Qualifications">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <CredentialList entries={education} kind="education" headingLevel="h2" />
        </div>
      </section>

      <section aria-labelledby="certifications-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="certifications-heading" className="text-section-title text-ink">
            {educationPage.certificationsHeading}
          </h2>
          <div className="mt-8">
            <CredentialList entries={certifications} kind="certification" />
          </div>
        </div>
      </section>
    </>
  );
}
