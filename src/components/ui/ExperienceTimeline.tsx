import type { ExperienceRole } from "@/content/experience";

type ExperienceTimelineProps = {
  roles: ExperienceRole[];
  /** True for the compact homepage snapshot. */
  compact?: boolean;
};

export function ExperienceTimeline({ roles, compact = false }: ExperienceTimelineProps) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-6 md:pl-8">
      {roles.map((role, index) => (
        <li key={`${role.employer}-${role.sortKey}`} className="relative">
          <span
            aria-hidden="true"
            className={`absolute -left-[calc(1.5rem+5px)] top-[7px] h-[11px] w-[11px] rounded-full border-2 md:-left-[calc(2rem+5px)] ${
              index === 0 ? "border-rose bg-rose/30" : "border-line bg-surface-raised"
            }`}
          />
          <article>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-lg font-semibold text-ink md:text-xl">
                {role.role}
              </h3>
              <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                <time>{role.start}</time>
                <span aria-hidden="true"> - </span>
                {role.end === "Present" ? <span>Present</span> : <time>{role.end}</time>}
              </p>
            </div>
            <p className="mt-1 text-sm font-medium text-rose-heading">
              {role.employer}
              <span className="text-ink-muted"> | {role.context}</span>
            </p>
            {compact ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {role.bullets[0]}
              </p>
            ) : (
              <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 marker:text-rose">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm leading-relaxed text-ink-muted">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
