import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ContactCta } from "@/components/home/ContactCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExpertiseCard } from "@/components/ui/ExpertiseCard";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { education } from "@/content/education";

export const metadata: Metadata = {
  title: {
    absolute: "Imiwak Jumbo | Software & AI Engineering | Healthcare Technology",
  },
  description:
    "Imiwak Jumbo is a healthcare software engineer in Colchester, UK, building reliable APIs, clinical data quality, FHIR interoperability and analytics systems.",
  alternates: { canonical: "/" },
};

function SectionDivider() {
  return <div aria-hidden="true" className="gold-rule mx-auto h-px max-w-[1200px] opacity-30" />;
}

export default function HomePage() {
  const recentRoles = experience.slice(0, 3);

  return (
    <>
      <Hero />

      <section aria-labelledby="home-about-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24 lg:gap-16 lg:py-28">
          <SectionHeading
            id="home-about-heading"
            eyebrow="About"
            title="Engineering healthcare data you can trust"
            description={
              <p>
                From electronic health records and epidemiological surveillance to
                clinical AI evaluation, my work asks the same question: how do we make
                health data correct, auditable and useful?
              </p>
            }
          />
          <div className="max-w-xl">
            <p className="text-ink-muted">
              {profile.aboutParagraphs[0]}
            </p>
            <Link
              href="/about/"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              Read the full profile
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-skills-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
          <SectionHeading
            id="home-skills-heading"
            eyebrow="Expertise"
            title="What I work with"
            description={
              <p>
                Evidence-based skills grouped by capability, from backend engineering
                and healthcare interoperability to AI evaluation.
              </p>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((category) => (
              <ExpertiseCard key={category.id} category={category} limit={6} />
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/skills/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              Explore the full expertise breakdown
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </section>

      <SectionDivider />

      <section aria-labelledby="home-projects-heading" className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
          <SectionHeading
            id="home-projects-heading"
            eyebrow="Projects"
            title="Selected engineering projects"
            description={
              <p>
                Three healthcare technology projects, each with a detailed case study:
                a clinical data-quality platform, an AI coding evaluation lab and a
                public-health analytics architecture.
              </p>
            }
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-experience-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="home-experience-heading"
              eyebrow="Experience"
              title="Career snapshot"
              description={
                <p>Six roles across healthcare data, backend engineering and AI evaluation.</p>
              }
            />
            <Link
              href="/experience/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              View the full timeline
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="mt-10">
            <ExperienceTimeline roles={recentRoles} compact />
          </div>
        </div>
      </section>

      <SectionDivider />

      <section aria-labelledby="home-education-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24 lg:gap-16 lg:py-28">
          <SectionHeading
            id="home-education-heading"
            eyebrow="Education"
            title="From microbiology to computer engineering"
            description={
              <p>
                An academic route through microbiology and bioinformatics that now
                anchors healthcare software engineering.
              </p>
            }
          />
          <div>
            <ul className="space-y-4">
              {education.map((entry) => (
                <li
                  key={entry.sortKey}
                  className="rounded-xl border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {entry.award}
                    </h3>
                    <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                      {entry.start} - {entry.end}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">
                    {entry.institution}, {entry.location}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link
                href="/education/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                Education and certifications
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
