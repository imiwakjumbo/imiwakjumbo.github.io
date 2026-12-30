import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Imiwak Jumbo: email, LinkedIn and GitHub. Based in Colchester, United Kingdom and working across software engineering and healthcare technology.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <BackLink label="Back to Home" href="/" />

      <PageHero
        title="Contact"
        description="I welcome conversations about software engineering, full-stack development, healthcare data systems and AI evaluation. If you would like to discuss a project, a technical role or a collaboration, email is the best place to start."
      />

      <section aria-label="Contact channels">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <p className="text-caption font-semibold uppercase tracking-[0.14em] text-gold-light">
            Colchester, United Kingdom
          </p>
          <div className="mt-6">
            <ContactLinks />
          </div>

          <div className="mt-10 max-w-3xl rounded-xl border border-line bg-surface p-6">
            <h2 className="font-display text-lg font-semibold text-ink">Privacy</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              I share professional contact channels here. My telephone number is not
              published on this website.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
