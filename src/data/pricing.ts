/**
 * Tarifs de réalisations — Version premium et stratégique
 */

export type PricingItem = {
  id: string;
  title: string;
  description: string;
  price: string;
  features?: string[];
  emoji?: string;
};

export const pricingItems: PricingItem[] = [

  // -----------------------------
  // SITE VITRINE - PACKS
  // -----------------------------

  {
    id: "site-vitrine-essentiel",
    title: "Site vitrine — Pack Essentiel",
    description:
      "Présence en ligne professionnelle pour démarrer et rassurer vos clients.",
    price: "À partir de 150 000 FCFA",
    features: [
      "Design moderne et responsive",
      "Jusqu’à 5 pages",
      "Formulaire de contact sécurisé",
      "Optimisation SEO de base",
      "Intégration WhatsApp",
      "1 mois de support offert"
    ],
    emoji: "🌐"
  },

  {
    id: "site-vitrine-business",
    title: "Site vitrine — Pack Business",
    description:
      "Idéal pour entreprises ambitieuses souhaitant générer plus de prospects.",
    price: "À partir de 250 000 FCFA",
    features: [
      "Design sur mesure",
      "Jusqu’à 10 pages",
      "Blog intégré",
      "SEO optimisé",
      "Hébergement + nom de domaine 1 an inclus",
      "3 mois de support"
    ],
    emoji: "🚀"
  },

  // -----------------------------
  // SERVICES À L'UNITÉ
  // -----------------------------

  {
    id: "logo-seul",
    title: "Logo professionnel",
    description:
      "Création d'un logo unique et moderne adapté à votre activité.",
    price: "À partir de 15 000 FCFA",
    features: [
      "2 à 3 propositions créatives",
      "2 révisions incluses",
      "Fichiers HD (PNG, JPG, PDF, SVG)",
      "Version couleur et noir & blanc"
    ],
    emoji: "🖋"
  },

  {
    id: "affiche-seule",
    title: "Affiche publicitaire",
    description:
      "Design d'affiche professionnelle pour vos campagnes et événements.",
    price: "À partir de 30 000 FCFA",
    features: [
      "Design moderne et impactant",
      "Format personnalisé",
      "Fichier prêt pour impression",
    ],
    emoji: "📢"
  },

  {
    id: "carte-visite",
    title: "Carte de visite",
    description:
      "Carte de visite élégante et professionnelle.",
    price: "À partir de 20 000 FCFA",
    features: [
      "Design recto/verso",
      "Format standard ou personnalisé",
      "Fichier prêt pour impression"
    ],
    emoji: "💳"
  },

  // -----------------------------
  // PACKS COMBINÉS
  // -----------------------------

  {
    id: "branding-essentiel",
    title: "Pack Branding Essentiel",
    description:
      "Les éléments indispensables pour lancer votre image professionnelle.",
    price: "À partir de 100 000 FCFA",
    features: [
      "Logo professionnel",
      "Carte de visite",
      "2 affiches publicitaires + 1 offre gratuites",
      "Fichiers HD prêts à imprimer"
    ],
    emoji: "✨"
  },

  // {
  //   id: "branding-business",
  //   title: "Pack Branding Business",
  //   description:
  //     "Image de marque complète pour entreprises ambitieuses.",
  //   price: "À partir de 250 000 FCFA",
  //   features: [
  //     "Logo premium",
  //     "Charte graphique simplifiée",
  //     "Cartes de visite",
  //     "2 affiches publicitaires",
  //     "Visuels réseaux sociaux"
  //   ],
  //   emoji: "🚀"
  // },

  // {
  //   id: "branding-premium",
  //   title: "Pack Branding Premium",
  //   description:
  //     "Identité visuelle stratégique et haut de gamme.",
  //   price: "À partir de 800 000 FCFA",
  //   features: [
  //     "Logo stratégique + étude positionnement",
  //     "Charte graphique complète",
  //     "Cartes de visite",
  //     "Affiches illimitées (campagne)",
  //     "Kit réseaux sociaux",
  //     "Guide d'utilisation de la marque"
  //   ],
  //   emoji: "💎"
  // },

  // -----------------------------
  // E-COMMERCE
  // -----------------------------

  {
    id: "ecommerce-pro",
    title: "Boutique en ligne — Pack Professionnel",
    description:
      "Solution e-commerce complète pour vendre en ligne au Sénégal et à l’international.",
    price: "À partir de 750 000 FCFA",
    features: [
      "Catalogue produits illimité",
      "Paiement en ligne (Wave, Orange Money, PayPal, etc.)",
      "Gestion des stocks et commandes",
      "Tableau de bord avancé",
      "Système de codes promo",
      "SEO e-commerce optimisé",
      "3 mois de maintenance offerte"
    ],
    emoji: "🛒"
  },

  // {
  //   id: "ecommerce-premium",
  //   title: "Boutique en ligne — Pack Premium",
  //   description:
  //     "E-commerce haute performance avec stratégie de conversion intégrée.",
  //   price: "À partir de 1 200 000 FCFA",
  //   features: [
  //     "Design UX sur mesure",
  //     "Tunnel de vente optimisé",
  //     "Automatisation marketing",
  //     "Intégration CRM",
  //     "Multi-vendeurs (optionnel)",
  //     "Sécurité avancée",
  //     "6 mois de maintenance incluse"
  //   ],
  //   emoji: "💎"
  // },

  // -----------------------------
  // APPLICATION WEB
  // -----------------------------

  {
    id: "application-web",
    title: "Application web sur mesure",
    description:
      "Développement d’outils métier personnalisés (SaaS, gestion interne).",
    price: "À partir de 1 000 000 FCFA",
    features: [
      "Analyse complète des besoins",
      "Architecture évolutive",
      "UX/UI sur mesure",
      "API & intégrations externes",
      "Formation équipe incluse"
    ],
    emoji: "⚙️"
  },

  // -----------------------------
  // AUTOMATISATION
  // -----------------------------

  {
    id: "automatisation",
    title: "Automatisation & IA",
    description:
      "Optimisation de vos processus grâce à l’automatisation et aux assistants intelligents.",
    price: "À partir de 500 000 FCFA",
    features: [
      "Automatisation (n8n)",
      "Chatbot IA personnalisé",
      "Réduction des tâches répétitives",
      "Support 2 mois inclus"
    ],
    emoji: "🤖"
  },

  // -----------------------------
  // DATA & PERFORMANCE
  // -----------------------------

  {
    id: "data-bi",
    title: "Data & Business Intelligence",
    description:
      "Tableaux de bord décisionnels pour piloter votre croissance.",
    price: "À partir de 450 000 FCFA",
    features: [
      "Collecte et nettoyage des données",
      "Dashboard interactif (Power BI, etc.)",
      "Indicateurs clés personnalisés",
      "Rapports automatisés"
    ],
    emoji: "📊"
  },

  // -----------------------------
  // MAINTENANCE
  // -----------------------------

  {
    id: "maintenance",
    title: "Maintenance & support annuel",
    description:
      "Sécurité, mises à jour et accompagnement continu pour votre plateforme.",
    price: "À partir de 250 000 FCFA / an",
    features: [
      "Mises à jour techniques",
      "Sauvegardes régulières",
      "Surveillance sécurité",
      "Support prioritaire"
    ],
    emoji: "🛠"
  }
];