import type { ProjectStatusKind } from "@/content/projects";

const styles: Record<ProjectStatusKind, { badge: string; dot: string }> = {
  "public-source": {
    badge: "border-gold-warm/60 text-gold-light",
    dot: "bg-gold-light",
  },
  "restricted-source": {
    badge: "border-[rgba(180,224,205,0.45)] text-ink",
    dot: "bg-[#7FBF9E]",
  },
  "in-progress": {
    badge: "border-rose/60 text-rose-heading",
    dot: "bg-rose",
  },
};

export function StatusBadge({ kind, label }: { kind: ProjectStatusKind; label: string }) {
  const style = styles[kind];
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border bg-surface px-3 py-1 text-caption font-medium ${style.badge}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${style.dot}`} />
      {label}
    </p>
  );
}
