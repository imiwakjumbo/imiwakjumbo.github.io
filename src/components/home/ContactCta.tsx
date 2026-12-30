import { site } from "@/content/site";

/** Compact closing call to action shared across pages. */
export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading">
      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-4 md:px-8 md:pb-24">
        <div className="rounded-2xl border border-line bg-section/70 p-8 text-center md:p-12">
          <h2 id="contact-cta-heading" className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Working on healthcare software, data quality or AI evaluation?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-muted">
            I am open to conversations about healthcare technology engineering,
            clinical data systems and reliable software assurance.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex rounded-md bg-rose-action px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-rose"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
