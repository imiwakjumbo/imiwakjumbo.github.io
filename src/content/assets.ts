/**
 * Visual asset registry.
 *
 * The files below are owner-approved images, copied byte-for-byte into
 * public/images. The verification suite checks that every deployed image
 * file still hashes to an approved source asset, so supplied artwork cannot
 * be swapped or retouched accidentally.
 *
 * Portrait roles (owner decision, 2026-12-31 follow-up): the formal studio
 * portrait is the homepage hero image; the office photograph is retained in
 * the repository but is no longer displayed on the site.
 */

export type PortraitAsset = {
  file: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectAsset = {
  file: string;
  alt: string;
  width: number;
  height: number;
  /** How the asset is presented, so it is never mistaken for a product screenshot. */
  caption: string;
};

const studioPortrait: PortraitAsset = {
  file: "/images/portraits/imiwak-portrait.jpeg",
  alt: "Imiwak Jumbo with arms crossed, wearing a fuchsia blazer over a pale pink top, framed from the waist up against a dark charcoal studio background.",
  width: 1122,
  height: 1402,
};

/** Homepage hero portrait (the approved formal studio photograph). */
export const heroPortrait: PortraitAsset = studioPortrait;

/** About section portrait. */
export const aboutPortrait: PortraitAsset = studioPortrait;

/**
 * Retained in the repository for future use, currently not displayed.
 * Sourced from the approved office photograph.
 */
export const officePortrait: PortraitAsset = {
  file: "/images/portraits/imiwak-office.jpeg",
  alt: "Imiwak Jumbo in a fuchsia pantsuit at a wooden office desk, hands resting on the desktop, with a bright window, brown curtains and pink flowers behind her.",
  width: 1122,
  height: 1402,
};

export const projectAssets = {
  medlattice: {
    file: "/images/projects/medlattice-logo.png",
    alt: "MedLattice logo: a blue and teal medical cross with a heartbeat pulse line beside the MedLattice wordmark in a blue-to-teal gradient on a white background.",
    width: 2048,
    height: 682,
    caption: "Approved MedLattice brand logo.",
  },
  medcode: {
    file: "/images/projects/medcode-assurance-lab-banner.png",
    alt: "MedCode Assurance Lab banner on a dark navy background, with a teal shield mark, the project title, the tagline Healthcare AI Coding Evaluation and Assurance, and the phrases Independent Oracles, Reproducible Evidence and Secure by Design.",
    width: 2048,
    height: 682,
    caption: "Approved MedCode Assurance Lab brand banner.",
  },
  vectoraBanner: {
    file: "/images/projects/vectora-banner.png",
    alt: "VECTORA banner on a deep blue gradient with sweeping light waves, a silver VECTORA wordmark whose V holds a rising bar chart encircled by an orbit of spheres, and the tagline Engineering Intelligence from Health Data.",
    width: 2048,
    height: 682,
    caption: "Approved VECTORA brand banner.",
  },
  vectoraLogo: {
    file: "/images/projects/vectora-logo.png",
    alt: "VECTORA logo: a metallic silver VECTORA wordmark with a rising bar chart inside the V, a magnifying glass styled O and light wave accents on a deep navy background, with the tagline Engineering Intelligence from Health Data.",
    width: 1254,
    height: 1254,
    caption: "Approved VECTORA brand logo.",
  },
} satisfies Record<string, ProjectAsset>;
