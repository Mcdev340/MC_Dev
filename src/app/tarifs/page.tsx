import type { Metadata } from "next";
import Link from "next/link";
import { pricingItems } from "@/data/pricing";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";


export const metadata: Metadata = {
  title: "Tarifs – Réalisations et prestations",
  description:
    "Tarifs indicatifs pour sites vitrines, e-commerce, applications web, automatisation, data et affiche & branding. Devis gratuit, sans engagement, à Dakar."
};

export default function TarifsPage() {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page space-y-10 md:space-y-12">
        {/* HERO */}
        <header className="space-y-4 max-w-3xl">
          <div className="mb-2 w-full max-w-[280px] opacity-90">

          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white tracking-tight">
            Tarifs de réalisations
          </h1>
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
            Les montants ci-dessous sont des tarifs de base (« à partir de ») pour les prestations les plus demandées. Chaque projet étant unique, un devis personnalisé précise le coût final après échange sur vos besoins — sans engagement.
          </p>
        </header>

        {/* Grille des tarifs */}
        <section className="space-y-6" aria-labelledby="tarifs-title">
          <h2 id="tarifs-title" className="sr-only">
            Prestations et tarifs
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pricingItems.map((item) => (
              <article
                key={item.id}
                className="card p-5 sm:p-6 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  {item.emoji && (
                    <span className="text-xl sm:text-2xl" aria-hidden>
                      {item.emoji}
                    </span>
                  )}
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  {item.description}
                </p>
                <p className="text-base sm:text-lg font-semibold text-accent-soft">
                  {item.price}
                </p>
                {item.features && item.features.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-white/80 pt-0.5">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="text-accent-soft shrink-0 mt-0.5" aria-hidden>
                          ✔
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Note + CTA */}
        <div
          className="border-2 border-accent/30 rounded-2xl p-6 sm:p-7 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
          aria-label="Devis personnalisé"
        >
          <div className="space-y-1.5">
            <p className="text-xl font-semibold text-white">
              Besoin d&apos;un devis sur mesure ?
            </p>
            <p className="text-base text-white/80">
              Les montants indiqués sont des ordres de grandeur. Après échange sur vos besoins, je vous remets un devis clair, détaillé et sans frais cachés.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            {CTA_PRIMARY_LABEL}
          </Link>
        </div>
      </div>
    </div>
  );
}
