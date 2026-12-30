import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/home/ContactCta";
import { projects } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Engineering projects by Imiwak Jumbo: MedLattice clinical data quality, MedCode Assurance Lab AI evaluation and the VECTORA public-health analytics architecture.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Selected engineering projects"
        description="Three healthcare technology projects with full case studies. Each page separates what was implemented and verified from what was designed or architected."
      />

      <section aria-label="Project cards">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel="h2" />
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-line bg-section/70 p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              Status, evidence and links
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              MedLattice and MedCode Assurance Lab have public repositories, and their
              case studies cite evidence verified against specific public commits.
              VECTORA is presented as designed architecture: its repository is in
              development, so the repository address is displayed as the intended
              destination with a coming-soon status rather than as a verified public
              repository. No project is described as a deployed clinical service, and
              no screenshots have been fabricated.
            </p>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
