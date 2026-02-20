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
    tagline:
      "Site vitrine premium pour une agence digitale B2B, conçu pour rassurer les prospects et générer des prises de contact qualifiées.",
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
      "Bigitalis est une agence spécialisée en solutions digitales et business qui disposait d’un site ancien, peu clair sur ses offres et peu adapté au mobile. Les prospects ne comprenaient pas rapidement la valeur ajoutée de l’agence, et le site générait très peu de demandes de contact. Il fallait une vitrine à la hauteur de leur positionnement premium.",
    solution:
      "Nous avons repensé entièrement le site vitrine pour structurer l’offre autour des besoins réels des clients : conseil, développement, data. Le nouveau site met en avant les services clés, les cas clients et les preuves sociales, avec une page d’accueil orientée conversion. Le design, moderne et épuré, est optimisé pour le mobile et les performances. Un parcours de contact simple a été mis en place (CTA clairs, formulaires courts) afin de faciliter la prise de rendez-vous et renforcer la crédibilité auprès des décideurs.",
    results: [
      "Compréhension immédiate des services grâce à une navigation claire",
      "Image de marque renforcée et alignée avec le positionnement premium de l’agence",
      "Hausse du nombre de demandes de contact via le site après mise en ligne",
      "Base solide pour lancer des campagnes de prospection et de trafic ciblé"
    ],
    featured: true,
    category: "Sites web professionnels"
  },
  {
    id: "optima-ia",
    slug: "optima-ia",
    title: "Optima IA",
    tagline:
      "Site vitrine stratégique pour une startup IA, pensé pour expliquer clairement l’offre et générer des prises de contact qualifiées.",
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
      "Optima IA est une startup spécialisée en solutions d'intelligence artificielle pour les entreprises. Leur ancien site était très basique, expliquait mal la valeur de leurs offres et ne donnait pas confiance à des décideurs non techniques. Ils avaient besoin d'une vitrine claire, professionnelle et orientée génération de leads B2B.",
    solution:
      "Nous avons conçu et développé un site vitrine complet structuré autour des enjeux de leurs clients : cas d’usage concrets, bénéfices métiers et démonstration d’expertise. Le site comprend des pages dédiées aux solutions, à l’équipe et aux ressources (articles, contenus pédagogiques) pour rassurer les prospects à chaque étape. Le design, moderne et épuré, met en avant la marque, tandis que les formulaires de contact stratégiquement placés facilitent la prise de rendez-vous avec les équipes commerciales.",
    results: [
      "Image d’expert renforcée auprès d’un public non technique",
      "Meilleure compréhension des offres et cas d’usage IA",
      "Augmentation des demandes de contact qualifiées via le site",
      "Base solide pour lancer des campagnes marketing et LinkedIn",
    ],
    featured: true,
    category: "Sites web professionnels"
  },
  {
    id: "senbiz-solutions",
    slug: "senbiz-solutions",
    title: "SenBiz Solutions",
    tagline:
      "Plateforme B2B unifiée pour une PME sénégalaise : ventes, stocks, commandes et facturation dans une seule interface.",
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
      "Une PME sénégalaise gérait ses ventes, stocks, commandes et facturation sur plusieurs outils (Excel, mails, carnets), sans vue d’ensemble. Les doublons de saisie, les oublis et les délais de mise à jour compliquaient le pilotage et la relation avec les clients. Ils avaient besoin d’une solution unique, fiable et accessible pour toute l’équipe.",
    solution:
      "Nous avons conçu et déployé une plateforme web (Next.js, TypeScript, PostgreSQL) centralisant les clients, les commandes, la facturation et les stocks dans une seule interface. Chaque acteur dispose d’un accès adapté à son rôle ; les données sont synchronisées en temps réel et la traçabilité des opérations est assurée. L’interface a été pensée pour être simple à prendre en main, même pour des équipes peu habituées aux outils numériques.",
    results: [
      "Vision centralisée et à jour de l’activité pour la direction",
      "Réduction des erreurs de saisie et des doublons",
      "Gain de temps significatif sur la gestion quotidienne et les reporting",
      "Base solide pour scaler l’activité sans multiplier les outils"
    ],
    featured: false,
    category: "Solutions pour entreprises"
  },
  {
    id: "sahel-logistics",
    slug: "sahel-logistics",
    title: "Sahel Logistics",
    tagline:
      "Portail de suivi des livraisons en temps réel pour une entreprise de logistique au Sénégal : colis, tournées et incidents centralisés.",
    cover: "/projects/sahel-logistics/page-1.png",
    hero: "/projects/sahel-logistics/page-1.png",
    images: [
      "/projects/sahel-logistics/page-1.png",
      "/projects/sahel-logistics/page-2.png",
      "/projects/sahel-logistics/page-3.png",
      "/projects/sahel-logistics/page-4.png",
      "/projects/sahel-logistics/page-5.png",
      "/projects/sahel-logistics/page-6.png",
      "/projects/sahel-logistics/page-7.png",
      "/projects/sahel-logistics/page-8.png"
    ],
    video: "",
    stack: ["Next.js", "Tailwind CSS", "API REST"],
    problem:
      "Une entreprise de logistique au Sénégal gérait les livraisons par téléphone et feuilles papier : le siège et les équipes terrain n’avaient pas la même information sur l’état des colis et des tournées. Les retards et incidents étaient difficiles à anticiper, et les clients B2B demandaient des mises à jour sans réponse fiable. Il fallait une visibilité partagée et en temps réel.",
    solution:
      "Nous avons mis en place un portail web (Next.js) relié aux APIs métier : suivi des colis, planification et suivi des tournées, enregistrement des incidents et alertes. Les chauffeurs et le back-office voient la même donnée ; les clients B2B peuvent consulter le statut de leurs livraisons. L’interface est utilisable sur mobile pour les équipes terrain et sur desktop pour le siège.",
    results: [
      "Coordination renforcée entre siège et terrain, une seule source de vérité",
      "Réduction des litiges et des appels de relance grâce à la traçabilité",
      "Visibilité en temps réel pour les clients B2B, meilleure satisfaction",
      "Pilotage plus réactif des retards et incidents"
    ],
    featured: false,
    category: "Solutions pour entreprises"
  },
  {
    id: "ndakaru-consulting",
    slug: "ndakaru-consulting",
    title: "Ndakaru Consulting",
    tagline:
      "Portail client sécurisé pour une société de conseil à Dakar : projets, livrables et factures accessibles en un seul endroit.",
    cover: "/projects/ndakaru-consulting/page-1.png",
    hero: "/projects/ndakaru-consulting/page-1.png",
    images: [
      "/projects/ndakaru-consulting/page-1.png",
      "/projects/ndakaru-consulting/page-2.png",
      "/projects/ndakaru-consulting/page-3.png",
      "/projects/ndakaru-consulting/page-4.png",
      "/projects/ndakaru-consulting/page-5.png",
      "/projects/ndakaru-consulting/page-6.png",
      "/projects/ndakaru-consulting/page-7.png"
    ],
    video: "",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    problem:
      "Une société de conseil basée à Dakar envoyait comptes-rendus de mission, livrables et factures par mail. Les clients perdaient des pièces, demandaient des renvois et l’équipe passait du temps à rechercher les bons documents. Il fallait un espace dédié, sécurisé et professionnel où chaque client retrouve l’historique de ses missions et de ses échanges.",
    solution:
      "Nous avons créé un portail client (Next.js, TypeScript, PostgreSQL) avec authentification sécurisée : chaque client accède uniquement à ses projets, livrables et factures. Les documents sont organisés par mission et par type ; l’équipe support peut déposer les nouveaux livrables sans ressaisie. L’interface est sobre et rassurante pour des décideurs et des responsables projet.",
    results: [
      "Meilleure expérience client : accès autonome à tous les documents",
      "Centralisation des livrables et factures, plus de pièces perdues",
      "Gain de temps pour l’équipe support et moins de demandes de renvoi",
      "Image professionnelle renforcée auprès des clients"
    ],
    featured: false,
    category: "Solutions pour entreprises"
  },
  {
    id: "dak-auto-flow",
    slug: "dak-auto-flow",
    title: "DakAuto Flow",
    tagline:
      "Automatisation des tâches commerciales et administratives pour une entreprise de services à Dakar : relances, devis et CRM sans effort manuel.",
    cover: "/projects/dak-auto-flow/page-1.png",
    hero: "/projects/dak-auto-flow/page-1.png",
    images: [
      "/projects/dak-auto-flow/page-1.png",
      "/projects/dak-auto-flow/page-2.png",
      "/projects/dak-auto-flow/page-3.png",
      "/projects/dak-auto-flow/page-4.png",
      "/projects/dak-auto-flow/page-5.png",
      "/projects/dak-auto-flow/page-6.png",
      "/projects/dak-auto-flow/page-7.png",
      "/projects/dak-auto-flow/page-8.png"
    ],
    video: "",
    stack: ["Next.js", "n8n", "API REST", "PostgreSQL"],
    problem:
      "Une entreprise de services à Dakar passait plusieurs heures par semaine sur des tâches répétitives : relances clients par mail, génération de devis à la main, mise à jour du CRM après chaque échange. Les oublis et retards nuisaient à la relation client, et l’équipe commerciale avait moins de temps pour prospecter et conclure. Ils avaient besoin d’automatiser ces flux sans tout réécrire.",
    solution:
      "Nous avons conçu et déployé des scénarios d’automatisation (n8n) reliés au site web et au CRM : envoi automatique des relances selon des règles (impayés, devis non signés), génération des devis et documents à partir des données déjà saisies, et synchronisation bidirectionnelle avec la base PostgreSQL. Une interface Next.js permet à l’équipe de suivre les workflows et de lancer des actions manuelles si besoin. Les processus ont été définis avec eux pour coller à leurs habitudes et à leur rythme.",
    results: [
      "Réduction nette du temps passé sur les tâches répétitives (relances, devis, saisie CRM)",
      "Meilleure réactivité et régularité vis-à-vis des clients, moins d’oublis",
      "Suivi plus fiable des opportunités commerciales et des impayés",
      "Équipe commerciale recentrée sur la vente et l’accompagnement client"
    ],
    featured: false,
    category: "Automatisation & IA"
  },
  {
    id: "niani-automation",
    slug: "niani-automation",
    title: "Niani Automation",
    tagline:
      "Portail RH automatisé pour une structure multi-sites : congés, validations et reporting centralisés, avec traçabilité à chaque étape.",
    cover: "/projects/niani-automation/page-1.png",
    hero: "/projects/niani-automation/page-1.png",
    images: [
      "/projects/niani-automation/page-1.png",
      "/projects/niani-automation/page-2.png",
      "/projects/niani-automation/page-3.png",
      "/projects/niani-automation/page-4.png",
      "/projects/niani-automation/page-5.png",
      "/projects/niani-automation/page-6.png",
      "/projects/niani-automation/page-7.png",
      "/projects/niani-automation/page-8.png",
      "/projects/niani-automation/page-9.png"
    ],
    video: "",
    stack: ["Next.js", "n8n", "API REST"],
    problem:
      "Une structure avec plusieurs sites géographiques gérait les demandes de congés, les validations hiérarchiques et le reporting RH par papier ou par mail. Les dossiers se perdaient, les délais de validation étaient imprévisibles et la direction n’avait pas de vue consolidée sur les absences et les effectifs. Ils avaient besoin d’un processus unique, numérique et tracé pour tous les sites.",
    solution:
      "Nous avons mis en place un portail RH (Next.js) accessible aux collaborateurs et aux managers : dépôt des demandes de congés, validation en chaîne selon l’organigramme, et tableaux de bord pour le suivi des absences et des disponibilités. Les workflows (n8n) envoient des notifications à chaque étape (demande reçue, validée, refusée) et synchronisent les données avec les systèmes existants. L’interface est simple et utilisable même par des équipes peu habituées aux outils numériques.",
    results: [
      "Processus RH fluides, homogènes et tracés sur tous les sites",
      "Réduction des erreurs de saisie et des dossiers perdus",
      "Visibilité en temps réel sur les absences et les disponibilités pour la direction",
      "Délais de validation plus courts et plus prévisibles pour les collaborateurs"
    ],
    featured: false,
    category: "Automatisation & IA"
  },
  {
    id: "smart-contact-center",
    slug: "smart-contact-center",
    title: "Smart Contact Center",
    tagline:
      "Espace self-care et assistant automatisé pour un call center sénégalais : traiter les demandes simples en amont et libérer les agents pour les cas complexes.",
    cover: "/projects/smart-contact-center/page-1.png",
    hero: "/projects/smart-contact-center/page-1.png",
    images: [
      "/projects/smart-contact-center/page-1.png",
      "/projects/smart-contact-center/page-2.png",
      "/projects/smart-contact-center/page-3.png",
      "/projects/smart-contact-center/page-4.png",
      "/projects/smart-contact-center/page-5.png",
      "/projects/smart-contact-center/page-6.png",
      "/projects/smart-contact-center/page-7.png",
      "/projects/smart-contact-center/page-8.png"
    ],
    video: "",
    stack: ["Next.js", "Automatisation & IA", "API REST"],
    problem:
      "Un call center sénégalais recevait un volume élevé d’appels pour des questions répétitives (horaires, statut de commande, FAQ). Les équipes étaient saturées, les temps d’attente augmentaient et les agents avaient moins de temps pour les dossiers complexes ou les réclamations. Il fallait filtrer les demandes simples sans dégrader l’expérience client.",
    solution:
      "Nous avons mis en place un espace self-care (site Next.js) où les clients peuvent consulter la FAQ, vérifier le statut de leur demande ou de leur commande, et obtenir des réponses instantanées. Un assistant automatisé (chat ou formulaire guidé) traite les demandes les plus fréquentes et oriente vers un agent humain uniquement quand c’est nécessaire. L’ensemble est relié aux APIs du centre d’appels pour garder une vue unifiée des interactions et éviter les doublons.",
    results: [
      "Réduction nette du volume d’appels et de demandes simples traités par les agents",
      "Agents recentrés sur les cas à forte valeur et les situations sensibles",
      "Temps de réponse global amélioré et temps d’attente réduit pour les clients",
      "Meilleure expérience pour les clients autonomes qui trouvent une réponse immédiate"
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
    tagline:
      "Boutique en ligne pour producteurs locaux sénégalais, conçue pour vendre au‑delà de leur zone géographique en toute simplicité.",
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
      "De nombreux producteurs locaux vendaient principalement sur les marchés physiques ou via les réseaux sociaux, avec une portée limitée et une gestion des commandes compliquée (messages privés, paiements manuels, suivi approximatif). Ils avaient besoin d’une plateforme professionnelle pour toucher une clientèle plus large tout en simplifiant la gestion quotidienne.",
    solution:
      "Nous avons conçu un site e‑commerce multi‑vendeurs adapté aux réalités des producteurs locaux : création de comptes vendeurs, gestion autonome des produits, des stocks et des prix, panier unifié et paiement en ligne sécurisé via Stripe. Le parcours client a été travaillé pour être simple, clair et rassurant, avec un suivi de commande centralisé et des notifications à chaque étape. L’interface est optimisée pour le mobile afin de permettre aux clients comme aux vendeurs d’y accéder facilement.",
    results: [
      "Ouverture de nouveaux canaux de vente pour les producteurs au‑delà de leur région",
      "Expérience d’achat en ligne plus fluide et professionnelle pour les clients",
      "Centralisation des commandes et des paiements dans un seul outil",
      "Gain de temps sur la gestion des échanges et des livraisons",
    ],
    featured: false,
    category: "E-commerce"
  },
  {
    id: "multi-vendeurs",
    slug: "multi-vendeurs",
    title: "Multi-vendeurs",
    tagline:
      "Plateforme e‑commerce multi‑vendeurs permettant de centraliser les produits, les commandes et les paiements dans un seul espace.",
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
      "Un groupement de vendeurs souhaitait mutualiser leurs efforts pour vendre en ligne, mais chacun gérait ses produits, commandes et paiements de son côté. Cela créait des erreurs, des oublis et une expérience client peu fluide. Ils avaient besoin d’une plateforme unique pour regrouper l’offre, simplifier les achats pour les clients et suivre les ventes par vendeur.",
    solution:
      "Nous avons mis en place un site e‑commerce multi‑vendeurs permettant à chaque vendeur de gérer son catalogue (produits, stocks, prix) tout en offrant au client une expérience unifiée : un seul panier, un processus de paiement unique et un suivi de commande centralisé. L’intégration de Stripe assure des paiements en ligne sécurisés, et l’interface d’administration permet de suivre les performances de chaque vendeur. Le design a été pensé pour être clair, rassurant et adapté aux pics de trafic.",
    results: [
      "Nouveaux revenus générés via la vente en ligne pour l’ensemble des vendeurs",
      "Centralisation et traçabilité des commandes, même en période de forte demande",
      "Amélioration de la satisfaction et de la fidélisation client",
      "Vision plus claire des performances par vendeur et par produit",
    ],
    featured: false,
    category: "E-commerce"
  },
  {
    id: "sunu-style",
    slug: "sunu-style",
    title: "Sunu Style",
    tagline:
      "Marketplace moderne pour créateurs de mode sénégalais, pensée pour augmenter leur visibilité et professionnaliser la vente en ligne.",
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
      "De nombreux jeunes créateurs de mode sénégalais vendaient leurs pièces via Instagram, WhatsApp ou en physique, sans véritable vitrine professionnelle. La visibilité était limitée, la gestion des commandes chronophage et il n’y avait pas de suivi structuré des ventes. Ils avaient besoin d’un espace commun pour exposer leurs collections et vendre en ligne de manière plus organisée.",
    solution:
      "Nous avons développé une marketplace dédiée aux créateurs de mode avec profils vendeurs complets (bio, photos, collections), gestion du catalogue (produits, tailles, stock) et tunnel de commande simplifié. Les paiements sont sécurisés et la plateforme permet de centraliser les échanges entre créateurs et clients. Le design met l’accent sur l’univers visuel des marques, avec une expérience utilisateur fluide sur mobile pour coller aux usages des clients et des créateurs.",
    results: [
      "Visibilité en ligne renforcée pour les créateurs participants",
      "Parcours d’achat plus professionnel que la vente uniquement via réseaux sociaux",
      "Meilleure organisation des commandes et suivi des ventes par créateur",
      "Base de données exploitable pour analyser les produits et styles qui fonctionnent le mieux",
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

/** Slug URL pour une catégorie (ex. "Automatisation & IA" → "automatisation-ia") */
export function categoryToSlug(category: ProjectData["category"]): string {
  const normalized = category
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s*&\s*/g, "-")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  return normalized;
}

/** Catégorie à partir du slug (ex. "automatisation-ia" → "Automatisation & IA") */
export function slugToCategory(slug: string): ProjectData["category"] | null {
  const map: Record<string, ProjectData["category"]> = {};
  categories.forEach((cat) => {
    map[categoryToSlug(cat)] = cat;
  });
  return map[slug] ?? null;
}
