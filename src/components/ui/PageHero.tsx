import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type PageHeroProps = {
  icon: IconName;
  /** Petite étiquette au-dessus du titre. */
  eyebrow: string;
  /** Titre principal ; mettre la fin en `text-neon` pour la faire ressortir. */
  title: ReactNode;
  lead: string;
  /** Contenu sous le texte : chiffres clés, liens vers les thèmes… */
  children?: ReactNode;
};

/** Haut de page sombre néon des pages intérieures, dans le style de l'accueil. */
export function PageHero({ icon, eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="hero-gradient on-dark relative isolate overflow-hidden text-white">
      <div className="bg-grid absolute inset-0 -z-10 opacity-70" aria-hidden />
      {/* Halos et anneau décoratifs */}
      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-neon/20 blur-3xl motion-safe:animate-glow" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-cta/30 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-1/2 -z-10 h-96 w-96 -translate-y-1/2 rounded-full border border-white/10 max-md:hidden motion-safe:animate-spin-slow" aria-hidden />

      <div className="container-page relative py-14 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20 motion-safe:animate-fade-up">
            <Icon name={icon} className="h-4 w-4 text-neon" />
            {eyebrow}
          </p>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            {lead}
          </p>
          {children && (
            <div className="mt-8 motion-safe:animate-fade-up motion-safe:[animation-delay:360ms]">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export type HeroFact = { value: string; label: string };

/** Rangée de chiffres clés, à placer dans un PageHero. */
export function HeroFacts({ items }: { items: HeroFact[] }) {
  return (
    <dl className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col-reverse rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/15 backdrop-blur-sm"
        >
          <dt className="text-sm text-blue-50">{item.label}</dt>
          <dd className="font-display text-2xl sm:text-3xl font-extrabold text-neon">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
