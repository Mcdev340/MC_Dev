import type { Metadata } from "next";
import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";
import { ProjectImage } from "@/components/portfolio/ProjectImage";

export const metadata: Metadata = {
  title: "Consultant en solutions digitales & performance – Sites vitrines, apps web, automatisation",
  description:
    "Moussa Corréa, consultant en solutions digitales & performance à Dakar (Sénégal). Création de sites vitrines, applications web, automatisation pour PME et entrepreneurs. Next.js, React, Django.",
  openGraph: {
    title: "Moussa Corréa – Consultant en solutions digitales & performance | Dakar, Sénégal",
    description:
      "Sites vitrines, applications web, automatisation. Consultant en solutions digitales & performance à Dakar pour PME et startups.",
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
              Des solutions web qui transforment vos idées en résultats concrets.
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-xl">
              Passionné par le codage, l&apos;intelligence artificielle et l&apos;analyse de
              données, je conçois des solutions innovantes, optimise vos processus
              et interprète vos données pour des insights pertinents. Une approche
              rigoureuse, créative et orientée résultats.
            </p>
            <div className="flex flex-wrap items-center gap-3 gap-y-2">
              <Link href="/contact" className="btn-primary text-sm">
                {CTA_PRIMARY_LABEL}
              </Link>
              <Link href="/portfolio" className="btn-ghost text-sm">
                Voir mes réalisations
              </Link>
            </div>
            <ul className="mt-4 grid gap-2 text-sm text-white/60 sm:text-base sm:grid-cols-2">
              <li>• Méthodologie claire de A à Z</li>
              <li>• Respect strict des délais</li>
              <li>• Optimisé pour la pub & le SEO</li>
              <li>• Suivi et support après livraison</li>
            </ul>
          </div>

          <div className="card p-6 sm:p-8 space-y-5 max-h-[70vh] overflow-y-auto min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/90">
              Ce que je propose
            </h2>
            <div className="space-y-5 text-white/80">
              <div>
                <p className="text-sm font-semibold text-white mb-2">
                  💻 Développement Web
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Création de sites vitrines
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Des sites modernes et professionnels pour renforcer votre
                      image et permettre à vos clients de vous trouver facilement
                      en ligne.
                    </p>
                  </li>
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Sites e-commerce
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Des boutiques en ligne sécurisées et performantes pour
                      vendre vos produits et développer votre chiffre
                      d&apos;affaires.
                    </p>
                  </li>
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Développement d&apos;applications web
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Des solutions sur mesure conçues pour optimiser votre
                      organisation et améliorer votre productivité.
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold text-white mb-2">
                  ⚙️ Automatisation &amp; Solutions Intelligentes
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Automatisation des tâches
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Simplifiez votre travail en automatisant les processus
                      répétitifs afin de gagner du temps et réduire les erreurs.
                    </p>
                  </li>
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Chatbots interactifs
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Améliorez votre relation client grâce à des assistants
                      capables de répondre instantanément aux demandes.
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold text-white mb-2">
                  📊 Data &amp; Aide à la Décision
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Analyse des performances de votre entreprise
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Transformez vos données en indicateurs clairs pour mieux
                      comprendre votre activité et identifier des opportunités de
                      croissance.
                    </p>
                  </li>
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Prévisions et aide à la décision
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Grâce à l&apos;analyse des données, anticipez les tendances
                      et prenez des décisions stratégiques plus efficaces pour
                      votre entreprise.
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold text-white mb-2">
                  🎨 Affiche &amp; Branding
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Création d&apos;affiches et supports visuels
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Des visuels percutants pour vos campagnes, événements et
                      communication en ligne ou imprimée.
                    </p>
                  </li>
                  <li>
                    <span className="font-medium text-white/90">
                      🔹 Branding et identité visuelle
                    </span>
                    <p className="text-white/70 mt-0.5">
                      Cohérence de votre image de marque : logos, charte
                      graphique et supports pour renforcer votre positionnement.
                    </p>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="section border-b border-white/5">
        <div className="container-page space-y-6">
          <h2 className="font-display text-2xl font-semibold">
            Ce que j&apos;apporte à votre projet
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="card p-6 space-y-3">
              <h3 className="text-base font-semibold">Rigueur</h3>
              <p className="text-base text-white/70">
                Code propre, respect des bonnes pratiques et livrables structurés.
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
                Je m&apos;adapte à votre contexte, vos contraintes et vos objectifs
                business.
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
              Une méthode structurée
            </h2>
            <p className="text-base text-white/70">
              Processus clair : audit des besoins, architecture UX, design UI,
              développement, tests, mise en ligne et support. Chaque étape est
              cadrée pour que vous sachiez toujours où en est votre projet.
            </p>
            <ul className="space-y-2 text-base text-white/80">
              <li>• Analyse — Clarification des objectifs et de la cible</li>
              <li>• Stratégie — Priorisation des pages et des actions clés</li>
              <li>• Conception — Maquettes et UX adaptées à votre audience</li>
              <li>• Développement &amp; tests — Site fiable et performant</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-semibold">
              Stack &amp; outils
            </h2>
            <p className="text-base text-white/70">
              Une stack moderne éprouvée, inspirée des meilleures pratiques des
              agences digitales et startups tech.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "React",
                "Next.js",
                "Django",
                "Tailwind CSS",
                "TypeScript",
                "PostgreSQL",
                "API REST",
                "n8n (automatisation)",
                "BI & Data",
                "Excel / SQL",
                "IA",
                "Figma",
                "Canva",
                "Python",
                "Power BI"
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
            Quelques projets représentatifs
          </h2>
          <p className="text-base text-white/70 max-w-2xl">
            Des solutions digitales conçues pour valoriser les entreprises et
            créer de la valeur.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <Link href="/portfolio/bigitalis" className="card overflow-hidden group block">
              <div className="relative h-40 w-full bg-gradient-to-br from-white/5 to-accent/20">
                <ProjectImage
                  src="/projects/Bigitalis/page-1.png"
                  alt="Bigitalis - page d'accueil"
                  className="object-cover rounded-2xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-4 rounded-2xl border border-white/10 bg-background/40/60 group-hover:border-accent/30 transition-colors pointer-events-none" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-accent-soft">Bigitalis</span>
                  <span className="text-white/50">· Site vitrine</span>
                </div>
                <p className="text-sm text-white/70">
                  Site vitrine moderne pour présenter les services de conseil et solutions digitales de Bigitalis.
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
            <Link href="/portfolio/optima-ia" className="card overflow-hidden group block">
              <div className="relative h-40 w-full bg-gradient-to-br from-white/5 to-accent/20">
                <ProjectImage
                  src="/projects/optima-ia/page-1.png"
                  alt="Optima IA - page d'accueil"
                  className="object-cover rounded-2xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-4 rounded-2xl border border-white/10 bg-background/40/60 group-hover:border-accent/30 transition-colors pointer-events-none" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-accent-soft">Optima IA</span>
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
            Pourquoi travailler ensemble ?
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

      {/* Processus résumé + CTA final */}
      <section className="section">
        <div className="container-page">
          <div className="card p-8 md:p-10 space-y-6 text-center max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Un processus simple, transparent et efficace
            </h2>
            <p className="text-base text-white/70">
              De notre premier échange à la mise en ligne, chaque étape est structurée pour
              garantir un projet fluide, sans surprise et parfaitement maîtrisé.
            </p>
            <div className="grid gap-2 text-sm text-white/75 md:grid-cols-2 md:gap-3 max-w-xl mx-auto text-left">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-accent-soft">✔</span>
                <p>Vision claire et partagée dès le départ.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-accent-soft">✔</span>
                <p>Points d’échange réguliers pour valider chaque étape.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-accent-soft">✔</span>
                <p>Planning réaliste, délais et livrables cadrés.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-accent-soft">✔</span>
                <p>Accompagnement jusqu’au lancement, puis pour les ajustements.</p>
              </div>
            </div>
            <p className="text-base font-medium text-white mt-4">
              Votre projet avance avec méthode, transparence et sérénité.
            </p>
            <div className="flex flex-col items-center gap-3 pt-2 md:flex-row md:justify-center">
              <Link
                href="/processus"
                className="inline-block text-base font-medium text-accent-soft hover:underline"
              >
                Voir le détail du processus
              </Link>
              <Link href="/contact" className="btn-primary text-sm">
                {CTA_PRIMARY_LABEL}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

