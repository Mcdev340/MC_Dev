import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type CtaBannerProps = {
  title: string;
  text: string;
  /** Les boutons d'action. */
  children: ReactNode;
};

/** Bandeau d'appel à l'action en bas de page, sur fond bleu nuit. */
export function CtaBanner({ title, text, children }: CtaBannerProps) {
  return (
    <section className="section">
      <div className="container-page">
        <Reveal>
          <div className="hero-gradient rounded-3xl px-6 py-10 sm:p-12 text-center text-white shadow-lift">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              {title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              {text}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
