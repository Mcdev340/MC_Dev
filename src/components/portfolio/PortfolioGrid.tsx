"use client";

import Link from "next/link";
import type { ProjectData } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";
import { categories } from "@/data/projects";
import { useState } from "react";

// Affiche & Branding masqué pour l'instant — retirer le filtre ci-dessous pour réafficher
const PORTFOLIO_CATEGORIES = categories.filter((c) => c !== "Affiche & Branding");

type PortfolioGridProps = {
  projects: ProjectData[];
  /** Filtre initial (ex. depuis ?domaine=automatisation-ia) */
  initialFilter?: ProjectData["category"];
};

export function PortfolioGrid({ projects, initialFilter }: PortfolioGridProps) {
  const [filter, setFilter] = useState<ProjectData["category"] | "Tous">(initialFilter ?? "Tous");

  // Exclure les projets "Affiche & Branding" du portfolio pour l'instant
  const projectsWithoutAfficheBranding = projects.filter(
    (p) => p.category !== "Affiche & Branding"
  );

  const filtered =
    filter === "Tous"
      ? projectsWithoutAfficheBranding
      : projectsWithoutAfficheBranding.filter((p) => p.category === filter);

  return (
    <section className="space-y-8" aria-labelledby="portfolio-grille">
      <h2 id="portfolio-grille" className="sr-only">
        Projets
      </h2>

      {/* Filtre par catégorie — une seule ligne, défilement horizontal si besoin */}
      <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => setFilter("Tous")}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
            filter === "Tous"
              ? "border-accent bg-accent/20 text-accent-soft"
              : "border-white/10 bg-white/5 text-white/70 hover:border-white/20 hover:bg-white/10"
          }`}
        >
          Tous
        </button>
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
              filter === cat
                ? "border-accent bg-accent/20 text-accent-soft"
                : "border-white/10 bg-white/5 text-white/70 hover:border-white/20 hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grille : 3 cols desktop, 2 tablette, 1 mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-transform duration-300 hover:scale-[1.03]"
          >
            <Link href={`/portfolio/${project.slug}`} className="block">
              {/* Cover image + overlay */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <ProjectImage
                  src={project.cover}
                  alt={project.title}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
              </div>

              <div className="p-5 md:p-6 space-y-3">
                <h3 className="font-display text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-white/70 line-clamp-2">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-soft group-hover:underline">
                  Voir l&apos;étude de cas →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-white/60 py-12">
          Aucun projet dans cette catégorie pour le moment.
        </p>
      )}
    </section>
  );
}
