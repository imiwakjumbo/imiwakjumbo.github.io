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
  // All three visuals share the 3:1 band of the supplied artwork, so no
  // supplied graphic is cropped and the card rows stay aligned.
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

  const asset = projectAssets.vectoraLogo;
  // The square logo is presented as a framed brand tile: its own background
  // carries light waves at the edges, so it cannot blend into a wider band
  // without looking accidental. A centered tile reads as deliberate.
  return (
    <div className={`${common} relative bg-[#00102D]`}>
      <div className="absolute inset-0 flex items-center justify-center p-3">
        <Image
          src={asset.file}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 360px"
          className="h-full w-auto max-w-full rounded-lg object-contain shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
        />
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-hover flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <ProjectCardVisual project={project} />
      <div className="flex flex-1 flex-col p-6">
        <StatusBadge kind={project.status.kind} label={project.status.short} />
        <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
          {project.name}
        </h3>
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
          {project.repository.isPublic ? (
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
