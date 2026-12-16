/**
 * Tarifs « à partir de ». Propositions à ajuster après les premiers clients.
 */

export type PricingItem = {
  id: string;
  title: string;
  included: string;
  price: string;
  delay: string;
  /** Mise en avant visuelle (offre conseillée). */
  highlight?: boolean;
};

export const pricingItems: PricingItem[] = [
  {
    id: "site-essentiel",
    title: "Site Essentiel",
    included:
      "Site vitrine jusqu'à 5 pages, adapté au téléphone, bouton WhatsApp, formulaire, référencement Google de base",
    price: "À partir de 250 000 FCFA",
    delay: "2 à 3 semaines",
  },
  {
    id: "site-business",
    title: "Site Business",
    included:
      "Jusqu'à 10 pages, blog ou catalogue, fiche Google Business, statistiques de visites",
    price: "À partir de 450 000 FCFA",
    delay: "3 à 5 semaines",
  },
  {
    id: "pack-presence",
    title: "Pack Présence digitale",
    included: "Site Essentiel + Assistant WhatsApp IA + fiche Google Business",
    price: "À partir de 450 000 FCFA",
    delay: "4 à 6 semaines",
    highlight: true,
  },
  {
    id: "assistant-whatsapp",
    title: "Assistant WhatsApp IA",
    included:
      "Réponses 24 h/24, vocaux, commandes ou rendez-vous, passage à un humain",
    price: "À partir de 250 000 FCFA",
    delay: "2 à 4 semaines",
  },
  {
    id: "automatisation",
    title: "Automatisation",
    included: "Devis, relances, saisie et rapports automatiques",
    price: "À partir de 150 000 FCFA",
    delay: "1 à 3 semaines",
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    included:
      "Boutique en ligne, paiement Wave et Orange Money, gestion des commandes",
    price: "Sur devis",
    delay: "Selon le projet",
  },
  {
    id: "application-web",
    title: "Application web sur mesure",
    included: "Outil de gestion, plateforme, espace client",
    price: "Sur devis",
    delay: "Selon le projet",
  },
  {
    id: "application-mobile",
    title: "Application mobile",
    included:
      "Application web installable (PWA) en priorité, Android et iOS sur demande",
    price: "Sur devis",
    delay: "Selon le projet",
  },
  {
    id: "suivi-mensuel",
    title: "Suivi mensuel",
    included: "Hébergement, mises à jour, sécurité, ajustements de l'assistant",
    price: "À partir de 25 000 FCFA / mois",
    delay: "Sans engagement long",
  },
];

export const pricingNotes = [
  "Devis gratuit sous 48 h.",
  "Paiement en 2 fois : 50 % au démarrage, 50 % à la livraison, par Wave, Orange Money ou virement.",
  "Le nom de domaine, le site et le code vous appartiennent à la livraison.",
  "Les abonnements aux outils (hébergement, API WhatsApp, IA) sont détaillés dans le devis.",
];
