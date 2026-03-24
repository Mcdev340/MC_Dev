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
    price: "120 000 FCFA",
    features: [
      "Design responsive",
      "Jusqu’à 5 pages",
      "Formulaire de contact",
      "SEO de base",
      "WhatsApp",
      "1 mois support",
    ],
    emoji: "🌐",
  },

  {
    id: "site-vitrine-business",
    title: "Site vitrine — Pack Business",
    description:
      "Idéal pour entreprises ambitieuses souhaitant générer plus de prospects.",
    price: "200 000 FCFA",
    features: [
      "Design sur mesure",
      "Jusqu’à 10 pages",
      "SEO optimisé",
      "Hébergement + domaine 1 an",
      "3 mois de support",
    ],
    emoji: "🚀",
  },

  // -----------------------------
  // SERVICES À L'UNITÉ
  // -----------------------------

  // {
  //   id: "logo-seul",
  //   title: "Logo professionnel",
  //   description:
  //     "Création d'un logo unique et moderne adapté à votre activité.",
  //   price: "À partir de 50 000 FCFA",
  //   features: [
  //     "2 propositions créatives",
  //     "2 révisions incluses",
  //     "Fichiers HD (PNG, JPG, PDF, SVG)",
  //     "Version couleur et noir & blanc"
  //   ],
  //   emoji: "🖋"
  // },

  // {
  //   id: "affiche-seule",
  //   title: "Affiche publicitaire",
  //   description:
  //     "Design d'affiche professionnelle pour vos campagnes et événements.",
  //   price: "À partir de 20 000 FCFA",
  //   features: [
  //     "Design moderne et impactant",
  //     "Format personnalisé",
  //     "Fichier prêt pour impression",
  //   ],
  //   emoji: "📢"
  // },

  // {
  //   id: "carte-visite",
  //   title: "Carte de visite",
  //   description:
  //     "Carte de visite élégante et professionnelle.",
  //   price: "À partir de 20 000 FCFA",
  //   features: [
  //     "Design recto/verso",
  //     "Format standard ou personnalisé",
  //     "Fichier prêt pour impression"
  //   ],
  //   emoji: "💳"
  // },

  // -----------------------------
  // PACKS COMBINÉS
  // -----------------------------

  // {
  //   id: "branding-essentiel",
  //   title: "Pack Branding Essentiel",
  //   description:
  //     "Les éléments indispensables pour lancer votre image professionnelle.",
  //   price: "À partir de 150 000 FCFA",
  //   features: [
  //     "Logo professionnel",
  //     "Carte de visite",
  //     "2 affiches publicitaires + 1 offre gratuites",
  //     "Fichiers HD prêts à imprimer",
  //   ],
  //   emoji: "✨",
  // },

  {
    id: "branding-business",
    title: "Pack Branding Business",
    description: "Image de marque complète pour entreprises ambitieuses.",
    price: "180 000 FCFA",
    features: [
      "Logo",
      "Charte graphique simple",
      "Cartes de visite",
      "Affiches",
      "Visuels réseaux sociaux",
    ],
    emoji: "🎨",
  },

  {
    id: "branding-premium",
    title: "Pack Branding Premium",
    description: "Identité visuelle stratégique et haut de gamme.",
    price: "300 000 FCFA",
    features: [
      "Logo stratégique",
      "Charte graphique complète",
      "Brand guide",
      "Visuels réseaux sociaux",
      "Supports marketing",
    ],
    emoji: "💎",
  },

  // -----------------------------
  // AUTOMATISATION
  // -----------------------------

  {
    id: "automatisation",
    title: "Automatisation & IA",
    description:
      "Optimisation de vos processus grâce à l’automatisation et aux assistants intelligents.",
    price: "250 000 FCFA",
    features: [
      "Automatisation n8n",
      "Chatbot IA",
      "Automatisation WhatsApp / Email",
      "Support 2 mois inclus",
    ],
    emoji: "🤖",
  },


  // -----------------------------
  // APPLICATION WEB
  // -----------------------------

  {
    id: "application-web",
    title: "Application web sur mesure",
    description:
      "Développement d’outils métier personnalisés (SaaS, gestion interne).",
    price: "900 000 FCFA",
    features: [
      "Analyse",
      "UX/UI",
      "Développement",
      "API",
      "Formation",
    ],
    emoji: "⚙️",
  },

  // -----------------------------
  // DATA & PERFORMANCE
  // -----------------------------

  {
    id: "data-bi",
    title: "Data & Business Intelligence",
    description: "Tableaux de bord décisionnels pour piloter votre croissance.",
    price: "250 000 FCFA",
    features: [
      "Nettoyage données",
      "Dashboard Power BI",
      "KPI",
      "Rapports",
    ],
    emoji: "📊",
  },

  // -----------------------------
  // MAINTENANCE
  // -----------------------------

  {
    id: "maintenance",
    title: "Maintenance & support annuel",
    description:
      "Sécurité, mises à jour et accompagnement continu pour votre plateforme.",
    price: "300 000 FCFA / an",
    features: [
      "Mises à jour techniques",
      "Sauvegardes régulières",
      "Surveillance sécurité",
      "Support prioritaire",
      "Option mensuelle : 25 000 FCFA / mois",
      "Option trimestrielle : 70 000 FCFA / trimestre",
    ],
    emoji: "🛠",
  },

  // -----------------------------
  // E-COMMERCE
  // -----------------------------

  {
    id: "ecommerce-pro",
    title: "Boutique en ligne — Pack Professionnel",
    description:
      "Solution e-commerce complète pour vendre en ligne au Sénégal et à l’international.",
    price: "450 000 FCFA",
    features: [
      "Produits illimités",
      "Paiement Wave / OM / PayPal",
      "Gestion des commandes",
      "Dashboard",
      "SEO",
      "Maintenance 3 mois",
    ],
    emoji: "🛒",
  },

  {
    id: "ecommerce-premium",
    title: "Boutique en ligne — Pack Premium",
    description:
      "E-commerce haute performance avec stratégie de conversion intégrée.",
    price: "650 000 FCFA",
    features: [
      "Tout le pack Professionnel",
      "Optimisation conversion",
      "Email marketing",
      "Pixel Meta",
      "Google Analytics",
      "Automatisation marketing",
    ],
    emoji: "💎",
  },

];
