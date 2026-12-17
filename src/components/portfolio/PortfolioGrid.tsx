"use client";

import { useState } from "react";
import type { ProjectData } from "@/data/projects";
import { categoryLabel, visibleCategories } from "@/data/projects";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { useLang } from "@/components/i18n/LangProvider";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "./ProjectCard";

type PortfolioGridProps = {
  projects: ProjectData[];
  /** Filtre initial (ex. depuis ?domaine=automatisation-ia) */
  initialFilter?: ProjectData["category"];
};

type Filter = ProjectData["category"] | "Tous";

const ALL: Filter = "Tous";

const filterClass = (active: boolean) =>
  `shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition min-h-[40px] ${
    active
      ? "border-accent bg-accent text-white shadow-soft dark:border-blue-600 dark:bg-blue-600"
      : "border-slate-200 bg-surface text-slate-600 hover:border-accent/40 hover:text-accent"
  }`;

const countLabel = (n: number, lang: "fr" | "en") =>
  lang === "en" ? `${n} project${n > 1 ? "s" : ""}` : `${n} réalisation${n > 1 ? "s" : ""}`;

/** Catégorie sans projet publié : on le dit, et on propose d'en parler. */
function EmptyCategory({ category, onShowAll }: { category: string; onShowAll: () => void }) {
  const { lang, t } = useLang();
  return (
    <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-surface px-6 py-12 text-center sm:py-16">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
        <Icon name="sparkles" className="h-6 w-6" />
      </span>
      <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900">
        {t(`Pas encore de réalisation publiée en « ${category} »`, `No published work in “${category}” yet`)}
      </h3>
      <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-600">
        {t(
          "C'est pourtant un service que je propose. Parlez-moi de votre projet : je vous explique comment je m'y prendrais, et je vous envoie un devis gratuit sous 48 h.",
          "It's still a service I offer. Tell me about your project: I'll explain how I would approach it and send you a free quote within 48 h.",
        )}
      </p>
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={whatsappLink(getWhatsappMessages(lang).service(category))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-4 w-4" />
          {getCta(lang).whatsapp}
        </a>
        <button type="button" onClick={onShowAll} className="btn-ghost">
          {t("Voir toutes les réalisations", "See all work")}
        </button>
      </div>
    </div>
  );
}

export function PortfolioGrid({ projects, initialFilter }: PortfolioGridProps) {
  const [filter, setFilter] = useState<Filter>(initialFilter ?? ALL);
  const { lang, t } = useLang();
  const filterLabel = (f: Filter) => (f === "Tous" ? t("Tous", "All") : categoryLabel(f, lang));

  const filtered =
    filter === ALL ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Filtres : une ligne, défilement horizontal sur téléphone */}
        <div
          className="flex min-w-0 flex-nowrap gap-2 overflow-x-auto pb-2 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label={t("Filtrer les réalisations", "Filter projects")}
        >
          {([ALL, ...visibleCategories] as Filter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={filterClass(filter === cat)}
            >
              {filterLabel(cat)}
            </button>
          ))}
        </div>
        <p className="shrink-0 text-sm font-medium text-slate-500" aria-live="polite">
          {countLabel(filtered.length, lang)}
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyCategory category={filterLabel(filter)} onShowAll={() => setFilter(ALL)} />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 80} className="h-full">
              <ProjectCard project={project} lang={lang} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
