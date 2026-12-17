import { tr, type Lang } from "@/lib/i18n";
import { getPricingItems } from "./pricing";

export type FaqItem = {
  id: string;
  question: string;
  /** La réponse directe, en une phrase. */
  answer: string;
  /** Les précisions, affichées en liste sous la réponse. */
  details?: string[];
};

/** « Site Essentiel : 2 à 3 semaines », lu dans les tarifs pour rester à jour. */
function offerDelays(lang: Lang, offerIds: string[]): string[] {
  const pricingItems = getPricingItems(lang);
  const separator = lang === "en" ? ": " : " : ";
  return offerIds.flatMap((offerId) => {
    const offer = pricingItems.find((item) => item.id === offerId);
    return offer ? [`${offer.title}${separator}${offer.delay}.`] : [];
  });
}

export function getFaqItems(lang: Lang): FaqItem[] {
  const t = tr(lang);
  return [
    {
      id: "propriete",
      question: t("Le site m'appartient-il vraiment ?", "Does the website really belong to me?"),
      answer: t("Oui, à 100 %. Tout est à votre nom.", "Yes, 100%. Everything is in your name."),
      details: t(
        [
          "Le nom de domaine est enregistré à votre nom, pas au mien.",
          "À la livraison, je vous remets tous les accès, le code et un petit guide.",
          "Vous restez libre de confier la suite à qui vous voulez.",
        ],
        [
          "The domain name is registered in your name, not mine.",
          "On delivery, I hand over all access details, the code and a short guide.",
          "You remain free to hand the next steps to whoever you want.",
        ],
      ),
    },
    {
      id: "delais",
      question: t("Combien de temps faut-il ?", "How long does it take?"),
      answer: t("Le plus souvent, entre 2 et 6 semaines.", "Usually between 2 and 6 weeks."),
      details: [
        ...offerDelays(lang, ["site-essentiel", "site-business", "assistant-whatsapp", "pack-presence"]),
        t(
          "Le délai exact est écrit dans le devis, envoyé sous 48 h.",
          "The exact timeline is written in the quote, sent within 48 h.",
        ),
      ],
    },
    {
      id: "paiement",
      question: t("Comment se passe le paiement ?", "How does payment work?"),
      answer: t(
        "En 2 fois : 50 % au démarrage, 50 % à la livraison.",
        "In 2 installments: 50% at the start, 50% on delivery.",
      ),
      details: t(
        [
          "Par Wave, Orange Money ou virement.",
          "Le solde n'est demandé qu'après votre validation finale.",
        ],
        [
          "By Wave, Orange Money or bank transfer.",
          "The balance is only requested after your final approval.",
        ],
      ),
    },
    {
      id: "frais",
      question: t("Y a-t-il des frais après la livraison ?", "Are there any costs after delivery?"),
      answer: t(
        "Seulement ce qu'il faut pour garder le site en ligne.",
        "Only what it takes to keep the website online.",
      ),
      details: t(
        [
          "L'hébergement et le nom de domaine.",
          "Pour l'assistant WhatsApp, les abonnements aux outils (API WhatsApp, IA).",
          "Le suivi mensuel, si vous le choisissez : à partir de 25 000 FCFA par mois, sans engagement long.",
          "Tout est indiqué dans le devis : pas de mauvaise surprise.",
        ],
        [
          "Hosting and the domain name.",
          "For the WhatsApp assistant, the tool subscriptions (WhatsApp API, AI).",
          "Monthly support, if you choose it: from 25,000 FCFA per month, with no long-term commitment.",
          "Everything is stated in the quote: no nasty surprises.",
        ],
      ),
    },
    {
      id: "probleme",
      question: t(
        "Et si j'ai un problème après la mise en ligne ?",
        "What if I have a problem after launch?",
      ),
      answer: t("Je reste là après la livraison.", "I'm still around after delivery."),
      details: t(
        [
          "Les corrections sont offertes pendant 30 jours.",
          "Ensuite, le suivi mensuel couvre l'hébergement, les mises à jour et la sécurité.",
          "Vous me joignez directement sur WhatsApp, sans passer par un standard.",
        ],
        [
          "Fixes are free for 30 days.",
          "After that, monthly support covers hosting, updates and security.",
          "You reach me directly on WhatsApp, with no call center in between.",
        ],
      ),
    },
    {
      id: "modifier",
      question: t(
        "Pourrai-je modifier mon site moi-même ?",
        "Will I be able to edit my website myself?",
      ),
      answer: t("Oui, si vous le souhaitez.", "Yes, if you want to."),
      details: t(
        [
          "Je vous forme à modifier vos textes et vos photos.",
          "Le petit guide remis à la livraison reprend les gestes de base.",
          "Pour les changements plus importants, je reste joignable.",
        ],
        [
          "I train you to edit your texts and photos.",
          "The short guide handed over on delivery covers the basics.",
          "For bigger changes, I remain reachable.",
        ],
      ),
    },
    {
      id: "wolof",
      question: t(
        "L'assistant WhatsApp comprend-il le wolof et les vocaux ?",
        "Does the WhatsApp assistant understand Wolof and voice notes?",
      ),
      answer: t("Oui, les deux.", "Yes, both."),
      details: t(
        [
          "Il répond en français ou en wolof.",
          "Il comprend les messages vocaux de vos clients.",
          "Il répond 24 h/24 et peut prendre des commandes ou des rendez-vous.",
          "Il passe la main à votre équipe quand c'est nécessaire.",
        ],
        [
          "It replies in French or in Wolof.",
          "It understands your customers' voice notes.",
          "It replies 24/7 and can take orders or appointments.",
          "It hands over to your team when needed.",
        ],
      ),
    },
    {
      id: "contenu",
      question: t(
        "Je n'ai pas de logo ni de textes, est-ce un problème ?",
        "I don't have a logo or any texts. Is that a problem?",
      ),
      answer: t("Non, pas du tout.", "No, not at all."),
      details: t(
        [
          "Tout part d'un échange de 30 minutes sur votre activité.",
          "Je vous aide ensuite à rédiger vos textes.",
          "Pour le logo, je peux vous recommander un graphiste.",
        ],
        [
          "It all starts with a 30-minute conversation about your business.",
          "Then I help you write your texts.",
          "For the logo, I can recommend a graphic designer.",
        ],
      ),
    },
  ];
}

/** La réponse complète en texte suivi (données structurées pour Google). */
export function faqAnswerText(item: FaqItem): string {
  return [item.answer, ...(item.details ?? [])].join(" ");
}

/** Les 3 questions reprises en bas de la page Tarifs. */
export const pricingFaqIds = ["propriete", "paiement", "frais"];
