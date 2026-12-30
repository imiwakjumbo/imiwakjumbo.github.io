import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/urls";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about/",
    "/principles/",
    "/skills/",
    "/experience/",
    "/projects/",
    "/education/",
    "/publications/",
    "/contact/",
  ];

  const projectRoutes = projects.map((project) => `/projects/${project.slug}/`);
  const skillRoutes = skills.map((category) => `/skills/${category.id}/`);

  return [...staticRoutes, ...skillRoutes, ...projectRoutes].map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority:
      route === ""
        ? 1
        : route.startsWith("/projects/")
          ? 0.8
          : 0.7,
  }));
}
