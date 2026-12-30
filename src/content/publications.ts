export type PublicationPlaceholder = {
  title: string;
  meta: string;
  link: string;
};

/**
 * Honest placeholders. No publication titles, identifiers, dates or links are
 * invented. Rows stay out of structured data and the sitemap until real
 * information is supplied by the owner.
 */
export const publicationPlaceholders: PublicationPlaceholder[] = [
  { title: "Publication title", meta: "Publication date and version", link: "Publication link" },
];

export const orcidPlaceholder = "ORCID to be added";

export const publicationsNote =
  "Research summaries and technical publications will be listed here once they are published and confirmed. Titles, dates, versions and links are withheld until accurate values are available, and the ORCID identifier will be added when it is supplied.";
