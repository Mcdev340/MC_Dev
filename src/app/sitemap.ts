import type { MetadataRoute } from "next";
import { getVisibleProjects } from "@/data/projects";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

const staticPages = [
  "",
  "/a-propos",
  "/services",
  "/tarifs",
  "/portfolio",
  "/processus",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/politique-de-confidentialite",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const projectSlugs = getVisibleProjects("fr").map((p) => p.slug);
  const projectUrls = projectSlugs.map((slug) => ({
    url: `${SITE_URL}/portfolio/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const staticUrls = staticPages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.9,
  }));

  return [...staticUrls, ...projectUrls];
}
