import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechnologyChip } from "@/components/ui/TechnologyChip";
import { EvidencePanel } from "@/components/projects/EvidencePanel";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ContactCta } from "@/components/home/ContactCta";
import { projectAssets } from "@/content/assets";
import { getProject, projects } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return {};
  }
  return createPageMetadata({
    title: `${project.name} case study`,
    description: `${project.name}: ${project.descriptor} ${project.valueStatement}`.slice(0, 165),
    path: `/projects/${project.slug}/`,
  });
}

function CaseStudyVisual({ slug }: { slug: string }) {
  if (slug === "medlattice") {
    const asset = projectAssets.medlattice;
    return (
      <div className="flex items-center justify-center rounded-xl bg-white p-8 md:p-10">
        <Image
          src={asset.file}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 1024px) 92vw, 560px"
          className="h-auto w-full max-w-[520px] object-contain"
        />
      </div>
    );
  }

  const asset = slug === "medcode-assurance-lab" ? projectAssets.medcode : projectAssets.vectoraBanner;
  return (
    <Image
      src={asset.file}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      sizes="(max-width: 1024px) 92vw, 640px"
      className="h-auto w-full rounded-xl object-cover"
      priority
    />
  );
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  const related = projects.filter((candidate) => candidate.slug !== project.slug);

  return (
    <>
      <section aria-labelledby="case-title" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-caption text-ink-muted">
              <li>
                <Link href="/" className="transition-colors duration-150 hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-line">/</li>
              <li>
                <Link href="/projects/" className="transition-colors duration-150 hover:text-ink">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true" className="text-line">/</li>
              <li aria-current="page" className="text-ink-muted">
                {project.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <StatusBadge kind={project.status.kind} label={project.status.short} />
              <h1 id="case-title" className="mt-4 text-page-title text-ink">
                {project.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-rose-heading">{project.descriptor}</p>
              <p className="mt-5 max-w-xl text-body-lg text-ink-muted">
                {project.valueStatement}
              </p>
              <p className="mt-4 text-caption font-semibold uppercase tracking-[0.14em] text-gold-light">
                {project.area}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.repository.isPublic || project.repository.comingSoon ? (
                  <a
                    href={project.repository.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${
                      project.repository.isPublic
                        ? "bg-rose-action text-white hover:bg-rose"
                        : "border border-line text-ink hover:border-rose"
                    }`}
                  >
                    View repository on GitHub
                  </a>
                ) : (
                  <p className="rounded-md border border-dashed border-line bg-surface px-4 py-2.5 text-sm text-ink-muted">
                    {project.repository.placeholder}
                  </p>
                )}
                <Link
                  href="/projects/"
                  className="rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-rose"
                >
                  All projects
                </Link>
                {project.repository.comingSoon ? (
                  <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                    Repository coming soon
                  </p>
                ) : null}
              </div>
            </div>
            <div className="order-first lg:order-none">
              <CaseStudyVisual slug={project.slug} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="challenge-heading">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="challenge-heading" eyebrow="Challenge" title="The problem being tackled" />
          <div className="max-w-2xl space-y-4 text-ink-muted">
            {project.caseStudy.challenge.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="leading-[1.75]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="solution-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            id="solution-heading"
            eyebrow={project.status.kind === "architecture" ? "Design" : "Solution"}
            title={
              project.status.kind === "architecture"
                ? "The designed architecture"
                : "What was built"
            }
          />
          <div className="max-w-2xl space-y-4 text-ink-muted">
            {project.caseStudy.solution.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="leading-[1.75]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="architecture-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <SectionHeading id="architecture-heading" eyebrow="Architecture" title="Component map" />
          <div className="mt-8">
            <ArchitectureDiagram architecture={project.caseStudy.architecture} />
          </div>
        </div>
      </section>

      <section aria-labelledby="highlights-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <SectionHeading id="highlights-heading" eyebrow="Engineering highlights" title="Technical choices and why they matter" />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {project.caseStudy.highlights.map((highlight) => (
              <li
                key={highlight.title}
                className="card-hover rounded-xl border border-line bg-surface p-6"
              >
                <h3 className="font-display text-lg font-semibold text-ink">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {highlight.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="verification-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              id="verification-heading"
              eyebrow={project.caseStudy.verification ? "Verification" : "Methodology"}
              title={project.caseStudy.verification ? "Evidence on record" : "How this design is described"}
            />
            <div>
              {project.caseStudy.verification ? (
                <EvidencePanel
                  heading={project.caseStudy.verification.heading}
                  summary={project.caseStudy.verification.summary}
                  items={project.caseStudy.verification.items}
                  qualifier={project.caseStudy.verification.qualifier}
                />
              ) : project.caseStudy.methodology ? (
                <EvidencePanel
                  heading={project.caseStudy.methodology.heading}
                  summary={project.caseStudy.methodology.summary}
                  items={project.caseStudy.methodology.items}
                  qualifier="Design work, stated as design work. Verbs on this page are limited to designed, architected and specified."
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="technologies-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <SectionHeading id="technologies-heading" eyebrow="Technologies" title="Stack used" />
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.caseStudy.technologies.map((technology) => (
              <li key={technology}>
                <TechnologyChip label={technology} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label={`Approved ${project.name} artwork`}>
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <figure className="mx-auto max-w-3xl">
            <CaseStudyVisual slug={project.slug} />
            <figcaption className="mt-3 text-caption text-ink-muted">
              {project.caseStudy.visual.note}
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="related-heading" className="border-t border-line/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="related-heading" className="text-section-title text-ink">
            Related projects
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {related.map((candidate) => (
              <li key={candidate.slug}>
                <Link
                  href={`/projects/${candidate.slug}/`}
                  className="card-hover flex h-full flex-col rounded-xl border border-line bg-surface p-6"
                >
                  <p className="text-caption font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {candidate.area}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold text-ink">
                    {candidate.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {candidate.descriptor}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-heading">
                    Read the case study
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
