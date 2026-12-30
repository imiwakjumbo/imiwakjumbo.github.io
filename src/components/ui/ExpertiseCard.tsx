import { TechnologyChip } from "@/components/ui/TechnologyChip";
import type { SkillCategory } from "@/content/skills";

type ExpertiseCardProps = {
  category: SkillCategory;
  /** Cap the rendered chips, mainly for the homepage preview. */
  limit?: number;
};

export function ExpertiseCard({ category, limit }: ExpertiseCardProps) {
  const items = limit ? category.items.slice(0, limit) : category.items;
  const overflow = limit ? category.items.length - items.length : 0;

  return (
    <article className="card-hover flex h-full flex-col rounded-xl border border-line bg-surface p-6">
      <h3 className="font-display text-xl font-semibold text-ink">{category.title}</h3>
      <div aria-hidden="true" className="gold-rule mt-3 h-px w-10" />
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{category.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.name}>
            <TechnologyChip
              label={item.qualifier ? `${item.name} (${item.qualifier})` : item.name}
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
    </article>
  );
}
