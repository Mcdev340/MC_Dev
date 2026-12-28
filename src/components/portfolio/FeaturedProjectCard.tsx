import Link from "next/link";
import type { ProjectData } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { tr } from "@/lib/i18n";
import { ProjectImage } from "@/components/portfolio/ProjectImage";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";

/**
 * Grande carte pour un projet présenté seul : elle occupe toute la largeur,
 * capture à gauche et résultats à droite (l'un sous l'autre sur téléphone).
 */
export function FeaturedProjectCard({ project, lang }: { project: ProjectData; lang: Lang }) {
  const t = tr(lang);
  return (
    <TiltCard className="neon-border rounded-3xl" max={3}>
      <Link
        href={`/portfolio/${project.slug}`}
        className="glass group grid overflow-hidden rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon lg:grid-cols-[1.35fr_1fr]"
      >
        <div className="relative aspect-[2/1] overflow-hidden bg-slate-100 lg:aspect-auto">
          <ProjectImage
            src={project.cover}
            alt={project.title}
            className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 1024px) 92vw, 680px"
          />
        </div>
        <div className="flex flex-col items-start gap-4 p-6 lg:p-8 short:gap-3 short:lg:p-7">
          <ProjectBadge badge={project.badge} lang={lang} />
          <h3 className="font-display text-2xl font-bold text-slate-900 lg:text-3xl">{project.title}</h3>
          <p className="leading-relaxed text-slate-600">{project.tagline}</p>
          <ul className="space-y-2 text-sm text-slate-700">
            {project.results.map((result) => (
              <li key={result} className="flex gap-2.5">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {result}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                {tech}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            {t("Voir le projet", "View project")}
            <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
