import Link from "next/link";
import type { Principle } from "@/content/principles";

/**
 * Principle preview card on the About page. The whole card is a real link to
 * the anchored principle section on /principles/, with a clear focus state.
 */
export function PrincipleCard({ principle }: { principle: Principle }) {
  return (
    <li>
      <Link
        href={`/principles/#${principle.anchor}`}
        className="card-hover flex h-full flex-col rounded-xl border border-line bg-surface p-5"
      >
        <h3 className="font-display text-lg font-semibold text-ink">{principle.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{principle.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-heading">
          Read the principle
          <span aria-hidden="true">&rarr;</span>
        </span>
      </Link>
    </li>
  );
}
