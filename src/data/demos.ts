/** Textes des petites démos animées des trois métiers (components/demos). */
import { tr, type Lang } from "@/lib/i18n";

export function getDemoLabels(lang: Lang) {
  const t = tr(lang);
  return {
    web: {
      description: t(
        "Démo : une page web se construit, interroge l'API et la base de données, puis affiche les résultats.",
        "Demo: a web page builds itself, queries the API and the database, then displays the results.",
      ),
      api: "API",
      database: t("Données", "Data"),
      status: "200 OK",
    },
    mobile: {
      description: t(
        "Démo : un paiement validé sur téléphone confirme la commande et prévient le livreur.",
        "Demo: a payment made on a phone confirms the order and notifies the courier.",
      ),
      title: t("Commande", "Order"),
      pay: t("Payer", "Pay"),
      paid: t("Payé", "Paid"),
      events: [
        t("Commande reçue", "Order received"),
        t("Paiement confirmé", "Payment confirmed"),
        t("Livreur prévenu", "Courier notified"),
      ],
    },
    ai: {
      description: t(
        "Démo : un agent IA reçoit la question d'un client, consulte ses outils et répond.",
        "Demo: an AI agent receives a customer's question, checks its tools and replies.",
      ),
      question: t("Où est ma commande ?", "Where is my order?"),
      answer: t("En route, livrée à 15 h.", "On its way, arriving at 3 pm."),
      agent: "Agent",
      tools: [t("Suivi", "Tracking"), t("Clients", "Customers"), t("E-mail", "Email")],
    },
  };
}

export type DemoLabels = ReturnType<typeof getDemoLabels>;
