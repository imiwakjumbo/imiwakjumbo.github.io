import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects, projectsPage } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Software engineering projects",
  description: projectsPage.introduction,
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <BackLink label={projectsPage.backLabel} href="/" />

      <PageHero
        eyebrow="Projects"
        title={projectsPage.h1}
        description={projectsPage.introduction}
      />

      <section aria-label="Project cards">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel="h2" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
