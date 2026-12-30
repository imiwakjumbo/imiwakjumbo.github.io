type PageHeroProps = {
  /** Optional eyebrow label, omitted when it would repeat the page title. */
  eyebrow?: string;
  title: string;
  description: string;
};

/** Standard opening block for inner pages. */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-section/60">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-14 md:px-8 md:pb-14 md:pt-20 lg:pt-24">
        {eyebrow ? (
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
            {eyebrow}
          </p>
        ) : null}
        <h1 className={`${eyebrow ? "mt-3 " : ""}text-page-title text-ink`}>{title}</h1>
        <div aria-hidden="true" className="gold-rule mt-5 h-[2px] w-16 rounded-full" />
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">{description}</p>
      </div>
    </section>
  );
}
