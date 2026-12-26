import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type CtaBannerProps = {
  title: string;
  text: string;
  /** Les boutons d'action. */
  children: ReactNode;
};

/** Bandeau d'appel à l'action en bas de page, sur fond sombre néon. */
export function CtaBanner({ title, text, children }: CtaBannerProps) {
  return (
    <section className="section">
      <div className="container-page">
        <Reveal>
          <div className="hero-gradient on-dark relative isolate overflow-hidden rounded-[2rem] border border-white/10 px-6 py-14 text-center text-white shadow-lift sm:px-12 sm:py-20">
            <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden />
            {/* Anneaux et halos décoratifs */}
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-neon/20 motion-safe:animate-spin-slow" aria-hidden />
            <div className="pointer-events-none absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full bg-cta/30 blur-3xl motion-safe:animate-glow" aria-hidden />
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
              {text}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
