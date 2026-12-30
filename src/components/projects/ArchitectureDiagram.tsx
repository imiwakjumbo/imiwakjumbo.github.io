import type { Project } from "@/content/projects";

/**
 * CSS-only component map. Rendered as an ordered list of stages with a
 * connecting rail, and always labelled as an illustration rather than a
 * screenshot of running software.
 */
export function ArchitectureDiagram({ architecture }: { architecture: Project["caseStudy"]["architecture"] }) {
  return (
    <figure className="rounded-xl border border-line bg-section/60 p-6 md:p-8">
      <ol className="space-y-0">
        {architecture.stages.map((stage, index) => {
          const isLast = index === architecture.stages.length - 1;
          return (
            <li key={stage.title} className="relative flex gap-4 pb-6 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-warm/60 bg-surface font-sans text-sm font-semibold text-gold-light">
                  {index + 1}
                </span>
                {!isLast ? (
                  <span aria-hidden="true" className="mt-1 w-[2px] flex-1 rounded bg-[#5A7A85]" />
                ) : null}
              </div>
              <div className={isLast ? "" : "pb-2"}>
                <h3 className="font-sans text-sm font-semibold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{stage.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-4 border-t border-line/60 pt-4 text-caption text-ink-muted">
        {architecture.illustrationNote}
      </figcaption>
    </figure>
  );
}
