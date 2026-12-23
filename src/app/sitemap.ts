import type { MetadataRoute } from "next";
import { getVisibleProjects } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

/**
 * Pages à faire indexer. Les pages légales n'y sont pas : elles sont en
 * « noindex ». Pas de date de modification : une date inventée à chaque
 * visite apprend à Google à l'ignorer.
 */
const INDEXED_PAGES = [
  "/",
  "/services",
  "/portfolio",
  "/tarifs",
  "/processus",
  "/a-propos",
  "/faq",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages = getVisibleProjects("fr").map((project) => `/portfolio/${project.slug}`);
  return [...INDEXED_PAGES, ...projectPages].map((path) => ({ url: absoluteUrl(path) }));
}
