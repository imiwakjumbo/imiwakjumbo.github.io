import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CredentialList } from "@/components/ui/CredentialList";
import { ContactCta } from "@/components/home/ContactCta";
import { certifications, education } from "@/content/education";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Education and Certifications",
  description:
    "Education and certifications of Imiwak Jumbo: M.Sc. Computer Engineering at Essex, PGD Bioinformatics, B.Sc. Microbiology and four professional certificates.",
  path: "/education/",
});

export default function EducationPage() {
  return (
    <>
      <PageHero
        eyebrow="Education and certifications"
        title="Academic awards and professional certifications"
        description="Degrees and certifications preserved exactly from the CV, including institutions, providers and dates."
      />

      <section aria-labelledby="education-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <SectionHeading id="education-heading" eyebrow="Education" title="Academic awards" />
          <div className="mt-8">
            <CredentialList entries={education} kind="education" />
          </div>
        </div>
      </section>

      <section aria-labelledby="certifications-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <SectionHeading
            id="certifications-heading"
            eyebrow="Certifications"
            title="Professional certifications"
          />
          <div className="mt-8">
            <CredentialList entries={certifications} kind="certification" />
          </div>
          <p className="mt-8 max-w-3xl text-caption leading-relaxed text-ink-muted">
            These entries are transcribed from the CV. No external credential
            verification badges or links are shown, because none have been supplied
            and confirmed for publication.
          </p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
