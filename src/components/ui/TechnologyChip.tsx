import Link from "next/link";

type TechnologyChipProps = {
  label: string;
  variant?: "default" | "outline" | "gold";
  /**
   * When provided the keycap becomes a real link to that destination, so the
   * badge opens the exact corresponding skill subsection. Keycap appearance,
   * hover lift and reduced-motion behavior are preserved. Omitted for
   * noninteractive labels.
   */
  href?: string;
};

const variantClasses: Record<NonNullable<TechnologyChipProps["variant"]>, string> = {
  default: "",
  outline: "tech-chip--outline",
  gold: "tech-chip--gold",
};

/**
 * Raised key-cap technology badge.
 *
 * Informational unless an href is provided: a plain span adds no keyboard
 * tab stops, while a linked chip keeps the keycap appearance with real link
 * semantics and a clear focus state. The list-item wrapper is owned by the
 * calling site, which keeps the original nested-list-item accessibility fix
 * intact.
 */
export function TechnologyChip({ label, variant = "default", href }: TechnologyChipProps) {
  const className = `tech-chip ${variantClasses[variant]}${href ? " tech-chip--link" : ""}`;

  if (!href) {
    return <span className={className}>{label}</span>;
  }

  return (
    <Link href={href} className={className} title="Read skill explanation">
      {label}
    </Link>
  );
}
