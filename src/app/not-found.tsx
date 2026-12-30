import Link from "next/link";
import { primaryNav } from "@/content/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-24 md:px-8 md:py-32">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
        Error 404
      </p>
      <h1 className="mt-3 text-page-title text-ink">Page not found</h1>
      <div aria-hidden="true" className="gold-rule mt-5 h-[2px] w-16 rounded-full" />
      <p className="mt-5 max-w-xl text-ink-muted">
        The page you are looking for does not exist or may have moved. Use the
        links below to get back on track.
      </p>
      <ul className="mt-8 flex flex-wrap gap-3">
        <li>
          <Link
            href="/"
            className="rounded-md bg-rose-action px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose"
          >
            Back to home
          </Link>
        </li>
        {primaryNav.slice(0, 4).map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-rose"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
