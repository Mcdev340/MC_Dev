import { pricingItems } from "./pricing";

export type FaqItem = {
  id: string;
  question: string;
  /** La réponse directe, en une phrase. */
  answer: string;
  /** Les précisions, affichées en liste sous la réponse. */
  details?: string[];
};

/** « Site Essentiel : 2 à 3 semaines », lu dans les tarifs pour rester à jour. */
function offerDelays(offerIds: string[]): string[] {
  return offerIds.flatMap((offerId) => {
    const offer = pricingItems.find((item) => item.id === offerId);
    return offer ? [`${offer.title} : ${offer.delay}.`] : [];
  });
}

export const faqItems: FaqItem[] = [
  {
    id: "propriete",
    question: "Le site m'appartient-il vraiment ?",
    answer: "Oui, à 100 %. Tout est à votre nom.",
    details: [
      "Le nom de domaine est enregistré à votre nom, pas au mien.",
      "À la livraison, je vous remets tous les accès, le code et un petit guide.",
      "Vous restez libre de confier la suite à qui vous voulez.",
    ],
  },
  {
    id: "delais",
    question: "Combien de temps faut-il ?",
    answer: "Le plus souvent, entre 2 et 6 semaines.",
    details: [
      ...offerDelays(["site-essentiel", "site-business", "assistant-whatsapp", "pack-presence"]),
      "Le délai exact est écrit dans le devis, envoyé sous 48 h.",
    ],
  },
  {
    id: "paiement",
    question: "Comment se passe le paiement ?",
    answer: "En 2 fois : 50 % au démarrage, 50 % à la livraison.",
    details: [
      "Par Wave, Orange Money ou virement.",
      "Le solde n'est demandé qu'après votre validation finale.",
    ],
  },
  {
    id: "frais",
    question: "Y a-t-il des frais après la livraison ?",
    answer: "Seulement ce qu'il faut pour garder le site en ligne.",
    details: [
      "L'hébergement et le nom de domaine.",
      "Pour l'assistant WhatsApp, les abonnements aux outils (API WhatsApp, IA).",
      "Le suivi mensuel, si vous le choisissez : à partir de 25 000 FCFA par mois, sans engagement long.",
      "Tout est indiqué dans le devis : pas de mauvaise surprise.",
    ],
  },
  {
    id: "probleme",
    question: "Et si j'ai un problème après la mise en ligne ?",
    answer: "Je reste là après la livraison.",
    details: [
      "Les corrections sont offertes pendant 30 jours.",
      "Ensuite, le suivi mensuel couvre l'hébergement, les mises à jour et la sécurité.",
      "Vous me joignez directement sur WhatsApp, sans passer par un standard.",
    ],
  },
  {
    id: "modifier",
    question: "Pourrai-je modifier mon site moi-même ?",
    answer: "Oui, si vous le souhaitez.",
    details: [
      "Je vous forme à modifier vos textes et vos photos.",
      "Le petit guide remis à la livraison reprend les gestes de base.",
      "Pour les changements plus importants, je reste joignable.",
    ],
  },
  {
    id: "wolof",
    question: "L'assistant WhatsApp comprend-il le wolof et les vocaux ?",
    answer: "Oui, les deux.",
    details: [
      "Il répond en français ou en wolof.",
      "Il comprend les messages vocaux de vos clients.",
      "Il répond 24 h/24 et peut prendre des commandes ou des rendez-vous.",
      "Il passe la main à votre équipe quand c'est nécessaire.",
    ],
  },
  {
    id: "contenu",
    question: "Je n'ai pas de logo ni de textes, est-ce un problème ?",
    answer: "Non, pas du tout.",
    details: [
      "Tout part d'un échange de 30 minutes sur votre activité.",
      "Je vous aide ensuite à rédiger vos textes.",
      "Pour le logo, je peux vous recommander un graphiste.",
    ],
  },
];

/** La réponse complète en texte suivi (données structurées pour Google). */
export function faqAnswerText(item: FaqItem): string {
  return [item.answer, ...(item.details ?? [])].join(" ");
}

/** Les 3 questions reprises en bas de la page Tarifs. */
export const pricingFaqIds = ["propriete", "paiement", "frais"];
