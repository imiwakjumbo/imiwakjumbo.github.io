import type { EvidenceEntry } from "@/content/projects";

type EvidencePanelProps = {
  heading: string;
  summary: string;
  items: EvidenceEntry[];
  qualifier: string;
};

/**
 * Evidence panel on a dark navy-green gradient. Test figures are always
 * accompanied by their qualifier so evidence is never presented as a fresh
 * or unqualified claim. Text tones keep AA contrast across the gradient.
 */
export function EvidencePanel({ heading, summary, items, qualifier }: EvidencePanelProps) {
  return (
    <aside className="evidence-panel rounded-xl p-6 md:p-8">
      <h3 className="font-display text-xl font-semibold text-ink">{heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{summary}</p>
      <dl className="mt-5 space-y-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="border-t border-[rgba(180,224,205,0.16)] pt-4 first:border-t-0 first:pt-0"
          >
            <dt className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
              {item.label}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-ink">{item.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 rounded-lg border border-[rgba(180,224,205,0.16)] bg-black/20 p-4 text-caption leading-relaxed text-ink">
        {qualifier}
      </p>
    </aside>
  );
}
