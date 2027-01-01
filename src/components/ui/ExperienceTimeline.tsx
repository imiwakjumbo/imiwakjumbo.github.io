import Link from "next/link";
import type { ExperienceRole } from "@/content/experience";

type ExperienceTimelineProps = {
  roles: ExperienceRole[];
  /**
   * Heading level for role titles: h2 on the full experience page (roles are
   * top-level sections under the page h1), h3 when nested under a section
   * heading such as the homepage experience preview.
   */
  headingLevel?: "h2" | "h3";
  /** Maximum number of responsibility bullets shown per role. */
  bulletLimit?: number;
};

export function ExperienceTimeline({
  roles,
  headingLevel = "h3",
  bulletLimit,
}: ExperienceTimelineProps) {
  const RoleHeading = headingLevel;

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
              <RoleHeading className="font-display text-lg font-semibold text-ink md:text-xl">
                {role.role}
              </RoleHeading>
              <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                <time>{role.start}</time>
                <span aria-hidden="true"> to </span>
                {role.end === "Present" ? <span>Present</span> : <time>{role.end}</time>}
              </p>
            </div>
            <p className="mt-1 text-sm font-medium text-rose-heading">
              {role.employerUrl ? (
                <a
                  href={role.employerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-rose/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
                >
                  {role.employer}
                </a>
              ) : (
                role.employer
              )}
              <span className="text-ink-muted"> | {role.context}</span>
            </p>
            <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted marker:text-rose">
              {(bulletLimit ? role.bullets.slice(0, bulletLimit) : role.bullets).map(
                (bullet, bulletIndex) => (
                  <li key={`${role.sortKey}-${bulletIndex}`} className="pl-1">
                    {bullet}
                  </li>
                ),
              )}
            </ul>
            <p className="mt-3">
              <span className="text-caption font-semibold uppercase tracking-wide text-gold-light">
                Related:{" "}
              </span>
              {role.related.map((link, linkIndex) => (
                <span key={link.href}>
                  {linkIndex > 0 ? <span aria-hidden="true"> · </span> : null}
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted underline decoration-rose/50 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </span>
              ))}
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}
