import type { ReactNode } from "react";
import { KineticText } from "./KineticText";

type PageHeroProps = {
  /** Nom de la page, au-dessus du titre. */
  eyebrow: string;
  title: string;
  /** Fin du titre, mise en couleur. */
  accent?: string;
  lead: string;
  /** Contenu sous le texte : chiffres clés, boutons… */
  children?: ReactNode;
};

/** Haut de page sombre des pages intérieures, dans le style de l'accueil. */
export function PageHero({ eyebrow, title, accent, lead, children }: PageHeroProps) {
  return (
    <section className="hero-gradient on-dark relative isolate overflow-hidden text-white">
      <div className="container-page relative py-16 sm:py-24">
        <p className="eyebrow motion-safe:animate-fade-up">{eyebrow}</p>
        <h1 className="kt-auto mt-4 max-w-5xl text-balance font-display text-[clamp(2.25rem,1.2rem+4.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]">
          <KineticText text={title} accent={accent} />
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100 motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
          {lead}
        </p>
        {children && (
          <div className="mt-10 motion-safe:animate-fade-up motion-safe:[animation-delay:420ms]">{children}</div>
        )}
      </div>
    </section>
  );
}

export type HeroFact = { value: string; label: string };

/** Rangée de chiffres clés, à placer dans un PageHero. */
export function HeroFacts({ items }: { items: HeroFact[] }) {
  return (
    <dl className="grid max-w-2xl grid-cols-3 gap-2.5 sm:gap-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end rounded-2xl bg-white/[0.07] px-3 py-4 sm:p-5">
          <dt className="mt-1 text-sm text-blue-100">{item.label}</dt>
          <dd className="font-display whitespace-nowrap text-2xl font-bold tracking-tight min-[380px]:text-3xl sm:text-4xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
