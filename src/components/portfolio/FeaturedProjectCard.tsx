import Link from "next/link";
import type { ProjectData } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { tr } from "@/lib/i18n";
import { BrowserFrame, displayDomain } from "@/components/portfolio/BrowserFrame";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { ProjectReel } from "@/components/portfolio/ProjectReel";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";

/**
 * Grande carte pour un projet présenté seul : ses pages défilent dans une
 * fenêtre de navigateur, résultats à droite (l'un sous l'autre sur téléphone).
 * compact : sur un ordinateur à écran bas, masque les résultats pour que la
 * carte tienne dans une pièce de la visite.
 */
export function FeaturedProjectCard({ project, lang, compact = false }: { project: ProjectData; lang: Lang; compact?: boolean }) {
  const t = tr(lang);
  return (
    <TiltCard className="rounded-2xl" max={2} glare={false}>
      <Link
        href={`/portfolio/${project.slug}`}
        className="panel panel-hover group grid items-center gap-2 overflow-hidden p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:grid-cols-[1.5fr_1fr] lg:gap-6"
      >
        <BrowserFrame address={displayDomain(project.liveUrl) ?? project.title} className="rounded-xl border border-slate-200">
          <ProjectReel images={project.images} alt={project.title} sizes="(max-width: 1024px) 92vw, 720px" />
        </BrowserFrame>
        <div className="flex flex-col items-start gap-4 p-4 lg:p-5 short:gap-3 short:py-2">
          <ProjectBadge badge={project.badge} lang={lang} />
          <h3 className="font-display text-3xl font-bold tracking-tight text-slate-900 lg:text-4xl">{project.title}</h3>
          <p className="leading-relaxed text-slate-600">{project.tagline}</p>
          <ul className={`space-y-2 text-[15px] text-slate-700 ${compact ? "short:hidden" : ""}`}>
            {project.results.map((result) => (
              <li key={result} className="flex gap-2.5">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                {result}
              </li>
            ))}
          </ul>
          <p className="text-sm font-medium text-slate-500">{project.stack.join("\u00a0· ")}</p>
          <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
            {t("Lire l'étude de cas", "Read the case study")}
            <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-300 ease-site group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
