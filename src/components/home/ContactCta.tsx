import { profile } from "@/content/profile";
import { site } from "@/content/site";

/** Home contact preview, copy transcribed verbatim from the copy master. */
export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading" className="bg-section/60">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="rounded-2xl border border-line bg-section/70 p-8 text-center md:p-12">
          <h2 id="contact-cta-heading" className="font-display text-2xl font-semibold text-ink md:text-3xl">
            {profile.home.contactHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-muted">
            {profile.home.contactBody}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-rose-action px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-rose"
          >
            {profile.home.contactCta}
          </a>
        </div>
      </div>
    </section>
  );
}
