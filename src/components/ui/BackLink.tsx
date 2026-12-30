import Link from "next/link";

/** Back navigation link shared by the reading pages. */
export function BackLink({ label, href }: { label: string; href: string }) {
  return (
    <nav aria-label="Back navigation" className="mx-auto w-full max-w-[1200px] px-5 pt-6 md:px-8">
      <Link
        href={href}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
      >
        <span aria-hidden="true">&larr;</span>
        {label}
      </Link>
    </nav>
  );
}
