/**
 * Données centralisées des projets — structure obligatoire.
 * Ajouter un projet : 1) images dans /public/projects/[id]/ 2) nouvel objet ici.
 */

export type ProjectData = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  cover: string;
  hero: string;
  images: string[];
  video?: string;
  stack: string[];
  problem: string;
  solution: string;
  results: string[];
  featured: boolean;
  category:
    | "Sites web professionnels"
    | "Applications métier"
    | "E-commerce"
    | "Tableaux de bord & Data"
    | "Solutions pour entreprises"
    | "Automatisation & IA"
    | "Identité visuelle";
};

export const categories: ProjectData["category"][] = [
  "Sites web professionnels",
  "Applications métier",
  "E-commerce",
  "Tableaux de bord & Data",
  "Solutions pour entreprises",
  "Automatisation & IA",
  "Identité visuelle"
];

const projects: ProjectData[] = [
  {
    id: "bigitalis",
    slug: "bigitalis",
    title: "Bigitalis",
    tagline: "Plateforme moderne pour une agence spécialisée en solutions digitales et business.",
    cover: "/projects/Bigitalis/page-1.png",
    hero: "/projects/Bigitalis/page-1.png",
    images: [
      "/projects/Bigitalis/page-1.png",
      "/projects/Bigitalis/page-2.png",
      "/projects/Bigitalis/page-3.png",
      "/projects/Bigitalis/page-4.png",
      "/projects/Bigitalis/page-5.png"
    ],
    video: "",
    stack: ["React", "Next.js", "Tailwind CSS"],
    problem:
      "Mettre en avant les services et l’expertise de l’agence avec une image forte et professionnelle.",
    solution:
      "Création d’un site vitrine moderne avec une page d’accueil impactante, des sections claires pour les offres et une mise en page orientée conversion.",
    results: [
      "Image de marque renforcée",
      "Meilleure compréhension des services proposés",
      "Base solide pour la prospection en ligne"
    ],
    featured: true,
    category: "Sites web professionnels"
  },
  {
    id: "optima-ia",
    slug: "optima-ia",
    title: "Optima IA",
    tagline: "Site vitrine pour une startup spécialisée en solutions d'intelligence artificielle.",
    cover: "/projects/optima-ia/page-1.png",
    hero: "/projects/optima-ia/page-1.png",
    images: [
      "/projects/optima-ia/page-1.png",
      "/projects/optima-ia/page-2.png",
      "/projects/optima-ia/page-3.png",
      "/projects/optima-ia/page-4.png",
      "/projects/optima-ia/page-5.png"
    ],
    video: "",
    stack: ["React", "Next.js", "Tailwind CSS"],
    problem:
      "Besoin d'une vitrine professionnelle pour présenter les solutions d'IA aux entreprises et générer des leads.",
    solution:
      "Conception et développement d'un site vitrine moderne avec sections Accueil, Solutions, À Propos, Équipe, Ressources et Contact. Design épuré, formulaire de contact et mise en avant des experts.",
    results: [
      "Site en ligne et visible sur le net",
      "Design moderne et professionnel",
      "Formulaire de contact fonctionnel",
      "Présentation de l'équipe et des solutions IA"
    ],
    featured: true,
    category: "Sites web professionnels"
  },
  {
    id: "senbiz-solutions",
    slug: "senbiz-solutions",
    title: "SenBiz Solutions",
    tagline: "Plateforme B2B pour centraliser les opérations d’une PME sénégalaise.",
    cover: "/projects/senbiz-solutions/page-1.png",
    hero: "/projects/senbiz-solutions/page-1.png",
    images: [
      "/projects/senbiz-solutions/page-1.png",
      "/projects/senbiz-solutions/page-2.png",
      "/projects/senbiz-solutions/page-3.png",
      "/projects/senbiz-solutions/page-4.png",
      "/projects/senbiz-solutions/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    problem:
      "Une PME sénégalaise gérait ses ventes, stocks et factures sur plusieurs outils différents, avec beaucoup de perte de temps.",
    solution:
      "Mise en place d’une solution unifiée pour suivre les clients, les commandes, la facturation et les stocks dans une seule interface web.",
    results: [
      "Vision centralisée de l’activité",
      "Réduction des erreurs de saisie",
      "Gain de temps sur la gestion quotidienne"
    ],
    featured: false,
    category: "Solutions pour entreprises"
  },
  {
    id: "sahel-logistics",
    slug: "sahel-logistics",
    title: "Sahel Logistics",
    tagline: "Plateforme de suivi des livraisons pour une entreprise de logistique au Sénégal.",
    cover: "/projects/sahel-logistics/page-1.png",
    hero: "/projects/sahel-logistics/page-1.png",
    images: [
      "/projects/sahel-logistics/page-1.png",
      "/projects/sahel-logistics/page-2.png",
      "/projects/sahel-logistics/page-3.png",
      "/projects/sahel-logistics/page-4.png",
      "/projects/sahel-logistics/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "Tailwind CSS", "API REST"],
    problem:
      "Les équipes terrain et le siège n’avaient pas la même information sur l’état des livraisons.",
    solution:
      "Mise en place d’un portail web pour suivre en temps réel les colis, les tournées et les incidents.",
    results: [
      "Meilleure coordination entre les équipes",
      "Moins de litiges sur les livraisons",
      "Visibilité en temps réel pour les clients B2B"
    ],
    featured: false,
    category: "Solutions pour entreprises"
  },
  {
    id: "ndakaru-consulting",
    slug: "ndakaru-consulting",
    title: "Ndakaru Consulting",
    tagline: "Espace client pour une société de conseil basée à Dakar.",
    cover: "/projects/ndakaru-consulting/page-1.png",
    hero: "/projects/ndakaru-consulting/page-1.png",
    images: [
      "/projects/ndakaru-consulting/page-1.png",
      "/projects/ndakaru-consulting/page-2.png",
      "/projects/ndakaru-consulting/page-3.png",
      "/projects/ndakaru-consulting/page-4.png",
      "/projects/ndakaru-consulting/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    problem:
      "Les comptes-rendus de mission et documents étaient envoyés par mail, difficiles à retrouver.",
    solution:
      "Création d’un portail sécurisé où chaque client retrouve ses projets, livrables et factures.",
    results: [
      "Meilleure expérience client",
      "Centralisation des documents",
      "Gain de temps pour l’équipe support"
    ],
    featured: false,
    category: "Solutions pour entreprises"
  },
  {
    id: "dak-auto-flow",
    slug: "dak-auto-flow",
    title: "DakAuto Flow",
    tagline: "Automatisation des tâches administratives pour une entreprise de services à Dakar.",
    cover: "/projects/dak-auto-flow/page-1.png",
    hero: "/projects/dak-auto-flow/page-1.png",
    images: [
      "/projects/dak-auto-flow/page-1.png",
      "/projects/dak-auto-flow/page-2.png",
      "/projects/dak-auto-flow/page-3.png",
      "/projects/dak-auto-flow/page-4.png",
      "/projects/dak-auto-flow/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "n8n", "API REST", "PostgreSQL"],
    problem:
      "Beaucoup de tâches répétitives (relances mails, génération de devis, mises à jour de CRM) étaient faites manuellement.",
    solution:
      "Création de scénarios d’automatisation reliés au site web et au CRM pour envoyer automatiquement les relances, générer les documents et synchroniser les données.",
    results: [
      "Moins de tâches répétitives pour l’équipe",
      "Meilleure réactivité vis-à-vis des clients",
      "Suivi plus fiable des opportunités commerciales"
    ],
    featured: false,
    category: "Automatisation & IA"
  },
  {
    id: "niani-automation",
    slug: "niani-automation",
    title: "Niani Automation",
    tagline: "Automatisation des processus RH pour une structure multi-sites.",
    cover: "/projects/niani-automation/page-1.png",
    hero: "/projects/niani-automation/page-1.png",
    images: [
      "/projects/niani-automation/page-1.png",
      "/projects/niani-automation/page-2.png",
      "/projects/niani-automation/page-3.png",
      "/projects/niani-automation/page-4.png",
      "/projects/niani-automation/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "n8n", "API REST"],
    problem:
      "Les demandes de congés, validations et reporting RH se faisaient par papier ou par mail.",
    solution:
      "Mise en place d’un portail RH avec des workflows automatisés et des notifications à chaque étape.",
    results: [
      "Processus RH fluides et tracés",
      "Réduction des erreurs de saisie",
      "Visibilité sur les absences et disponibilités"
    ],
    featured: false,
    category: "Automatisation & IA"
  },
  {
    id: "smart-contact-center",
    slug: "smart-contact-center",
    title: "Smart Contact Center",
    tagline: "Automatisation partielle du support client pour un call center sénégalais.",
    cover: "/projects/smart-contact-center/page-1.png",
    hero: "/projects/smart-contact-center/page-1.png",
    images: [
      "/projects/smart-contact-center/page-1.png",
      "/projects/smart-contact-center/page-2.png",
      "/projects/smart-contact-center/page-3.png",
      "/projects/smart-contact-center/page-4.png",
      "/projects/smart-contact-center/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "Automatisation & IA", "API REST"],
    problem:
      "Le centre d’appels recevait beaucoup de questions répétitives, saturant les équipes.",
    solution:
      "Mise en place d’un espace self-care et d’un assistant automatisé pour traiter les demandes simples en amont.",
    results: [
      "Réduction du volume d’appels simples",
      "Agents concentrés sur les cas à forte valeur",
      "Temps de réponse global amélioré"
    ],
    featured: false,
    category: "Automatisation & IA"
  },
  {
    id: "senstats-dashboard",
    slug: "senstats-dashboard",
    title: "SenStats Dashboard",
    tagline: "Tableau de bord décisionnel pour un réseau de boutiques au Sénégal.",
    cover: "/projects/senstats-dashboard/page-1.png",
    hero: "/projects/senstats-dashboard/page-1.png",
    images: [
      "/projects/senstats-dashboard/page-1.png",
      "/projects/senstats-dashboard/page-2.png",
      "/projects/senstats-dashboard/page-3.png",
      "/projects/senstats-dashboard/page-4.png",
      "/projects/senstats-dashboard/page-5.png"
    ],
    video: "",
    stack: ["React", "Next.js", "BI & Data", "Excel / SQL"],
    problem:
      "Les responsables n’avaient pas une vue claire et en temps quasi réel sur les ventes par boutique et par produit.",
    solution:
      "Conception d’un tableau de bord interactif avec filtres par période, région et magasin, alimenté par les données de caisse.",
    results: [
      "Décisions plus rapides sur les réassorts",
      "Identification des produits les plus rentables",
      "Meilleure visibilité sur les performances de chaque boutique"
    ],
    featured: false,
    category: "Tableaux de bord & Data"
  },
  {
    id: "sahel-insights",
    slug: "sahel-insights",
    title: "Sahel Insights",
    tagline: "Dashboard marketing pour suivre les campagnes digitales d’une marque sénégalaise.",
    cover: "/projects/sahel-insights/page-1.png",
    hero: "/projects/sahel-insights/page-1.png",
    images: [
      "/projects/sahel-insights/page-1.png",
      "/projects/sahel-insights/page-2.png",
      "/projects/sahel-insights/page-3.png",
      "/projects/sahel-insights/page-4.png",
      "/projects/sahel-insights/page-5.png"
    ],
    video: "",
    stack: ["Next.js", "BI & Data", "Excel / SQL"],
    problem:
      "Les équipes marketing devaient passer par plusieurs plateformes pour analyser les performances des campagnes.",
    solution:
      "Centralisation des KPIs (clics, leads, ventes) dans un seul tableau de bord avec filtres et comparaisons.",
    results: [
      "Temps d’analyse réduit",
      "Meilleure compréhension du ROI des campagnes",
      "Décisions d’investissement plus rapides"
    ],
    featured: false,
    category: "Tableaux de bord & Data"
  },
  {
    id: "kawdata-analytics",
    slug: "kawdata-analytics",
    title: "KawData Analytics",
    tagline: "Outil d’analyse des ventes agro-alimentaires pour un distributeur sénégalais.",
    cover: "/projects/kawdata-analytics/page-1.png",
    hero: "/projects/kawdata-analytics/page-1.png",
    images: [
      "/projects/kawdata-analytics/page-1.png",
      "/projects/kawdata-analytics/page-2.png",
      "/projects/kawdata-analytics/page-3.png",
      "/projects/kawdata-analytics/page-4.png",
      "/projects/kawdata-analytics/page-5.png"
    ],
    video: "",
    stack: ["React", "Next.js", "BI & Data"],
    problem:
      "Les rapports de ventes étaient produits manuellement, avec peu de visibilité sur les tendances par région.",
    solution:
      "Tableau de bord interactif avec cartes, graphiques et segmentation par produit et zone géographique.",
    results: [
      "Meilleure planification logistique",
      "Identification des zones sous-exploitées",
      "Pilotage plus fin de la stratégie commerciale"
    ],
    featured: false,
    category: "Tableaux de bord & Data"
  },
  {
    id: "teranga-market",
    slug: "teranga-market",
    title: "Teranga Market",
    tagline: "Boutique en ligne pour producteurs locaux sénégalais.",
    cover: "/projects/teranga-market/page-1.png",
    hero: "/projects/teranga-market/page-1.png",
    images: [
      "/projects/teranga-market/page-1.png",
      "/projects/teranga-market/page-2.png",
      "/projects/teranga-market/page-3.png",
      "/projects/teranga-market/page-4.png",
      "/projects/teranga-market/page-5.png",
      "/projects/teranga-market/page-6.png",
      "/projects/teranga-market/page-7.png",
      "/projects/teranga-market/page-8.png",
      "/projects/teranga-market/page-9.png"
    ],
    video: "",
    stack: ["Next.js", "Stripe", "Tailwind CSS", "PostgreSQL"],
    problem:
      "Des producteurs locaux avaient du mal à vendre en ligne et à toucher une clientèle au-delà de leur zone géographique.",
    solution:
      "Création d’un site e-commerce multi-vendeurs avec gestion des produits, des paniers, des paiements en ligne et du suivi de commande.",
    results: [
      "Nouveaux canaux de vente pour les producteurs",
      "Expérience d’achat fluide pour les clients",
      "Suivi des commandes et paiements centralisé"
    ],
    featured: false,
    category: "E-commerce"
  },
  {
    id: "multi-vendeurs",
    slug: "multi-vendeurs",
    title: "Multi-vendeurs",
    tagline: "Site e-commerce multi-vendeurs avec gestion des produits, des paniers, des paiements et du suivi de commande.",
    cover: "/projects/Multi-vendeurs/page-1.png",
    hero: "/projects/Multi-vendeurs/page-1.png",
    images: [
      "/projects/Multi-vendeurs/page-1.png",
      "/projects/Multi-vendeurs/page-2.png",
      "/projects/Multi-vendeurs/page-3.png",
      "/projects/Multi-vendeurs/page-4.png",
      "/projects/Multi-vendeurs/page-5.png",
      "/projects/Multi-vendeurs/page-6.png",
      "/projects/Multi-vendeurs/page-7.png"
    ],
    video: "",
    stack: ["Next.js", "Stripe", "Tailwind CSS"],
    problem:
      "Plusieurs vendeurs souhaitaient centraliser leurs ventes en ligne avec une gestion unifiée des produits, des paniers et du suivi de commande.",
    solution:
      "Création d’un site e-commerce multi-vendeurs avec gestion des produits, des paniers, des paiements en ligne et du suivi de commande.",
    results: [
      "Nouveaux revenus via la vente en ligne",
      "Fluidification des commandes aux heures de pointe",
      "Fidélisation accrue de la clientèle"
    ],
    featured: false,
    category: "E-commerce"
  },
  {
    id: "sunu-style",
    slug: "sunu-style",
    title: "Sunu Style",
    tagline: "Marketplace pour créateurs de mode sénégalais.",
    cover: "/projects/sunu-style/page-1.png",
    hero: "/projects/sunu-style/page-1.png",
    images: [
      "/projects/sunu-style/page-1.png",
      "/projects/sunu-style/page-2.png",
      "/projects/sunu-style/page-3.png",
      "/projects/sunu-style/page-4.png",
      "/projects/sunu-style/page-5.png",
      "/projects/sunu-style/page-6.png"
    ],
    video: "",
    stack: ["Next.js", "Stripe", "PostgreSQL"],
    problem:
      "Les jeunes créateurs avaient peu de visibilité en ligne et vendaient principalement via les réseaux sociaux.",
    solution:
      "Mise en place d’une marketplace avec profils vendeurs, gestion de catalogue et paiements sécurisés.",
    results: [
      "Visibilité accrue pour les créateurs",
      "Processus d’achat plus professionnel pour les clients",
      "Base de données pour suivre les ventes par créateur"
    ],
    featured: false,
    category: "E-commerce"
  }
];

export default projects;

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getProjectsSortedByFeatured(): ProjectData[] {
  return [...projects].sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
}
