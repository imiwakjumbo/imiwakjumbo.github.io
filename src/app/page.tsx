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
import { projects, projectsPage } from "@/content/projects";
import { site } from "@/content/site";
import { education } from "@/content/education";

export const metadata: Metadata = {
  title: {
    absolute: `Imiwak Jumbo | ${site.title}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
};

function SectionDivider() {
  return <div aria-hidden="true" className="gold-rule mx-auto h-px max-w-[1200px] opacity-30" />;
}

export default function HomePage() {
  const recentRoles = experience.slice(0, 3);
  const primaryCategories = skills.filter((category) => category.group === "primary");

  return (
    <>
      <Hero />

      <section aria-labelledby="home-about-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24 lg:gap-16 lg:py-28">
          <SectionHeading
            id="home-about-heading"
            eyebrow={profile.home.aboutEyebrow}
            title={profile.aboutHeading}
            description={<p>{profile.aboutIntro}</p>}
          />
          <div className="max-w-xl">
            <p className="text-ink-muted">{profile.aboutParagraph}</p>
            <Link
              href="/about/"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              {profile.home.aboutCta}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-skills-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
          <SectionHeading
            id="home-skills-heading"
            eyebrow={profile.home.expertiseEyebrow}
            title={profile.home.expertiseHeading}
            description={<p>{profile.home.expertiseBody}</p>}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {primaryCategories.map((category) => (
              <ExpertiseCard key={category.id} category={category} limit={6} />
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/skills/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              {profile.home.expertiseCta}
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
            eyebrow={profile.home.projectsEyebrow}
            title={profile.home.projectsHeading}
            description={<p>{profile.home.projectsBody}</p>}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                ctaLabel={projectsPage.cardAction}
              />
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/projects/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              {profile.home.projectsCta}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="home-experience-heading">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="home-experience-heading"
              eyebrow={profile.home.experienceEyebrow}
              title={profile.home.experienceHeading}
              description={<p>{profile.home.experienceBody}</p>}
            />
          </div>
          <div className="mt-10">
            <ExperienceTimeline roles={recentRoles} bulletLimit={2} />
          </div>
          <p className="mt-8">
            <Link
              href="/experience/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              {profile.home.experienceCta}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </section>

      <SectionDivider />

      <section aria-labelledby="home-education-heading" className="bg-section/60">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24 lg:gap-16 lg:py-28">
          <SectionHeading
            id="home-education-heading"
            title={profile.home.educationHeading}
            description={<p>{profile.home.educationBody}</p>}
          />
          <div>
            <ul className="space-y-4">
              {education.map((entry) => (
                <li
                  key={entry.sortKey}
                  className="card-hover rounded-xl border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {entry.award}
                    </h3>
                    <p className="text-caption font-medium uppercase tracking-wide text-gold-light">
                      <time>{entry.start}</time>
                      <span aria-hidden="true"> to </span>
                      <time>{entry.end}</time>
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
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-warm/60 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                {profile.home.educationCta}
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
