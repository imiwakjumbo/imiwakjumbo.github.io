import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { RichText } from "@/components/ui/RichText";
import { StatusBadge } from "@/components/ui/StatusBadge";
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
    title: project.name,
    description: `${project.descriptor} ${project.cardBody}`.slice(0, 165),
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

  const study = project.caseStudy;

  return (
    <>
      <BackLink label="Back to Projects" href="/projects/" />

      <section aria-labelledby="case-title" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-6 md:px-8 md:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <StatusBadge kind={project.status.kind} label={project.status.short} />
              <h1 id="case-title" className="mt-4 text-page-title text-ink">
                {project.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-rose-heading">{study.subtitle}</p>
              <p className="mt-5 max-w-xl text-body-lg text-ink-muted">{study.opening}</p>
            </div>
            <div className="order-first lg:order-none">
              <CaseStudyVisual slug={project.slug} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="problem-heading">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="problem-heading" className="text-section-title text-ink">
            The problem
          </h2>
          <div className="max-w-2xl">
            <p className="leading-[1.75] text-ink-muted">
              <RichText text={study.problem} />
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="scope-heading" className="text-section-title text-ink">
            Functional scope
          </h2>
          <ul className="max-w-2xl list-disc space-y-3 pl-5 leading-[1.75] text-ink-muted marker:text-rose">
            {study.scope.map((item) => (
              <li key={item.slice(0, 48)} className="pl-1">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="architecture-heading">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="architecture-heading" className="text-section-title text-ink">
            {study.architectureHeading}
          </h2>
          <div className="max-w-2xl">
            <p className="leading-[1.75] text-ink-muted">
              <RichText text={study.architecture} />
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="contribution-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="contribution-heading" className="text-section-title text-ink">
            My contribution
          </h2>
          <div className="max-w-2xl">
            <p className="leading-[1.75] text-ink-muted">{study.contribution}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="decisions-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="decisions-heading" className="text-section-title text-ink">
            Engineering decisions
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {study.decisions.map((decision) => (
              <li
                key={decision.lead}
                className="card-hover rounded-xl border border-line bg-surface p-6"
              >
                <h3 className="font-display text-lg font-semibold text-ink">
                  {decision.lead}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{decision.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="verification-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="verification-heading" className="text-section-title text-ink">
            {study.verificationHeading}
          </h2>
          <div className="evidence-panel mt-8 max-w-3xl space-y-4 rounded-2xl p-6 md:p-8">
            {study.verification.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="leading-[1.75] text-ink-muted">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="limitations-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="limitations-heading" className="text-section-title text-ink">
            {study.limitationsHeading}
          </h2>
          {study.limitationsParagraphs.length > 0 ? (
            <div className="mt-8 max-w-3xl space-y-4">
              {study.limitationsParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="leading-[1.75] text-ink-muted">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          ) : (
            <ul className="mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
              {study.coverageItems.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-line bg-surface p-5"
                >
                  <h3 className="font-display text-lg font-semibold text-ink">{item.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="source-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <h2 id="source-heading" className="text-section-title text-ink">
            Source repository
          </h2>
          <div className="mt-8 max-w-3xl rounded-2xl border border-line bg-surface p-6 md:p-8">
            <a
              href={project.repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-md bg-rose-action px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose"
            >
              {project.repository.buttonLabel ?? "View repository"}
            </a>
            <p className="mt-4 break-all font-mono text-sm text-ink-muted">{project.repository.url}</p>
            <p className="mt-6">
              <Link
                href="/projects/"
                className="inline-flex min-h-11 items-center rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-rose"
              >
                All projects
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
