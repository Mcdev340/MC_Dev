import type { ReactNode } from "react";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

type CtaBannerProps = {
  title: string;
  text: string;
  /** Les boutons d'action. */
  children: ReactNode;
};

/** Bandeau d'appel à l'action en bas de page, toujours sombre. */
export function CtaBanner({ title, text, children }: CtaBannerProps) {
  return (
    <section className="section">
      <div className="container-page">
        <Reveal>
          <div className="hero-gradient on-dark relative isolate grid gap-9 overflow-hidden rounded-2xl px-6 py-12 text-white sm:px-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <div className="bg-grid absolute inset-0 -z-10 opacity-50" aria-hidden />
            <div>
              <h2 className="text-balance font-display text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl">
                <KineticText text={title} />
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
