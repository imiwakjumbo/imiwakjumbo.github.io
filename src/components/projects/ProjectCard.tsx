import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { projectAssets } from "@/content/assets";
import type { Project } from "@/content/projects";

type ProjectCardVisualProps = {
  project: Project;
};

function ProjectCardVisual({ project }: ProjectCardVisualProps) {
  // All three approved artworks share a 3:1 natural aspect ratio (the
  // VECTORA file is named 16x9 but its actual dimensions are 2048x682), so a
  // proportional 3:1 media band shows each one complete, without stretching,
  // cropping or empty bands. VECTORA's wordmark and tagline stay fully
  // visible.
  const common = "aspect-[3/1] w-full";

  if (project.slug === "medlattice") {
    const asset = projectAssets.medlattice;
    return (
      <div className={`${common} relative overflow-hidden rounded-t-xl bg-white`}>
        <Image
          src={asset.file}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 360px"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    );
  }

  const asset =
    project.slug === "medcode-assurance-lab"
      ? projectAssets.medcode
      : projectAssets.vectoraBanner;
  return (
    <Image
      src={asset.file}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 360px"
      className={`${common} rounded-t-xl object-cover`}
    />
  );
}

export function ProjectCard({
  project,
  headingLevel = "h3",
  ctaLabel,
}: {
  project: Project;
  /**
   * Heading level: h2 on the projects page where cards are top-level
   * sections, h3 on the homepage under the section heading.
   */
  headingLevel?: "h2" | "h3";
  /** Card call to action. Defaults to the project-specific listing label. */
  ctaLabel?: string;
}) {
  const CardHeading = headingLevel;

  return (
    <article className="card-hover relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <ProjectCardVisual project={project} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          <StatusBadge kind={project.status.kind} label={project.status.short} />
        </div>
        <CardHeading className="mt-3 font-display text-2xl font-semibold text-ink">
          {project.name}
        </CardHeading>
        <p className="mt-1 text-sm font-medium text-rose-heading">{project.descriptor}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.cardBody}</p>
        {/*
          The whole card opens the case study through this stretched link;
          the card contains no other interactive elements, so nothing is
          nested or hijacked.
        */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <Link
            href={`/projects/${project.slug}/`}
            className="after:absolute after:inset-0 after:content-[''] rounded-md bg-rose-action px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose"
          >
            {ctaLabel ?? project.cardCta}
          </Link>
        </div>
      </div>
    </article>
  );
}
