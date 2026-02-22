/**
 * Tarifs de réalisations — modifiez les montants et libellés ici.
 * Préférez des estimations (À partir de X FCFA) pour que le client ait une idée avant de vous contacter.
 */

export type PricingItem = {
  id: string;
  title: string;
  description: string;
  /** Prix affiché (ex. "À partir de 350 000 FCFA", "Entre 400 000 et 800 000 FCFA") */
  price: string;
  /** Optionnel : détails ou inclus dans l'offre */
  features?: string[];
  emoji?: string;
};

export const pricingItems: PricingItem[] = [
  {
    id: "site-vitrine",
    title: "Site vitrine",
    description:
      "Site professionnel, responsive et optimisé SEO. Idéal pour présenter votre activité et générer des contacts.",
    price: "À partir de 250 000 FCFA",
    features: [
      "Design sur mesure ou template premium",
      "5 à 10 pages",
      "Formulaire de contact",
      "Hébergement et domaine non inclus"
    ],
    emoji: "💻"
  },
  {
    id: "ecommerce",
    title: "Site e-commerce",
    description:
      "Boutique en ligne sécurisée, gestion des produits et des commandes, paiement en ligne.",
    price: "À partir de 600 000 FCFA",
    features: [
      "Catalogue produits illimité",
      "Paiement en ligne (Stripe, etc.)",
      "Gestion des stocks et commandes",
      "Interface admin dédiée"
    ],
    emoji: "🛒"
  },
  {
    id: "application-web",
    title: "Application web sur mesure",
    description:
      "Outil adapté à vos processus : gestion interne, portail client, tableau de bord, automatisation.",
    price: "À partir de 900 000 FCFA",
    features: [
      "Fonctionnalités définies avec vous",
      "Design et UX sur mesure",
      "Évolutif et maintenable"
    ],
    emoji: "⚙️"
  },
  {
    id: "automatisation",
    title: "Automatisation & chatbots",
    description:
      "Automatisation de vos flux (relances, devis, CRM) et chatbots pour assurer vos clients 24/7.",
    price: "À partir de 450 000 FCFA",
    features: [
      "Scénarios d'automatisation (n8n, Zapier, etc.)",
      "Chatbot personnalisé",
      "Intégration à votre site ou outils"
    ],
    emoji: "🤖"
  },
  {
    id: "data",
    title: "Data & BI",
    description:
      "Mise en forme de vos données, tableaux de bord (Power BI, etc.) et rapports pour piloter votre activité.",
    price: "À partir de 400 000 FCFA",
    features: [
      "Collecte et structuration des données",
      "Tableaux de bord interactifs",
      "Rapports et indicateurs clés"
    ],
    emoji: "📊"
  },
  {
    id: "affiche-branding",
    title: "Affiche & branding",
    description:
      "Création d'affiches, supports visuels et identité de marque pour renforcer votre image et votre crédibilité.",
    price: "À partir de 300 000 FCFA",
    features: [
      "Création d'affiches et supports visuels",
      "Logo et identité visuelle",
      "Charte graphique (optionnel)",
      "Fichiers prêts pour impression et web"
    ],
    emoji: "🎨"
  }
];
