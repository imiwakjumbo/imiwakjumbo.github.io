import { site } from "@/content/site";

type ContactLinkItem = {
  label: string;
  detail: string;
  href: string;
  external: boolean;
  hint: string;
};

export function ContactLinks() {
  const items: ContactLinkItem[] = [
    {
      label: "Email",
      detail: site.email,
      href: `mailto:${site.email}`,
      external: false,
      hint: "For professional enquiries and collaboration.",
    },
    {
      label: "LinkedIn",
      detail: "linkedin.com/in/imiwak-jumbo",
      href: site.social.linkedin,
      external: true,
      hint: "Professional profile and work history.",
    },
    {
      label: "GitHub",
      detail: "github.com/imiwakjumbo",
      href: site.social.github,
      external: true,
      hint: "Source code and engineering projects.",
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
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.hint}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
