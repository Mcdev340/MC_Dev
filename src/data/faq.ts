export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "propriete",
    question: "Le site m'appartient-il vraiment ?",
    answer:
      "Oui. Le nom de domaine est enregistré à votre nom, et je vous remets tous les accès et le code à la livraison.",
  },
  {
    id: "delais",
    question: "Combien de temps faut-il ?",
    answer:
      "2 à 3 semaines pour un site vitrine, 2 à 4 semaines pour un assistant WhatsApp. Le délai exact est écrit dans le devis.",
  },
  {
    id: "paiement",
    question: "Comment se passe le paiement ?",
    answer:
      "50 % au démarrage, 50 % à la livraison, par Wave, Orange Money ou virement.",
  },
  {
    id: "frais",
    question: "Y a-t-il des frais après la livraison ?",
    answer:
      "Seulement l'hébergement, le nom de domaine et, si vous le choisissez, le suivi mensuel. Tout est indiqué dans le devis.",
  },
  {
    id: "probleme",
    question: "Et si j'ai un problème après la mise en ligne ?",
    answer:
      "Les corrections sont offertes pendant 30 jours. Ensuite, le suivi mensuel couvre les mises à jour et la sécurité.",
  },
  {
    id: "modifier",
    question: "Pourrai-je modifier mon site moi-même ?",
    answer:
      "Oui, si vous le souhaitez : je vous forme à modifier vos textes et vos photos.",
  },
  {
    id: "wolof",
    question: "L'assistant WhatsApp comprend-il le wolof et les vocaux ?",
    answer:
      "Oui. Il répond en français ou en wolof et comprend les messages vocaux. Il passe la main à votre équipe quand c'est nécessaire.",
  },
  {
    id: "contenu",
    question: "Je n'ai pas de logo ni de textes, est-ce un problème ?",
    answer:
      "Non. Je vous aide à rédiger vos textes, et je peux vous recommander un graphiste pour le logo.",
  },
];

/** Les 3 questions reprises en bas de la page Tarifs. */
export const pricingFaqIds = ["propriete", "paiement", "frais"];
