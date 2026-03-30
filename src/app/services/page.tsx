import type { Metadata } from "next";
import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";


export const metadata: Metadata = {
  title: "Services – Création de sites web & automatisation à Dakar",
  description:
    "Développeur web freelance à Dakar : création de sites vitrines et e-commerce avec Next.js, développement d’applications web sur mesure, automatisation des processus et data pour PME et entrepreneurs au Sénégal."
};

const servicesGrid = [
  {
    title: "Développement Web",
    emoji: "💻",
    intro: "Créez une présence digitale solide et évolutive",
    description:
      "Je conçois des plateformes modernes, rapides et sécurisées, pensées pour offrir une excellente expérience utilisateur et soutenir vos objectifs commerciaux.",
    items: [
      {
        title: "Sites vitrines professionnels",
        description:
          "Offrez à votre entreprise une image crédible avec un site élégant, optimisé pour le SEO et adapté à tous les écrans."
      },
      {
        title: "Plateformes e-commerce performantes",
        description:
          "Vendez en ligne avec une boutique fiable, sécurisée et conçue pour maximiser vos conversions."
      },
      {
        title: "Applications web sur mesure",
        description:
          "Digitalisez vos processus avec des outils adaptés à votre organisation pour gagner en efficacité et en productivité."
      }
    ]
  },
  {
    title: "Automatisation & Solutions Intelligentes",
    emoji: "⚙️",
    intro: "Travaillez plus intelligemment, pas plus dur",
    description:
      "J'intègre des solutions capables de réduire les tâches manuelles, limiter les erreurs et améliorer la réactivité de votre entreprise.",
    items: [
      {
        title: "Automatisation des processus",
        description:
          "Optimisez vos opérations grâce à des workflows intelligents qui vous font gagner un temps précieux."
      },
      {
        title: "Chatbots nouvelle génération",
        description:
          "Offrez une assistance instantanée à vos clients et améliorez leur expérience 24/7."
      },
      {
        title: "Agent IA pour répondre sur WhatsApp",
        description:
          "Un assistant conversationnel connecté à WhatsApp pour qualifier les demandes, répondre aux questions fréquentes et orienter vos prospects — même en dehors de vos horaires."
      }
    ]
  },
  {
    title: "Data & Aide à la Décision",
    emoji: "📊",
    intro: "Transformez vos données en avantage stratégique",
    description:
      "Les données sont un levier puissant lorsqu'elles sont bien exploitées. Je vous aide à les structurer, les analyser et en extraire des insights utiles.",
    items: [
      {
        title: "Analyse de performance",
        description:
          "Identifiez ce qui fonctionne, détectez les axes d'amélioration et pilotez votre activité avec précision."
      },
      {
        title: "Prévisions stratégiques",
        description:
          "Anticipez les tendances et prenez des décisions éclairées grâce à des modèles d'analyse avancés."
      }
    ],
    footer: "Passez d'une gestion intuitive à une gestion pilotée par la donnée."
  },
  {
    title: "Affiche & Branding",
    emoji: "🎨",
    intro: "Une image de marque cohérente et professionnelle",
    description:
      "Je vous accompagne sur la création d'affiches, supports visuels et l'identité de marque pour que votre entreprise soit reconnue et mémorable.",
    items: [
      {
        title: "Création d'affiches et supports visuels",
        description:
          "Visuels percutants pour vos campagnes, événements et communication en ligne ou imprimée."
      },
      {
        title: "Branding et identité visuelle",
        description:
          "Logos, charte graphique et supports cohérents pour renforcer votre positionnement et votre crédibilité."
      }
    ]
  }
];

const whyChooseMe = [
  "Approche orientée résultats",
  "Communication claire et transparente",
  "Respect des délais",
  "Solutions évolutives",
  "Accompagnement personnalisé"
];

const clientTypes = [
  "Startups",
  "PME",
  "Entrepreneurs",
  "Commerçants",
  "Organisations"
];

export default function ServicesPage() {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page space-y-16 md:space-y-20">
        {/* HERO */}
        <header className="space-y-6 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white tracking-tight">
            Services : création de sites web, applications et automatisation à Dakar.
          </h1>
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
            Je conçois des sites vitrines professionnels, des boutiques en ligne et des applications web sur mesure,
            puis j&apos;automatise vos processus et mets vos données au service de vos décisions pour faire grandir
            votre entreprise au Sénégal.
          </p>
        </header>

        {/* Services en cartes (grid 2x2) */}
        <section className="space-y-10" aria-labelledby="services-title">
          <h2 id="services-title" className="sr-only">
            Services de création de sites web, automatisation et data
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {servicesGrid.map((service) => (
              <article
                key={service.title}
                className="card p-6 sm:p-8 space-y-5 flex flex-col"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl" aria-hidden>
                    {service.emoji}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {service.title}
                  </h2>
                </div>
                <p className="text-base font-medium text-white/90">
                  {service.intro}
                </p>
                <p className="text-base text-white/70 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-4 flex-1">
                  {service.items.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="text-accent-soft shrink-0 mt-0.5" aria-hidden>
                        ✔
                      </span>
                      <div>
                        <p className="font-medium text-white/90">
                          {item.title}
                        </p>
                        <p className="text-sm text-white/70 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                {"footer" in service && service.footer && (
                  <p className="text-base text-accent-soft font-medium border-l-2 border-accent pl-4 pt-2">
                    {service.footer}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Pourquoi travailler avec moi ? */}
        <section className="space-y-6" aria-labelledby="why-choose-title">
          <h2 id="why-choose-title" className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Pourquoi me confier la création de votre site web ?
          </h2>
          <div className="card p-6 sm:p-8 space-y-6">
            <ul className="grid gap-3 sm:grid-cols-2 text-base text-white/80">
              {whyChooseMe.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="text-accent-soft" aria-hidden>✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg text-white/90 font-medium border-l-4 border-accent pl-5">
              Vous ne faites pas appel à un simple développeur, mais à un partenaire engagé dans la réussite de votre projet.
            </p>
          </div>
        </section>

        {/* Types de clients */}
        <section className="space-y-6" aria-labelledby="clients-title">
          <h2 id="clients-title" className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Types de clients que j&apos;accompagne
          </h2>
          <div className="flex flex-wrap gap-3">
            {clientTypes.map((type) => (
              <span
                key={type}
                className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-base font-medium text-white/90"
              >
                {type}
              </span>
            ))}
          </div>
        </section>

        {/* Processus (lien vers la page dédiée) */}
        <section className="space-y-6" aria-labelledby="processus-title">
          <h2 id="processus-title" className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Processus de création de site web
          </h2>
          <p className="text-base text-white/70 leading-relaxed max-w-2xl">
            Une méthode claire, du premier échange à la mise en ligne, pour que vous sachiez toujours où en est votre projet
            de site web ou d&apos;application.
          </p>
          <Link
            href="/processus"
            className="btn-ghost inline-flex"
          >
            Découvrir ma méthode
          </Link>
        </section>

        {/* CTA */}
        <div
          className="border-2 border-accent/30 rounded-2xl p-8 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          aria-label="Appel à l'action"
        >
          <div className="space-y-2">
            <p className="text-xl font-semibold text-white">
              Parlez-moi de votre projet
            </p>
            <p className="text-base text-white/80">
              Chaque collaboration commence par une compréhension précise de vos besoins.
            </p>
            <p className="text-base text-white/70">
              Discutons de vos objectifs et construisons ensemble une solution performante.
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
