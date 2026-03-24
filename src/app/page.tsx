import type { Metadata } from "next";
import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";
import { ProjectImage } from "@/components/portfolio/ProjectImage";


export const metadata: Metadata = {
  title: "Développeur web freelance à Dakar | MC Dev",
  description:
    "Développeur web & Data Analyst freelance à Dakar (Sénégal). Création de sites vitrines Next.js, applications web sur mesure et automatisations pour PME et entrepreneurs.",
  openGraph: {
    title:
      "Développeur web & Data Analyst à Dakar | Sites vitrines & automatisation",
    description:
      "Sites vitrines modernes, applications web et automatisation des processus pour PME et startups au Sénégal.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="section border-b border-white/5 pt-6 md:pt-8 pb-12 md:pb-16">
        <div className="container-page grid gap-8 sm:gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center min-w-0">
          <div className="space-y-6 min-w-0">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Développeur web freelance à Dakar pour des sites qui génèrent des
              résultats concrets.
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-xl">
              Je crée des sites vitrines et applications web performants avec
              Next.js et React, optimisés pour le référencement naturel et
              pensés pour les PME et entrepreneurs au Sénégal.
            </p>
            <div className="flex flex-wrap items-center gap-3 gap-y-2">
              <Link href="/contact" className="btn-primary text-sm">
                {CTA_PRIMARY_LABEL}
              </Link>
              <Link href="/portfolio" className="btn-ghost text-sm">
                Voir mes réalisations
              </Link>
            </div>
            <div className="pt-2 w-full max-w-sm opacity-90 md:max-w-[400px]">

            </div>
          </div>

          <div className="card p-6 sm:p-8 space-y-5 min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              Ce que je propose
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 text-accent-soft"
                  fill="none"
                  aria-hidden
                >
                  <rect x="6" y="8" width="36" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
                  <path d="M14 38h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M20 32v6M28 32v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-xs text-center text-white/85 font-medium">Sites vitrines</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 text-accent-soft"
                  fill="none"
                  aria-hidden
                >
                  <path d="M10 16h28l-2.5 12h-23z" stroke="currentColor" strokeWidth="2" />
                  <circle cx="19" cy="36" r="2.5" fill="currentColor" />
                  <circle cx="31" cy="36" r="2.5" fill="currentColor" />
                  <path d="M14 12h4l2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-xs text-center text-white/85 font-medium">E-commerce</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 text-accent-soft"
                  fill="none"
                  aria-hidden
                >
                  <rect x="7" y="10" width="34" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M16 22h16M16 28h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="33" cy="20" r="3" fill="currentColor" />
                </svg>
                <p className="text-xs text-center text-white/85 font-medium">Applications web</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 text-accent-soft"
                  fill="none"
                  aria-hidden
                >
                  <path d="M10 34V20M20 34V14M30 34V24M38 34V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M8 38h34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-xs text-center text-white/85 font-medium">Analyse de données</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 text-accent-soft"
                  fill="none"
                  aria-hidden
                >
                  <circle cx="16" cy="18" r="6" stroke="currentColor" strokeWidth="2" />
                  <path d="M24 24l9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <rect x="10" y="30" width="14" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
                </svg>
                <p className="text-xs text-center text-white/85 font-medium">Design &amp; branding</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 48 48"
                  className="w-12 h-12 text-accent-soft"
                  fill="none"
                  aria-hidden
                >
                  <rect x="6" y="12" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
                  <rect x="19" y="12" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
                  <rect x="32" y="12" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M11 20v8h26v-8M24 28v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <rect x="18" y="36" width="12" height="4" rx="2" stroke="currentColor" strokeWidth="2" />
                </svg>
                <p className="text-xs text-center text-white/85 font-medium">Automatisations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="section border-b border-white/5">
        <div className="container-page space-y-6">
          <h2 className="font-display text-2xl font-semibold">
            Ce que j&apos;apporte à votre projet web
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="card p-6 space-y-3">
              <h3 className="text-base font-semibold">Rigueur</h3>
              <p className="text-base text-white/70">
                Code propre, respect des bonnes pratiques et livrables
                structurés.
              </p>
            </div>
            <div className="card p-6 space-y-3">
              <h3 className="text-base font-semibold">Créativité</h3>
              <p className="text-base text-white/70">
                Recherche constante de solutions efficaces et d&apos;angles
                innovants.
              </p>
            </div>
            <div className="card p-6 space-y-3">
              <h3 className="text-base font-semibold">Esprit d&apos;équipe</h3>
              <p className="text-base text-white/70">
                Communication claire et collaboration fluide avec vous et vos
                équipes.
              </p>
            </div>
            <div className="card p-6 space-y-3">
              <h3 className="text-base font-semibold">Adaptabilité</h3>
              <p className="text-base text-white/70">
                Je m&apos;adapte à votre contexte, vos contraintes et vos
                objectifs business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Méthode + Stack */}
      <section className="section border-b border-white/5">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-semibold">
              Une méthode structurée pour votre site web
            </h2>
            <p className="text-base text-white/70">
              Un processus simple, transparent et orienté résultats : vous savez
              exactement ce qui est fait, pourquoi, et à quelle étape se trouve
              votre projet.
            </p>
            <ul className="space-y-2 text-base text-white/80">
              <li>• Analyse du besoin — Clarification des objectifs et de la cible</li>
              <li>• Proposition de solution — Recommandations adaptées à votre activité</li>
              <li>• Design et maquettes — Validation de l&apos;interface avant production</li>
              <li>• Développement — Intégration propre, rapide et responsive</li>
              <li>• Tests et mise en ligne — Vérifications avant publication</li>
              <li>• Suivi et maintenance — Ajustements, évolutions et accompagnement</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-semibold">
              Technologies et outils utilisés pour développer des solutions
              fiables et performantes
            </h2>
            <p className="text-base text-white/70">
              Une sélection d&apos;outils modernes et éprouvés pour garantir
              performance, sécurité et évolutivité, sans complexité inutile.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js",
                "TypeScript",
                "React",
                "PostgreSQL",
                "n8n (automatisation)",
                "BI & Data",
                "Figma",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Aperçu projets */}
      <section className="section border-b border-white/5">
        <div className="container-page space-y-6">
          <h2 className="font-display text-2xl font-semibold">
            Quelques projets web représentatifs
          </h2>
          <p className="text-base text-white/70 max-w-2xl">
            Des solutions digitales conçues pour valoriser les entreprises et
            créer de la valeur.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/portfolio/bigitalis"
              className="card overflow-hidden group block"
            >
              <div className="relative h-40 w-full bg-gradient-to-br from-white/5 to-accent/20">
                <ProjectImage
                  src="/projects/Bigitalis/page-1.png"
                  alt="Site vitrine Bigitalis développé par MC Dev pour un cabinet de conseil"
                  className="object-cover rounded-2xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-4 rounded-2xl border border-white/10 bg-background/40/60 group-hover:border-accent/30 transition-colors pointer-events-none" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-accent-soft">
                    Bigitalis
                  </span>
                  <span className="text-white/50">· Site vitrine</span>
                </div>
                <p className="text-sm text-white/70">
                  Site vitrine moderne pour présenter les services de conseil et
                  solutions digitales de Bigitalis.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["React", "Next.js", "Tailwind CSS"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="pt-2 text-sm font-medium text-accent-soft group-hover:underline">
                  Voir l&apos;étude de cas →
                </p>
              </div>
            </Link>
            <Link
              href="/portfolio/optima-ia"
              className="card overflow-hidden group block"
            >
              <div className="relative h-40 w-full bg-gradient-to-br from-white/5 to-accent/20">
                <ProjectImage
                  src="/projects/optima-ia/page-1.png"
                  alt="Site vitrine Optima IA développé par MC Dev pour une startup en intelligence artificielle"
                  className="object-cover rounded-2xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-4 rounded-2xl border border-white/10 bg-background/40/60 group-hover:border-accent/30 transition-colors pointer-events-none" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-accent-soft">
                    Optima IA
                  </span>
                  <span className="text-white/50">· Site vitrine</span>
                </div>
                <p className="text-sm text-white/70">
                  Site vitrine pour une startup en solutions d&apos;intelligence
                  artificielle. Pages Accueil, Solutions, Équipe, Contact.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["React", "Next.js", "Tailwind CSS"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="pt-2 text-sm font-medium text-accent-soft group-hover:underline">
                  Voir l&apos;étude de cas →
                </p>
              </div>
            </Link>
          </div>
          <div className="flex justify-center pt-2">
            <Link href="/portfolio" className="btn-ghost text-sm">
              Voir tous les projets
            </Link>
          </div>
        </div>
      </section>

      {/* Pourquoi me choisir */}
      <section className="section border-b border-white/5">
        <div className="container-page space-y-6">
          <h2 className="font-display text-2xl font-semibold">
            Pourquoi travailler ensemble sur votre projet digital ?
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="card p-6 space-y-2">
              <p className="text-sm font-semibold text-white">
                🎯 Orientation business
              </p>
              <p className="text-sm text-white/70">
                Chaque décision de design ou de développement sert vos objectifs
                business : visibilité, leads, ventes.
              </p>
            </div>
            <div className="card p-6 space-y-2">
              <p className="text-sm font-semibold text-white">
                🤝 Accompagnement de bout en bout
              </p>
              <p className="text-sm text-white/70">
                Du cadrage à la mise en ligne, vous n&apos;êtes jamais seul : je
                vous guide sur les choix techniques et stratégiques.
              </p>
            </div>
            <div className="card p-6 space-y-2">
              <p className="text-sm font-semibold text-white">
                🧩 Solutions sur mesure
              </p>
              <p className="text-sm text-white/70">
                Pas de template générique : chaque projet est adapté à votre
                secteur, votre audience et vos contraintes.
              </p>
            </div>
            <div className="card p-6 space-y-2">
              <p className="text-sm font-semibold text-white">
                🔍 Communication claire
              </p>
              <p className="text-sm text-white/70">
                Un langage simple, des retours réguliers et une vision partagée
                de l&apos;avancement du projet.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
