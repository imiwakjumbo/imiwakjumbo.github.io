import type { PublicationPlaceholder as PlaceholderData } from "@/content/publications";

/**
 * Deliberately nonclickable placeholders. No href, no fabricated URL, no
 * pointer affordance: the values do not exist yet and the markup says so.
 */
export function PublicationPlaceholder({ entry }: { entry: PlaceholderData }) {
  return (
    <li className="rounded-xl border border-dashed border-line bg-surface/60 p-5 md:p-6">
      <p className="font-display text-lg font-semibold text-ink-muted">{entry.title}</p>
      <p className="mt-1 text-sm text-ink-muted">{entry.meta}</p>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-caption text-ink-muted">
        {entry.link}
      </p>
    </li>
  );
}
