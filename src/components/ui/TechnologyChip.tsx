type TechnologyChipProps = {
  label: string;
  variant?: "default" | "outline" | "gold";
};

const variantClasses: Record<NonNullable<TechnologyChipProps["variant"]>, string> = {
  default: "",
  outline: "tech-chip--outline",
  gold: "tech-chip--gold",
};

/**
 * Raised key-cap technology badge.
 *
 * Informational only: rendered as a span, never a link or button, so it adds
 * no keyboard tab stops. The list-item wrapper is owned by the calling site,
 * which keeps the original nested-list-item accessibility fix intact.
 */
export function TechnologyChip({ label, variant = "default" }: TechnologyChipProps) {
  return <span className={`tech-chip ${variantClasses[variant]}`}>{label}</span>;
}
