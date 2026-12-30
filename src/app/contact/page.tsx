import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Imiwak Jumbo: email, LinkedIn and GitHub. Based in Colchester, United Kingdom and working across healthcare technology and data analytics.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        description="The fastest way to reach me is email. LinkedIn and GitHub are the best places to follow the engineering work."
      />

      <section aria-label="Contact channels">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="rounded-2xl border border-line bg-section/70 p-8 text-center md:p-12">
            <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
              Let us talk about healthcare engineering
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-ink-muted">
              Healthcare software, clinical data quality, interoperability, analytics
              or AI evaluation: if it involves trustworthy health data, I am
              interested.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex rounded-md bg-rose-action px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-rose"
            >
              Contact Me
            </a>
            <p className="mt-4 text-sm text-ink-muted">
              Based in {site.location}
            </p>
          </div>

          <div className="mt-10">
            <ContactLinks />
          </div>

          <div className="mt-10 max-w-3xl rounded-xl border border-line bg-surface p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              Privacy notes
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>
                This site does not publish a telephone number, and no CV download is
                offered until the owner explicitly approves one.
              </li>
              <li>
                This site runs without analytics, tracking pixels or cookies.
              </li>
              <li>
                External links to GitHub and LinkedIn open in a new tab and carry
                standard security attributes (noopener and noreferrer).
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
