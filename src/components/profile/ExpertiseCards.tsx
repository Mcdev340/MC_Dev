import type { ReactNode } from "react";
import type { Expertise } from "@/data/profile";
import { getDemoLabels } from "@/data/demos";
import type { Lang } from "@/lib/i18n";
import { AgentDemo } from "@/components/demos/AgentDemo";
import { MobileDemo } from "@/components/demos/MobileDemo";
import { WebDemo } from "@/components/demos/WebDemo";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

type ExpertiseCardsProps = {
  expertise: Expertise[];
  lang: Lang;
  /** Dans la visite de l'accueil : c'est la visite (GSAP) qui anime les cartes, pas l'apparition au défilement. */
  tour?: boolean;
};

/** Les trois métiers. Chaque carte montre le métier en action, puis dit ce qu'il apporte. */
export function ExpertiseCards({ expertise, lang, tour = false }: ExpertiseCardsProps) {
  const labels = getDemoLabels(lang);
  const demos: Record<Expertise["id"], ReactNode> = {
    web: <WebDemo labels={labels.web} />,
    mobile: <MobileDemo labels={labels.mobile} />,
    ai: <AgentDemo labels={labels.ai} />,
  };

  const wrap = (key: string, index: number, card: ReactNode) =>
    tour ? (
      <div key={key} data-tour-card className="h-full">
        {card}
      </div>
    ) : (
      <Reveal key={key} delay={index * 110} className="h-full">
        {card}
      </Reveal>
    );

  return (
    <div className="grid gap-5 [perspective:1400px] lg:grid-cols-3">
      {expertise.map((item, index) =>
        wrap(
          item.id,
          index,
          <TiltCard className="h-full rounded-2xl" max={4} glare={false}>
            <article className="panel panel-hover flex h-full flex-col p-3">
              {demos[item.id]}
              <div className="flex flex-1 flex-col p-3 pt-5 sm:p-4 sm:pt-5 short:pb-2 short:pt-4">
                <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 font-semibold text-accent">{item.promise}</p>
                <p className="mt-2 leading-relaxed text-slate-600 short:text-[15px] short:leading-normal">{item.text}</p>
                <p className="mt-auto pt-4 text-sm font-medium text-slate-500">{item.skills.join("\u00a0· ")}</p>
              </div>
            </article>
          </TiltCard>,
        ),
      )}
    </div>
  );
}
