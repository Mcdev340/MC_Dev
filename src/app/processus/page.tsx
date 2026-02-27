import type { Metadata } from "next";
import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Processus – Méthodologie professionnelle",
  description:
    "Une méthodologie en 7 étapes : cadrage stratégique, architecture UX, design UI, développement, tests, mise en ligne et suivi. Transparence et résultats.",
};

const steps = [
  {
    id: 1,
    title: "Cadrage stratégique",
    objective: "comprendre avant de construire.",
    content:
      "Nous analysons ensemble votre activité, vos objectifs, votre positionnement et les attentes de vos utilisateurs afin de définir le rôle exact de votre site dans votre stratégie.",
    items: [
      "Analyse de vos besoins",
      "Identification de votre cible",
      "Définition des fonctionnalités clés",
      "Priorisation des objectifs",
    ],
    result: "un cahier des charges clair et une vision parfaitement alignée.",
  },
  {
    id: 2,
    title: "Architecture & Expérience Utilisateur",
    objective:
      "créer un parcours fluide qui transforme vos visiteurs en clients.",
    content:
      "Je structure les pages et les parcours utilisateurs pour offrir une navigation intuitive et réduire toute friction.",
    items: [
      "Organisation intelligente des pages",
      "Hiérarchisation des contenus",
      "Parcours orientés conversion",
      "Logique UX moderne",
    ],
    result: "une expérience simple, efficace et pensée pour l'action.",
  },
  {
    id: 3,
    title: "Design d'Interface (UI)",
    objective: "valoriser votre image avec un rendu professionnel.",
    content:
      "Votre identité visuelle est traduite dans une interface élégante, moderne et cohérente avec votre positionnement.",
    items: [
      "Design épuré et actuel",
      "Respect de votre charte graphique",
      "Interfaces adaptées mobile et desktop",
      "Approche inspirée des standards startup / SaaS",
    ],
    result: "un site premium qui renforce immédiatement votre crédibilité.",
  },
  {
    id: 4,
    title: "Développement",
    objective: "transformer le design en un site rapide, fiable et évolutif.",
    content:
      "Le développement est réalisé avec des technologies modernes garantissant performance et maintenabilité.",
    items: [
      "Intégration avec Next.js et Tailwind",
      "Code propre et structuré",
      "Optimisation des performances",
      "Animations légères et professionnelles",
      "Mise en place des appels à l'action (CTA)",
    ],
    result: "un site rapide, responsive et prêt pour la production.",
  },
  {
    id: 5,
    title: "Tests & Validation",
    objective: "éliminer les risques avant le lancement.",
    content:
      "Chaque fonctionnalité est testée pour garantir une expérience sans faille.",
    items: [
      "Tests multi-écrans (mobile, tablette, desktop)",
      "Vérification des formulaires et intégrations",
      "Contrôle des performances",
      "Tests d'accessibilité",
      "Correction des anomalies",
    ],
    result: "un site fiable et prêt à accueillir vos premiers utilisateurs.",
  },
  {
    id: 6,
    title: "Mise en ligne sécurisée",
    objective: "lancer votre site dans les meilleures conditions.",
    content:
      "Je prends en charge le déploiement technique ainsi que les configurations essentielles pour assurer sécurité et stabilité.",
    items: [
      "Déploiement sur infrastructure moderne (Vercel)",
      "Configuration du nom de domaine",
      "Activation du HTTPS",
      "Mise en place des outils de suivi (analytics, tracking)",
    ],
    result: "votre site est en ligne, sécurisé et opérationnel.",
  },
  {
    id: 7,
    title: "Suivi & Optimisation",
    objective: "accompagner votre croissance après le lancement.",
    content:
      "Le lancement n'est que le début. Je reste disponible pour ajuster, améliorer et faire évoluer votre site selon vos retours et vos besoins.",
    items: [
      "Corrections rapides si nécessaire",
      "Ajustements UX/UI",
      "Conseils d'amélioration",
      "Possibilités d'évolution",
    ],
    result: "un site qui continue de performer dans le temps.",
  },
];

const transparencyItems = [
  "Visibilité sur chaque étape",
  "Délais maîtrisés",
  "Communication fluide",
  "Aucune mauvaise surprise",
];

export default function ProcessusPage() {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page space-y-16 md:space-y-20">
        {/* Hero */}
        <header className="space-y-6 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white tracking-tight">
            Une méthodologie professionnelle pour sécuriser votre projet et
            garantir un résultat à la hauteur de vos ambitions.
          </h1>
          <p className="text-lg text-white/80 leading-relaxed">
            Créer un site performant ne relève pas du hasard. Chaque étape est
            pensée pour apporter de la clarté, limiter les risques et vous
            offrir une visibilité totale sur l&apos;avancement du projet.
          </p>
          <p className="text-base text-white/90 font-medium border-l-4 border-accent pl-5">
            Mon engagement : un accompagnement structuré, transparent et orienté
            résultats.
          </p>
        </header>

        {/* 7 étapes */}
        <ol className="grid gap-10 md:gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.id} className="card p-6 sm:p-8 space-y-5">
              <p className="text-sm font-semibold text-accent-soft uppercase tracking-wide">
                Étape {step.id.toString().padStart(2, "0")} — {step.title}
              </p>
              <p className="text-base font-medium text-white/90">
                <strong>Objectif :</strong> {step.objective}
              </p>
              <p className="text-base text-white/70 leading-relaxed">
                {step.content}
              </p>
              <ul className="space-y-2">
                {step.items.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-white/85">
                    <span className="text-accent-soft shrink-0">✅</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-accent-soft font-medium">
                <strong>Résultat :</strong> {step.result}
              </p>
            </li>
          ))}
        </ol>

        {/* Une collaboration basée sur la transparence */}
        <section className="space-y-6" aria-labelledby="transparence-title">
          <h2
            id="transparence-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-white"
          >
            Une collaboration basée sur la transparence
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 text-base text-white/85">
            {transparencyItems.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="text-accent-soft">✔️</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <div
          className="border-2 border-accent/30 rounded-2xl p-8 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          aria-label="Appel à l'action"
        >
          <div className="space-y-2">
            <p className="text-xl font-semibold text-white">
              Prêt à concrétiser votre projet ?
            </p>
            <p className="text-base text-white/80">
              Discutons de vos besoins et construisons une solution adaptée à
              vos objectifs.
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
