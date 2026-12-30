import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { getCategory, skills, skillsLanding } from "@/content/skills";
import { createPageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ categoryId: string }>;
};

export function generateStaticParams() {
  return skills.map((category) => ({ categoryId: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) {
    return {};
  }
  return createPageMetadata({
    title: category.title,
    description: category.introduction,
    path: `/skills/${category.id}/`,
  });
}

export default async function SkillCategoryPage({ params }: PageProps) {
  const { categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) {
    notFound();
  }

  return (
    <>
      <BackLink label={skillsLanding.backLabel} href="/skills/" />

      <section className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-6 md:px-8 md:pb-14">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
            Expertise
          </p>
          <h1 className="mt-3 text-page-title text-ink">{category.title}</h1>
          <div aria-hidden="true" className="gold-rule mt-5 h-[2px] w-16 rounded-full" />
          <p className="mt-5 max-w-3xl text-body-lg text-ink-muted">{category.introduction}</p>
        </div>
      </section>

      <section aria-labelledby={`check-${category.id}`}>
        <div className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
          <div className="max-w-3xl rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 id={`check-${category.id}`} className="font-display text-xl font-semibold text-ink">
              How I check the work
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base md:leading-[1.75]">
              {category.howICheck}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby={`capabilities-${category.id}`} className="bg-section/60">
        <div className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
          <h2 id={`capabilities-${category.id}`} className="text-section-title text-ink">
            {skillsLanding.capabilitiesHeading}
          </h2>
          <div className="mt-8 space-y-6">
            {category.items.map((skill) => (
              <section
                key={skill.slug}
                id={skill.slug}
                aria-labelledby={`${skill.slug}-heading`}
                className="skill-section scroll-mt-28 rounded-2xl border border-line bg-surface p-6 md:p-8"
              >
                <h3
                  id={`${skill.slug}-heading`}
                  className="font-display text-xl font-semibold text-ink md:text-2xl"
                >
                  {skill.name}
                </h3>
                <div aria-hidden="true" className="gold-rule mt-3 h-px w-10" />
                <div className="mt-4 max-w-3xl space-y-3">
                  <p className="leading-[1.75] text-ink-muted">{skill.capability}</p>
                  <p className="leading-[1.75] text-ink-muted">{category.review}</p>
                  <p className="leading-[1.75] text-ink-muted">{skill.evidence}</p>
                </div>
                <p className="mt-4">
                  <span className="text-caption font-semibold uppercase tracking-wide text-gold-light">
                    Related work:{" "}
                  </span>
                  {skill.related.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 ? <span aria-hidden="true"> · </span> : null}
                      <Link
                        href={link.href}
                        className="text-sm text-ink-muted underline decoration-rose/50 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </span>
                  ))}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
