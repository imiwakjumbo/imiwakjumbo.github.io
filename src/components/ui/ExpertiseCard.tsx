import Link from "next/link";
import { TechnologyChip } from "@/components/ui/TechnologyChip";
import { skillHref } from "@/content/skills";
import type { SkillCategory } from "@/content/skills";

type ExpertiseCardProps = {
  category: SkillCategory;
  /** Cap the rendered chips, mainly for the homepage preview. */
  limit?: number;
  /**
   * Heading level: h2 on the skills page where cards are top-level sections,
   * h3 on the homepage where they sit under a section heading.
   */
  headingLevel?: "h2" | "h3";
};

export function ExpertiseCard({
  category,
  limit,
  headingLevel = "h3",
}: ExpertiseCardProps) {
  const items = limit ? category.items.slice(0, limit) : category.items;
  const overflow = limit ? category.items.length - items.length : 0;
  const CardHeading = headingLevel;

  return (
    <article className="card-hover relative flex h-full flex-col rounded-xl border border-line bg-surface p-6">
      <CardHeading className="font-display text-xl font-semibold text-ink">
        {category.title}
      </CardHeading>
      <div aria-hidden="true" className="gold-rule mt-3 h-px w-10" />
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{category.summary}</p>
      {/*
        Skill badges sit above the stretched link below, so their own
        navigation takes precedence over the whole-card destination and no
        anchor is ever nested inside another anchor.
      */}
      <ul className="relative z-10 mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.name}>
            <TechnologyChip
              label={item.name}
              href={skillHref(item.name)}
              variant={item.level === "developing" ? "gold" : "default"}
            />
          </li>
        ))}
        {overflow > 0 ? (
          <li className="inline-flex items-center rounded-full border border-line/80 px-3 py-1 text-caption font-medium text-ink-muted">
            +{overflow} more
          </li>
        ) : null}
      </ul>
      <p className="mt-auto pt-5">
        <Link
          href={`/skills/${category.id}/`}
          className="after:absolute after:inset-0 after:content-[''] inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rose-heading underline decoration-rose/50 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
        >
          {category.readMore}
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </p>
    </article>
  );
}
