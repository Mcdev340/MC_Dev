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
      <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden />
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
    <dl className="flex flex-wrap gap-x-12 gap-y-6 border-t border-white/15 pt-7">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse">
          <dt className="mt-1 text-sm text-blue-100">{item.label}</dt>
          <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
