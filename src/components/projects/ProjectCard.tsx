import Image from "next/image";
import Link from "next/link";
import { TechnologyChip } from "@/components/ui/TechnologyChip";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { projectAssets } from "@/content/assets";
import type { Project } from "@/content/projects";

type ProjectCardVisualProps = {
  project: Project;
};

function ProjectCardVisual({ project }: ProjectCardVisualProps) {
  // MedLattice and MedCode artwork is 3:1, so the 3:1 band shows it complete
  // without cropping. VECTORA uses the approved wide banner in a proportional
  // 16:9 media area with object-contain, so the full wordmark and tagline
  // stay visible without stretching or cropping.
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

  if (project.slug === "medcode-assurance-lab") {
    const asset = projectAssets.medcode;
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

  const asset = projectAssets.vectoraBanner;
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-[#000E23]">
      <div className="absolute inset-0 flex items-center justify-center p-2">
        <Image
          src={asset.file}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 360px"
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  /**
   * Heading level: h2 on the projects page where cards are top-level
   * sections, h3 on the homepage under the section heading.
   */
  headingLevel?: "h2" | "h3";
}) {
  const repositoryLinked = project.repository.isPublic || project.repository.comingSoon;
  const CardHeading = headingLevel;

  return (
    <article className="card-hover flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <ProjectCardVisual project={project} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          <StatusBadge kind={project.status.kind} label={project.status.short} />
          {project.repository.comingSoon ? (
            <StatusBadge
              kind="restricted-source"
              label="Repository coming soon"
            />
          ) : null}
        </div>
        <CardHeading className="mt-3 font-display text-2xl font-semibold text-ink">
          {project.name}
        </CardHeading>
        <p className="mt-1 text-sm font-medium text-rose-heading">{project.descriptor}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {project.valueStatement}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.cardTechnologies.map((technology) => (
            <li key={technology}>
              <TechnologyChip label={technology} variant="outline" />
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <Link
            href={`/projects/${project.slug}/`}
            className="rounded-md bg-rose-action px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose"
          >
            Case study
          </Link>
          {repositoryLinked ? (
            <a
              href={project.repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-line px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-rose"
            >
              GitHub
            </a>
          ) : (
            <p className="rounded-md border border-dashed border-line px-4 py-2 text-sm text-ink-muted">
              {project.repository.cardPlaceholder ?? project.repository.placeholder}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
