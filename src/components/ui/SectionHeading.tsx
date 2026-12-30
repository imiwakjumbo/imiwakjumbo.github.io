import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  /** Narrower alignment for page hero sections. */
  as?: "h1" | "h2";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
          {eyebrow}
        </p>
      ) : null}
      <Tag id={id} className="mt-2 text-section-title text-ink">
        {title}
      </Tag>
      <div aria-hidden="true" className="gold-rule mt-4 h-[2px] w-16 rounded-full" />
      {description ? (
        <div className="mt-4 text-body-lg text-ink-muted">{description}</div>
      ) : null}
    </div>
  );
}
