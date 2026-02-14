import type { Metadata } from "next";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";
import Link from "next/link";
import { getProjectsSortedByFeatured } from "@/data/projects";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio – Solutions digitales & réalisations | Moussa Corréa",
  description:
    "Plateforme éducative Kanate, logiciel comptable ATAABA : développement FullStack, React, Django, APIs, automatisation et résultats mesurables."
};

export default function PortfolioPage() {
  const sortedProjects = getProjectsSortedByFeatured();

  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page max-w-6xl mx-auto space-y-12 md:space-y-16">
        {/* Hero */}
        <header className="space-y-6 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white tracking-tight">
            Portfolio
          </h1>
          <p className="text-lg text-white/80 leading-relaxed">
            Des solutions digitales conçues pour créer de la valeur, améliorer la
            performance et accompagner la croissance des entreprises.
          </p>
        </header>

        <PortfolioGrid projects={sortedProjects} />

        {/* CTA */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 space-y-4">
          <h2 className="font-display text-xl md:text-2xl font-semibold text-white">
            Vous avez un projet similaire ?
          </h2>
          <p className="text-base text-white/70 leading-relaxed max-w-2xl">
            Que vous souhaitiez créer une plateforme digitale, développer un
            logiciel métier, automatiser vos processus ou lancer votre site
            professionnel — discutons-en.
          </p>
          <Link href="/contact" className="btn-primary inline-flex text-sm mt-4">
            {CTA_PRIMARY_LABEL}
          </Link>
        </div>
      </div>
    </div>
  );
}
