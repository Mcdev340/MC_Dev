"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProjectData } from "@/data/projects";
import { visibleCategories } from "@/data/projects";
import { Icon } from "@/components/ui/Icon";
import { ProjectImage } from "./ProjectImage";
import { ProjectBadge } from "./ProjectBadge";

type PortfolioGridProps = {
  projects: ProjectData[];
  /** Filtre initial (ex. depuis ?domaine=automatisation-ia) */
  initialFilter?: ProjectData["category"];
};

type Filter = ProjectData["category"] | "Tous";

const filterClass = (active: boolean) =>
  `shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition min-h-[40px] ${
    active
      ? "border-accent bg-accent text-white"
      : "border-slate-200 bg-white text-slate-600 hover:border-accent/40 hover:text-accent"
  }`;

export function PortfolioGrid({ projects, initialFilter }: PortfolioGridProps) {
  const [filter, setFilter] = useState<Filter>(initialFilter ?? "Tous");

  const usedCategories = visibleCategories.filter((cat) =>
    projects.some((p) => p.category === cat),
  );
  const filtered =
    filter === "Tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="space-y-8">
      {/* Filtres : une ligne, défilement horizontal sur téléphone */}
      <div
        className="flex flex-nowrap gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filtrer les réalisations"
      >
        {(["Tous", ...usedCategories] as Filter[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={filterClass(filter === cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filtered.map((project) => (
          <article key={project.id} className="card card-hover group overflow-hidden">
            <Link href={`/portfolio/${project.slug}`} className="flex h-full flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <ProjectImage
                  src={project.cover}
                  alt={project.title}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <ProjectBadge badge={project.badge} />
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
                      En ligne
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-3 flex-1">{project.tagline}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Voir le projet
                  <Icon name="arrow-right" className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-slate-500 py-12">
          Aucun projet dans cette catégorie pour le moment.
        </p>
      )}
    </div>
  );
}
