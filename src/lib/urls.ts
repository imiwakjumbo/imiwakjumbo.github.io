export const SITE_URL = "https://imiwakjumbo.github.io";

/** Build an absolute URL for a root-relative path, canonical or social use. */
export function absoluteUrl(path: string): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalised === "/" ? "" : normalised}`;
}

export const externalLinks = {
  githubProfile: "https://github.com/imiwakjumbo",
  linkedinProfile: "https://www.linkedin.com/in/imiwak-jumbo",
  medlatticeRepository: "https://github.com/imiwakjumbo/medlattice-data-platform",
  medcodeRepository: "https://github.com/imiwakjumbo/medcode-assurance-lab",
  /** Not publicly accessible at the time of writing; stored for later activation. */
  vectoraRepository: "https://github.com/imiwakjumbo/vectora-health-analytics",
} as const;
