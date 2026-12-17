import Link from "next/link";
import type { ProjectData } from "@/data/projects";
import { Icon } from "@/components/ui/Icon";
import { tr, type Lang } from "@/lib/i18n";
import { ProjectImage } from "./ProjectImage";
import { ProjectBadge } from "./ProjectBadge";
import { BrowserFrame, displayDomain } from "./BrowserFrame";

/** Carte d'une réalisation : capture dans une fenêtre de navigateur, puis le résumé. */
export function ProjectCard({ project, lang }: { project: ProjectData; lang: Lang }) {
  const t = tr(lang);
  const domain = displayDomain(project.liveUrl);

  return (
    <article className="card card-hover group h-full overflow-hidden">
      <Link href={`/portfolio/${project.slug}`} className="flex h-full flex-col">
        <BrowserFrame address={domain ?? t("Aperçu du projet", "Project preview")} className="border-b border-slate-200">
          {/* Les captures sont au format 2:1 : rien n'est coupé sur les côtés. */}
          <div className="relative aspect-[2/1] overflow-hidden bg-slate-100">
            <ProjectImage
              src={project.cover}
              alt={project.title}
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </BrowserFrame>

        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <ProjectBadge badge={project.badge} lang={lang} />
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
                {t("En ligne", "Live")}
              </span>
            )}
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <p className="flex-1 text-sm text-slate-600 line-clamp-3">{project.tagline}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label={t("Technologies utilisées", "Technologies used")}>
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {tech}
              </li>
            ))}
          </ul>
          <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-accent">
            {t("Voir le projet", "View project")}
            <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}
