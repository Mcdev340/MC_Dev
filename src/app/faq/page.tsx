import type { Metadata } from "next";
import Link from "next/link";


export const metadata: Metadata = {
  title: "FAQ – Questions fréquentes avant de travailler ensemble",
  description:
    "Délais, budget, maintenance, hébergement, paiements, propriété du site : transparence et cadre structuré pour lancer votre projet.",
};

const faqs = [
  {
    emoji: "⏳",
    category: "Délais",
    question: "Quels sont les délais pour un site vitrine ?",
    content: [
      "Un site vitrine professionnel est généralement livré en 2 à 4 semaines, selon le niveau de personnalisation.",
      "Dès le lancement, vous recevez un planning précis pour suivre chaque étape du projet.",
    ],
    highlight: "Objectif : aller vite, sans jamais sacrifier la qualité.",
  },
  {
    emoji: "💰",
    category: "Budget",
    question: "Quel budget prévoir ?",
    content: ["Chaque projet étant unique, le tarif dépend :"],
    list: [
      "du nombre de pages",
      "des fonctionnalités",
      "du niveau de design",
      "des intégrations",
    ],
    contentAfter:
      "Après échange, je vous remets un devis clair, détaillé et sans frais cachés.",
    highlight:
      "Votre site n'est pas une dépense — c'est un levier de croissance.",
  },
  {
    emoji: "🛠️",
    category: "Maintenance",
    question: "Proposez-vous un accompagnement après la mise en ligne ?",
    content: ["Oui. Je peux assurer :"],
    list: ["mises à jour", "optimisations", "corrections", "support"],
    highlight:
      "Vous vous concentrez sur votre business, je veille à la performance de votre site.",
  },
  {
    emoji: "🌐",
    category: "Hébergement",
    question: "Qui gère l'hébergement et le nom de domaine ?",
    content: [
      "Je vous guide vers les solutions les plus fiables et peux gérer toute la configuration.",
    ],
    highlight:
      "Vous restez propriétaire à 100% de votre domaine, de votre hébergement et de vos accès. Aucune dépendance.",
  },
  {
    emoji: "💳",
    category: "Paiement",
    question: "Comment se déroule le règlement ?",
    content: ["Le paiement est structuré pour sécuriser la collaboration :"],
    list: [
      "acompte au démarrage",
      "paiement intermédiaire",
      "solde à la livraison",
    ],
    highlight: "Un cadre clair pour une relation professionnelle.",
  },
  {
    emoji: "🔐",
    category: "Propriété",
    question: "Suis-je propriétaire de mon site ?",
    content: ["Oui — totalement.", "À la livraison, vous détenez :"],
    list: ["le site", "les accès", "la base de données", "vos contenus"],
    highlight: "Votre projet vous appartient.",
  },
  {
    emoji: "✏️",
    category: "Modifications",
    question: "Puis-je demander des ajustements ?",
    content: [
      "Bien sûr.",
      "Des ajustements sont prévus pendant le projet afin de garantir un résultat parfaitement aligné avec vos attentes.",
      "Et après la mise en ligne, je reste disponible pour faire évoluer votre plateforme.",
    ],
    highlight: "Mon objectif : une solution durable.",
  },
];

export default function FAQPage() {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page space-y-16 md:space-y-20">
        {/* Introduction */}
        <header className="space-y-6 max-w-3xl">
          <div className="mb-2 w-full max-w-[280px] opacity-90">

          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white tracking-tight">
            Questions fréquentes avant de travailler ensemble
          </h1>
          <p className="text-lg text-white/80 leading-relaxed">
            Parce qu&apos;un projet réussi repose sur la clarté dès le départ,
            cette section répond aux interrogations les plus courantes.
          </p>
          <p className="text-base font-medium text-white/95 border-l-4 border-accent pl-5">
            👉 Mon engagement : transparence, cadre structuré et zéro mauvaise
            surprise.
          </p>
        </header>

        {/* FAQ */}
        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((item) => (
            <article key={item.question} className="card p-6 sm:p-8 space-y-4">
              <p className="text-sm font-semibold text-accent-soft uppercase tracking-wide">
                {item.emoji} {item.category}
              </p>
              <h2 className="font-display text-xl font-semibold text-white">
                {item.question}
              </h2>
              <div className="space-y-3 text-base text-white/80 leading-relaxed">
                {item.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {item.list && (
                  <ul className="space-y-2">
                    {item.list.map((entry) => (
                      <li key={entry} className="flex gap-3">
                        <span className="text-accent-soft shrink-0">✔️</span>
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {"contentAfter" in item && item.contentAfter && (
                  <p>{item.contentAfter}</p>
                )}
                {item.highlight && (
                  <p className="font-medium text-white/95 border-l-2 border-accent pl-4 mt-2">
                    👉 {item.highlight}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Phrase finale + CTA */}
        <div
          className="border-2 border-accent/30 rounded-2xl p-8 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          aria-label="Appel à l'action"
        >
          <div className="space-y-2">
            <p className="text-lg font-medium text-white/95 border-l-2 border-accent pl-4">
              👉 Une autre question ? Discutons-en.
            </p>
            <p className="text-base text-white/80">
              Chaque projet commence par une conversation.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Parler de mon projet
          </Link>
        </div>
      </div>
    </div>
  );
}
