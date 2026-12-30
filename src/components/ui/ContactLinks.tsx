import { site } from "@/content/site";

type ContactLinkItem = {
  label: string;
  detail: string;
  href: string;
  external: boolean;
};

/** Contact channel cards. Labels are transcribed verbatim from the copy master. */
export function ContactLinks() {
  const items: ContactLinkItem[] = [
    {
      label: "Email me",
      detail: site.email,
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      label: "Explore my GitHub",
      detail: "github.com/imiwakjumbo",
      href: site.social.github,
      external: true,
    },
    {
      label: "Connect on LinkedIn",
      detail: "linkedin.com/in/imiwak-jumbo",
      href: site.social.linkedin,
      external: true,
    },
  ];

  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.label} className="min-w-0">
          <a
            href={item.href}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="card-hover flex h-full flex-col rounded-xl border border-line bg-surface p-6"
          >
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
              {item.label}
            </p>
            <p className="mt-2 font-display text-lg font-semibold break-words text-ink">
              {item.detail}
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
