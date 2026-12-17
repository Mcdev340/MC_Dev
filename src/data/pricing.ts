/**
 * Tarifs « à partir de ». Propositions à ajuster après les premiers clients.
 */

import type { IconName } from "@/components/ui/Icon";

export type Price = {
  /** Montant affiché (« 250 000 FCFA ») ou « Sur devis ». */
  amount: string;
  /** Affiche « À partir de » devant le montant. */
  from?: boolean;
  /** Période, ex. « / mois ». */
  period?: string;
};

export type PricingItem = {
  id: string;
  title: string;
  /** Ce qui est compris, un élément par ligne. */
  features: string[];
  price: Price;
  delay: string;
  /** Mise en avant visuelle (offre conseillée). */
  highlight?: boolean;
};

export const pricingItems: PricingItem[] = [
  {
    id: "site-essentiel",
    title: "Site Essentiel",
    features: [
      "Site vitrine jusqu'à 5 pages",
      "Adapté au téléphone",
      "Bouton WhatsApp",
      "Formulaire de contact",
      "Référencement Google de base",
    ],
    price: { from: true, amount: "250 000 FCFA" },
    delay: "2 à 3 semaines",
  },
  {
    id: "site-business",
    title: "Site Business",
    features: [
      "Jusqu'à 10 pages",
      "Blog ou catalogue",
      "Fiche Google Business",
      "Statistiques de visites",
    ],
    price: { from: true, amount: "450 000 FCFA" },
    delay: "3 à 5 semaines",
  },
  {
    id: "pack-presence",
    title: "Pack Présence digitale",
    features: ["Site Essentiel", "Assistant WhatsApp IA", "Fiche Google Business"],
    price: { from: true, amount: "450 000 FCFA" },
    delay: "4 à 6 semaines",
    highlight: true,
  },
  {
    id: "assistant-whatsapp",
    title: "Assistant WhatsApp IA",
    features: [
      "Réponses 24 h/24",
      "Comprend les messages vocaux",
      "Prise de commandes ou de rendez-vous",
      "Passage à un humain quand il le faut",
    ],
    price: { from: true, amount: "250 000 FCFA" },
    delay: "2 à 4 semaines",
  },
  {
    id: "automatisation",
    title: "Automatisation",
    features: [
      "Devis et relances automatiques",
      "Saisie des données automatisée",
      "Rapports générés automatiquement",
    ],
    price: { from: true, amount: "150 000 FCFA" },
    delay: "1 à 3 semaines",
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    features: [
      "Boutique en ligne",
      "Paiement Wave et Orange Money",
      "Gestion des commandes",
    ],
    price: { amount: "Sur devis" },
    delay: "Selon le projet",
  },
  {
    id: "application-web",
    title: "Application web sur mesure",
    features: ["Outil de gestion", "Plateforme", "Espace client"],
    price: { amount: "Sur devis" },
    delay: "Selon le projet",
  },
  {
    id: "application-mobile",
    title: "Application mobile",
    features: [
      "Application web installable (PWA) en priorité",
      "Android et iOS sur demande",
    ],
    price: { amount: "Sur devis" },
    delay: "Selon le projet",
  },
  {
    id: "suivi-mensuel",
    title: "Suivi mensuel",
    features: ["Hébergement", "Mises à jour", "Sécurité", "Ajustements de l'assistant"],
    price: { from: true, amount: "25 000 FCFA", period: "/ mois" },
    delay: "Sans engagement long",
  },
];

export type PricingNote = { icon: IconName; text: string };

export const pricingNotes: PricingNote[] = [
  { icon: "file-text", text: "Devis gratuit sous 48 h." },
  {
    icon: "wallet",
    text: "Paiement en 2 fois : 50 % au démarrage, 50 % à la livraison, par Wave, Orange Money ou virement.",
  },
  {
    icon: "shield",
    text: "Le nom de domaine, le site et le code vous appartiennent à la livraison.",
  },
  {
    icon: "eye",
    text: "Les abonnements aux outils (hébergement, API WhatsApp, IA) sont détaillés dans le devis.",
  },
];
