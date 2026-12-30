import type { CertificationEntry, EducationEntry } from "@/content/education";

export function CredentialList({
  entries,
  kind,
}: {
  entries: EducationEntry[] | CertificationEntry[];
  kind: "education" | "certification";
}) {
  return (
    <ol className="space-y-4">
      {entries.map((entry) => {
        const isEducation = kind === "education";
        const title = isEducation
          ? (entry as EducationEntry).award
          : (entry as CertificationEntry).title;
        const subtitle = isEducation
          ? `${(entry as EducationEntry).institution}, ${(entry as EducationEntry).location}`
          : (entry as CertificationEntry).provider;
        return (
          <li
            key={`${title}-${entry.sortKey}`}
            className="card-hover rounded-xl border border-line bg-surface p-5 md:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                <time>{entry.start}</time>
                <span aria-hidden="true"> - </span>
                <time>{entry.end}</time>
              </p>
            </div>
            <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
          </li>
        );
      })}
    </ol>
  );
}
