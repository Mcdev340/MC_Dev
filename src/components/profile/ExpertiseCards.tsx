import type { ReactNode } from "react";
import type { Expertise } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

type ExpertiseCardsProps = {
  expertise: Expertise[];
  /** Dans la visite de l'accueil : c'est la visite (GSAP) qui anime les cartes, pas l'apparition au défilement. */
  tour?: boolean;
};

/** Les trois domaines d'expertise en cartes 3D. Utilisé par l'accueil et la page Compétences. */
export function ExpertiseCards({ expertise, tour = false }: ExpertiseCardsProps) {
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
    <div className="grid gap-6 [perspective:1400px] lg:grid-cols-3">
      {expertise.map((item, index) =>
        wrap(
          item.number,
          index,
          <TiltCard className="neon-border h-full rounded-3xl">
            <article className="glass relative h-full overflow-hidden rounded-3xl p-7 sm:p-8">
              <span className="absolute right-6 top-4 font-display text-6xl font-bold text-slate-200 dark:text-white/5" aria-hidden>
                {item.number}
              </span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cta to-blue-600 text-white shadow-lift">
                <Icon name={item.icon} className="h-7 w-7" />
              </span>
              <h3 className="relative mt-6 font-display text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="relative mt-3 leading-relaxed text-slate-600">{item.text}</p>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-background/60 px-3 py-1 text-sm text-slate-700 dark:border-white/10"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </TiltCard>,
        ),
      )}
    </div>
  );
}
