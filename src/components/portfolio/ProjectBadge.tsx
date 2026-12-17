import { badgeLabel, type ProjectData } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

const BADGE_STYLES: Record<ProjectData["badge"], string> = {
  "Projet client": "bg-success/10 text-emerald-700 ring-success/30 dark:text-emerald-400",
  "Projet pilote": "bg-gold/20 text-amber-800 ring-gold/40 dark:text-amber-300",
  "Projet personnel": "bg-slate-100 text-slate-600 ring-slate-300",
};

/** Badge honnête qui indique la nature d'une réalisation. */
export function ProjectBadge({ badge, lang }: { badge: ProjectData["badge"]; lang: Lang }) {
  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ring-1 ${BADGE_STYLES[badge]}`}
    >
      {badgeLabel(badge, lang)}
    </span>
  );
}
