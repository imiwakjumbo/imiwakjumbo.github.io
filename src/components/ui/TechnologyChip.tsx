type TechnologyChipProps = {
  label: string;
  variant?: "default" | "outline" | "gold";
};

const variants: Record<NonNullable<TechnologyChipProps["variant"]>, string> = {
  default: "border-line/80 bg-surface text-ink-muted",
  outline: "border-line/80 bg-transparent text-ink-muted",
  gold: "border-gold-warm/60 bg-transparent text-gold-light",
};

export function TechnologyChip({ label, variant = "default" }: TechnologyChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-caption font-medium ${variants[variant]}`}
    >
      {label}
    </span>
  );
}
