import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/urls";
import { site } from "@/content/site";

type PageMetadataInput = {
  /** Page-specific title without the site suffix. */
  title: string;
  description: string;
  /** Root-relative path with a trailing slash, for example "/about/". */
  path: string;
};

/** Per-page title, description, canonical URL and social metadata. */
export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: canonical,
      siteName: site.name,
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: absoluteUrl("/images/portraits/imiwak-portrait.jpeg"),
          width: 1122,
          height: 1402,
          alt: "Imiwak Jumbo in a fuchsia blazer against a charcoal studio background.",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${title} | ${site.name}`,
      description,
    },
  };
}
