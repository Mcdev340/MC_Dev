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
  stack: string[];
  problem: string;
  solution: string;
  results: string[];
  featured: boolean;
  /** Badge honnête affiché sur la fiche. */
  badge: "Projet client" | "Projet pilote" | "Projet personnel";
  /** Lien vers le site en ligne, s'il est vérifiable. */
  liveUrl?: string;
  category:
    | "Sites web professionnels"
    | "Applications métier"
    | "E-commerce"
    | "Tableaux de bord & Data"
    | "Solutions pour entreprises"
    | "Automatisation & IA"
    | "Affiche & Branding";
};

export const categories: ProjectData["category"][] = [
  "Sites web professionnels",
  "Applications métier",
  "E-commerce",
  "Tableaux de bord & Data",
  "Solutions pour entreprises",
  "Automatisation & IA",
  "Affiche & Branding",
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
      "/projects/Bigitalis/page-5.png",
    ],
    stack: ["React", "Next.js", "Tailwind CSS"],
    problem:
      "Bigitalis est une agence spécialisée en solutions digitales et business qui disposait d’un site ancien, peu clair sur ses offres et peu adapté au mobile. Les prospects ne comprenaient pas rapidement la valeur ajoutée de l’agence, et le site générait très peu de demandes de contact. Il fallait une vitrine à la hauteur de leur positionnement premium.",
    solution:
      "Nous avons repensé entièrement le site vitrine pour structurer l’offre autour des besoins réels des clients : conseil, développement, data. Le nouveau site met en avant les services clés, les cas clients et les preuves sociales, avec une page d’accueil orientée conversion. Le design, moderne et épuré, est optimisé pour le mobile et les performances. Un parcours de contact simple a été mis en place (CTA clairs, formulaires courts) afin de faciliter la prise de rendez-vous et renforcer la crédibilité auprès des décideurs.",
    results: [
      "Compréhension immédiate des services grâce à une navigation claire",
      "Image de marque renforcée et alignée avec le positionnement premium de l’agence",
      "Hausse du nombre de demandes de contact via le site après mise en ligne",
      "Base solide pour lancer des campagnes de prospection et de trafic ciblé",
    ],
    featured: true,
    badge: "Projet client",
    liveUrl: "https://bigitalis.com/",
    category: "Sites web professionnels",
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
      "/projects/optima-ia/page-5.png",
    ],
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
    badge: "Projet client",
    liveUrl: "https://www.optimaia.sn/",
    category: "Sites web professionnels",
  },
  {
    id: "cabinet-expertise",
    slug: "cabinet-expertise",
    title: "Cabinet Expertise",
    tagline:
      "Site vitrine professionnel pour un cabinet de conseil, conçu pour valoriser l’expertise et faciliter la prise de contact avec les décideurs.",
    cover: "/projects/cabinet-expertise/page 1.png",
    hero: "/projects/cabinet-expertise/page 1.png",
    images: [
      "/projects/cabinet-expertise/page 1.png",
      "/projects/cabinet-expertise/page 2.png",
      "/projects/cabinet-expertise/page 3.png",
      "/projects/cabinet-expertise/page 4.png",
      "/projects/cabinet-expertise/page 5.png",
      "/projects/cabinet-expertise/page 6.png",
      "/projects/cabinet-expertise/page 7.png",
    ],
    stack: ["React", "Next.js", "Tailwind CSS"],
    problem:
      "Un cabinet de conseil en stratégie avait besoin d’une vitrine en ligne à la hauteur de son positionnement. L’ancien site était obsolète et ne reflétait pas la qualité des services proposés. Il fallait une présence digitale claire, rassurante et orientée conversion pour attirer des clients qualifiés.",
    solution:
      "Nous avons conçu un site vitrine moderne et épuré mettant en avant l’expertise du cabinet, ses domaines d’intervention et ses références. La navigation est intuitive, le design professionnel renforce la crédibilité, et les appels à l’action stratégiquement placés facilitent les prises de contact. Le site est responsive, performant et optimisé pour le référencement.",
    results: [
      "Image de marque renforcée et alignée avec le positionnement premium",
      "Augmentation des demandes de contact via le site",
      "Présence digitale professionnelle et rassurante pour les prospects",
      "Base solide pour les campagnes de prospection et de notoriété",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Sites web professionnels",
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
      "/projects/senbiz-solutions/page-5.png",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    problem:
      "Une PME sénégalaise gérait ses ventes, stocks, commandes et facturation sur plusieurs outils (Excel, mails, carnets), sans vue d’ensemble. Les doublons de saisie, les oublis et les délais de mise à jour compliquaient le pilotage et la relation avec les clients. Ils avaient besoin d’une solution unique, fiable et accessible pour toute l’équipe.",
    solution:
      "Nous avons conçu et déployé une plateforme web (Next.js, TypeScript, PostgreSQL) centralisant les clients, les commandes, la facturation et les stocks dans une seule interface. Chaque acteur dispose d’un accès adapté à son rôle ; les données sont synchronisées en temps réel et la traçabilité des opérations est assurée. L’interface a été pensée pour être simple à prendre en main, même pour des équipes peu habituées aux outils numériques.",
    results: [
      "Vision centralisée et à jour de l’activité pour la direction",
      "Réduction des erreurs de saisie et des doublons",
      "Gain de temps significatif sur la gestion quotidienne et les reporting",
      "Base solide pour scaler l’activité sans multiplier les outils",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Solutions pour entreprises",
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
      "/projects/sahel-logistics/page-8.png",
    ],
    stack: ["Next.js", "Tailwind CSS", "API REST"],
    problem:
      "Une entreprise de logistique au Sénégal gérait les livraisons par téléphone et feuilles papier : le siège et les équipes terrain n’avaient pas la même information sur l’état des colis et des tournées. Les retards et incidents étaient difficiles à anticiper, et les clients B2B demandaient des mises à jour sans réponse fiable. Il fallait une visibilité partagée et en temps réel.",
    solution:
      "Nous avons mis en place un portail web (Next.js) relié aux APIs métier : suivi des colis, planification et suivi des tournées, enregistrement des incidents et alertes. Les chauffeurs et le back-office voient la même donnée ; les clients B2B peuvent consulter le statut de leurs livraisons. L’interface est utilisable sur mobile pour les équipes terrain et sur desktop pour le siège.",
    results: [
      "Coordination renforcée entre siège et terrain, une seule source de vérité",
      "Réduction des litiges et des appels de relance grâce à la traçabilité",
      "Visibilité en temps réel pour les clients B2B, meilleure satisfaction",
      "Pilotage plus réactif des retards et incidents",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Solutions pour entreprises",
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
      "/projects/ndakaru-consulting/page-7.png",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    problem:
      "Une société de conseil basée à Dakar envoyait comptes-rendus de mission, livrables et factures par mail. Les clients perdaient des pièces, demandaient des renvois et l’équipe passait du temps à rechercher les bons documents. Il fallait un espace dédié, sécurisé et professionnel où chaque client retrouve l’historique de ses missions et de ses échanges.",
    solution:
      "Nous avons créé un portail client (Next.js, TypeScript, PostgreSQL) avec authentification sécurisée : chaque client accède uniquement à ses projets, livrables et factures. Les documents sont organisés par mission et par type ; l’équipe support peut déposer les nouveaux livrables sans ressaisie. L’interface est sobre et rassurante pour des décideurs et des responsables projet.",
    results: [
      "Meilleure expérience client : accès autonome à tous les documents",
      "Centralisation des livrables et factures, plus de pièces perdues",
      "Gain de temps pour l’équipe support et moins de demandes de renvoi",
      "Image professionnelle renforcée auprès des clients",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Solutions pour entreprises",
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
      "/projects/dak-auto-flow/page-8.png",
    ],
    stack: ["Next.js", "n8n", "API REST", "PostgreSQL"],
    problem:
      "Une entreprise de services à Dakar passait plusieurs heures par semaine sur des tâches répétitives : relances clients par mail, génération de devis à la main, mise à jour du CRM après chaque échange. Les oublis et retards nuisaient à la relation client, et l’équipe commerciale avait moins de temps pour prospecter et conclure. Ils avaient besoin d’automatiser ces flux sans tout réécrire.",
    solution:
      "Nous avons conçu et déployé des scénarios d’automatisation (n8n) reliés au site web et au CRM : envoi automatique des relances selon des règles (impayés, devis non signés), génération des devis et documents à partir des données déjà saisies, et synchronisation bidirectionnelle avec la base PostgreSQL. Une interface Next.js permet à l’équipe de suivre les workflows et de lancer des actions manuelles si besoin. Les processus ont été définis avec eux pour coller à leurs habitudes et à leur rythme.",
    results: [
      "Réduction nette du temps passé sur les tâches répétitives (relances, devis, saisie CRM)",
      "Meilleure réactivité et régularité vis-à-vis des clients, moins d’oublis",
      "Suivi plus fiable des opportunités commerciales et des impayés",
      "Équipe commerciale recentrée sur la vente et l’accompagnement client",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Automatisation & IA",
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
      "/projects/niani-automation/page-9.png",
    ],
    stack: ["Next.js", "n8n", "API REST"],
    problem:
      "Une structure avec plusieurs sites géographiques gérait les demandes de congés, les validations hiérarchiques et le reporting RH par papier ou par mail. Les dossiers se perdaient, les délais de validation étaient imprévisibles et la direction n’avait pas de vue consolidée sur les absences et les effectifs. Ils avaient besoin d’un processus unique, numérique et tracé pour tous les sites.",
    solution:
      "Nous avons mis en place un portail RH (Next.js) accessible aux collaborateurs et aux managers : dépôt des demandes de congés, validation en chaîne selon l’organigramme, et tableaux de bord pour le suivi des absences et des disponibilités. Les workflows (n8n) envoient des notifications à chaque étape (demande reçue, validée, refusée) et synchronisent les données avec les systèmes existants. L’interface est simple et utilisable même par des équipes peu habituées aux outils numériques.",
    results: [
      "Processus RH fluides, homogènes et tracés sur tous les sites",
      "Réduction des erreurs de saisie et des dossiers perdus",
      "Visibilité en temps réel sur les absences et les disponibilités pour la direction",
      "Délais de validation plus courts et plus prévisibles pour les collaborateurs",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Automatisation & IA",
  },
  {
    id: "accidents-de-la-route",
    slug: "accidents-de-la-route",
    title: "Accidents de la Route",
    tagline:
      "Tableau de bord décisionnel sur les accidents de la route : visualisation, analyse et pilotage des actions de prévention.",
    cover: "/projects/Accidents_de_la_Route/page-1.png",
    hero: "/projects/Accidents_de_la_Route/page-1.png",
    images: [
      "/projects/Accidents_de_la_Route/page-1.png",
      "/projects/Accidents_de_la_Route/page-2.png",
      "/projects/Accidents_de_la_Route/page-3.png",
      "/projects/Accidents_de_la_Route/page-4.png",
      "/projects/Accidents_de_la_Route/page-5.png",
    ],
    stack: ["Power BI", "Power BI Service"],
    problem:
      "Une insécurité routière persistante : malgré une baisse d’environ 11,9 % des victimes totales, le volume reste critique (195 700 victimes sur l’année). Points d’alerte majeurs : vulnérabilité par infrastructure (145 000 accidents sur routes à chaussée unique — single carriageway —, principal point noir) ; typologie des véhicules (les voitures particulières impliquées dans l’écrasante majorité des cas, 155 804 victimes, loin devant motos et bus) ; zones à risque (urbain nettement plus accidentogène, 61,95 %, que le rural) ; pic temporel en novembre (conditions météo et baisse de luminosité) ; concentration géographique extrême autour des grandes métropoles.",
    solution:
      "Tableau de bord décisionnel (React, Next.js, Power BI) pour piloter la prévention. Axes d’amélioration intégrés : (1) Infrastructures — sécurisation des single carriageways (séparateurs de voies, accotements, zones de dépassement), urbanisme apaisé en zone urbaine (zones 30, protection des carrefours) ; (2) Prévention et régulation — campagnes ciblées octobre-novembre (visibilité, pneus, fatigue), renforcement des contrôles techniques et de la surveillance automatisée sur les axes urbains denses ; (3) Éclairage et visibilité — 26,16 % des victimes liées à la nuit ou au mauvais éclairage : modernisation du réseau (éclairage LED intelligent aux points critiques). Cartes, graphiques et filtres pour prioriser les actions.",
    results: [
      "Identification des points noirs (chaussées à voie unique, zones urbaines, pic de novembre)",
      "Pilotage des axes : infrastructures, campagnes ciblées, éclairage aux points critiques",
      "Décisions fondées sur la typologie des véhicules et la concentration géographique",
      "Meilleure priorisation des investissements et de la prévention pour les gestionnaires",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Tableaux de bord & Data",
  },
  {
    id: "cas-des-ressources-humaines",
    slug: "cas-des-ressources-humaines",
    title: "Cas des ressources humaines",
    tagline:
      "Dashboard RH pour piloter effectifs, absences, recrutement et formation dans une structure à forte croissance.",
    cover: "/projects/Cas_des_ressources_humaines/page-1.png",
    hero: "/projects/Cas_des_ressources_humaines/page-1.png",
    images: [
      "/projects/Cas_des_ressources_humaines/page-1.png",
      "/projects/Cas_des_ressources_humaines/page-2.png",
      "/projects/Cas_des_ressources_humaines/page-3.png",
      "/projects/Cas_des_ressources_humaines/page-4.png",
      "/projects/Cas_des_ressources_humaines/page-5.png",
    ],
    stack: ["Power BI", "Power BI Service"],
    problem:
      "Déséquilibre de la structure de l’emploi et satisfaction mitigée. L’analyse des données révèle trois points de friction majeurs : (1) Déséquilibre de genre marqué — prédominance masculine nette, notamment en R&D et dans les 25-44 ans ; (2) Satisfaction au travail perfectible — note moyenne 2,73/4, 289 employés au niveau le plus bas (niveau 1), Sales Representatives particulièrement touchés ; (3) Écart de revenus par rôle — disparité massive entre Managers/Research Directors (16K-17K) et rôles opérationnels (Sales Representatives, Laboratory Technicians autour de 3K), ce qui peut expliquer la satisfaction moyenne.",
    solution:
      "Dashboard RH (Power BI, Power BI Service) pour piloter la diversité, l’engagement et la rémunération. Axes d’amélioration intégrés : (1) Diversification et inclusion (DEI) — équilibrage du recrutement (profils féminins en R&D et Sales), gestion des âges (moyenne 36,92 ans, mieux intégrer les 55+ pour le transfert de compétences) ; (2) Engagement employé — plan d’action pour les Sales (environnement, primes), système de reconnaissance et perspectives d’évolution ; (3) Rémunération et formation — révision de la courbe salariale pour réduire l’écart, valorisation des diplômes (formation continue Bachelor vers Master/Doctorate).",
    results: [
      "Identification des déséquilibres (genre, satisfaction, rémunération) pour la direction RH",
      "Pilotage DEI, engagement et courbe salariale via un seul tableau de bord",
      "Décisions fondées sur les rôles les plus impactés (Sales, Lab Tech) et les tranches d’âge",
      "Meilleure priorisation des plans d’action (recrutement, formation, reconnaissance)",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Tableaux de bord & Data",
  },
  {
    id: "hospital-das",
    slug: "hospital-das",
    title: "Hospital DAS",
    tagline:
      "Tableau de bord décisionnel pour un établissement de santé : indicateurs cliniques, occupation des lits et pilotage de la qualité des soins.",
    cover: "/projects/Hospital_das/page-1.png",
    hero: "/projects/Hospital_das/page-1.png",
    images: [
      "/projects/Hospital_das/page-1.png",
      "/projects/Hospital_das/page-2.png",
      "/projects/Hospital_das/page-3.png",
      "/projects/Hospital_das/page-4.png",
      "/projects/Hospital_das/page-5.png",
      "/projects/Hospital_das/page-6.png",
      "/projects/Hospital_das/page-7.png",
    ],
    stack: ["Power BI", "Power BI Service", "BI & Data", "Excel / SQL"],
    problem:
      "Un établissement de santé gérait ses indicateurs (occupation, séjours, délais, activité par service) sur des tableaux Excel et des rapports papier. La direction et les cadres médicaux n’avaient pas de vue consolidée en temps quasi réel pour piloter les lits, anticiper les pics d’activité ou suivre la qualité des soins. Les données étaient dispersées et les décisions prises avec retard.",
    solution:
      "Nous avons conçu un tableau de bord hospitalier (Power BI, Power BI Service) centralisant les indicateurs clés : occupation des lits par service et par période, durée moyenne de séjour, activité par type de prise en charge, délais et flux. Les vues sont filtrables par date, par service et par type d’indicateur. L’interface permet à la direction et aux responsables de service de suivre les performances, d’identifier les goulots d’étranglement et de partager des rapports ciblés sans ressaisie.",
    results: [
      "Vision centralisée et à jour des indicateurs pour la direction et les cadres",
      "Pilotage de l’occupation et des flux pour une meilleure répartition des ressources",
      "Identification des tendances et des points à améliorer (délais, séjours, activité)",
      "Réduction du temps passé à produire les reporting et base pour la qualité des soins",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Tableaux de bord & Data",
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
      "/projects/teranga-market/page-9.png",
    ],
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
    badge: "Projet personnel",
    category: "E-commerce",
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
      "/projects/Multi-vendeurs/page-7.png",
    ],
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
    badge: "Projet personnel",
    category: "E-commerce",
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
      "/projects/sunu-style/page-6.png",
    ],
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
    badge: "Projet personnel",
    category: "E-commerce",
  },
  {
    id: "occazcar",
    slug: "occazcar",
    title: "Trouvez votre voiture d'occasion idéale avec OccazCar",
    tagline:
      "Plateforme web moderne pour acheter et vendre des voitures d'occasion en toute confiance, avec un parcours simple et sécurisé.",
    cover: "/projects/Occazcar/page 1.png",
    hero: "/projects/Occazcar/page 1.png",
    images: [
      "/projects/Occazcar/page 1.png",
      "/projects/Occazcar/page 2.png",
      "/projects/Occazcar/page 3.png",
      "/projects/Occazcar/page 4.png",
      "/projects/Occazcar/page 5.png",
      "/projects/Occazcar/page 6.png",
      "/projects/Occazcar/page 7.png",
      "/projects/Occazcar/page 8.png",
      "/projects/Occazcar/page 9.png",
      "/projects/Occazcar/page 10.png",
      "/projects/Occazcar/page 11.png",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn-ui"],
    problem:
      "Le marché de la voiture d'occasion manque de confiance, de transparence et de simplicité : les acheteurs ont du mal à vérifier l'historique du véhicule, la fiabilité du vendeur et à comparer les offres, tandis que les vendeurs peinent à toucher un large public, à valoriser leurs annonces et à gérer la partie administrative et sécurité. Les parcours sont éclatés entre sites d'annonces, garages, banques et démarches administratives, sans outil unifié ni back-office professionnel.",
    solution:
      "OccazCar est une plateforme web moderne d'achat/vente de voitures d'occasion, construite avec React, TypeScript, Vite, Tailwind et shadcn-ui. Elle propose un catalogue de voitures avec recherche et filtres avancés, un système de comptes pour acheteurs et vendeurs (gestion de profil, annonces, favoris), un back-office administrateur simulé pour la modération, les statistiques et la sécurité, ainsi qu'un chatbot CarBot qui accompagne les utilisateurs dans leurs démarches et assiste l'administrateur dans la vue globale de la plateforme. L'interface est moderne, responsive, avec gestion du thème clair/sombre.",
    results: [
      "Espace dédié pour les vendeurs et acheteurs : création de compte, dépôt et gestion des annonces de voitures dans une interface claire",
      "Parcours d'achat plus structuré et rassurant pour les acheteurs grâce au catalogue filtrable et aux informations centralisées",
      "Back-office administrateur simulé permettant de visualiser les statistiques globales, de suivre la modération et les aspects sécurité de la plateforme",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Applications métier",
  },
  {
    id: "gestion-plaintes-citoyenne",
    slug: "gestion-plaintes-citoyenne",
    title: "Plateforme Numerique de Gestion de plaintes Citoyenne",
    tagline:
      "SAMA PLAINTE, une plateforme numérique innovante conçue pour améliorer la gestion des plaintes citoyennes au Sénégal.",
    cover: "/projects/Gestion_Plaintes_Citoyenne/page 1.png",
    hero: "/projects/Gestion_Plaintes_Citoyenne/page 1.png",
    images: [
      "/projects/Gestion_Plaintes_Citoyenne/page 1.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 2.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 3.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 4.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 5.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 6.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 7.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 8.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 9.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 10.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 11.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 12.png",
      "/projects/Gestion_Plaintes_Citoyenne/page 13.png",
    ],
    stack: ["React", "Django", "PostgreSQL"],
    problem:
      "Au Sénégal, malgré les efforts constants de modernisation et de digitalisation des services publics, les citoyens rencontrent encore d'importantes difficultés pour transmettre efficacement leurs plaintes et doléances aux autorités compétentes. Les canaux traditionnels de communication demeurent souvent informels, dispersés et peu efficaces, entraînant frustrations, insatisfactions et perte de confiance envers les institutions publiques. Cette situation souligne la nécessité de mettre en place des outils modernes et structurés permettant aux citoyens d'exprimer leurs préoccupations tout en garantissant un traitement rapide, transparent et responsable de celles-ci.",
    solution:
      "SAMA PLAINTES est une plateforme web intuitive et moderne qui permet aux citoyens sénégalais de signaler facilement leurs problèmes (eau, électricité, voirie, etc.) aux autorités locales, avec un suivi transparent et un traitement rapide.\n\nPour les citoyens : simplicité au quotidien — Accès 24h/24 sur mobile ou ordinateur via une interface claire en français et wolof. Dépôt de plainte en 3 clics : description, photos/vidéos, localisation GPS auto, niveau d'urgence. Suivi personnel en temps réel (statuts : reçue, assignée, en cours, résolue…) avec notifications SMS/email.\n\nPour les autorités : efficacité centralisée — Plaintes routées automatiquement vers la bonne mairie/service selon localisation et type. Tableaux de bord dédiés : assignation, traitement, messagerie interne, relances auto en cas de retard. Rapports analytiques pour superviseurs (stats, performances, tendances par région).\n\nGains immédiats : zéro papier et moins de déplacements ; délais divisés par 3 grâce à l'automatisation ; transparence totale et évaluations post-résolution ; stack Django/React, prêt pour tout le Sénégal, coût OVH abordable.",
    results: [
      "Soumission des plaintes 24/7 sans déplacement physique",
      "Suivi en temps réel de l’état de chaque dossier par le citoyen",
      "Meilleure coordination entre services grâce à des workflows numériques",
      "Plus de transparence et de redevabilité vis-à-vis des citoyens",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Applications métier",
  },
  {
    id: "sama-ouvrier",
    slug: "sama-ouvrier",
    title: "Sama Ouvrier",
    tagline:
      "Place de marché moderne pour mettre en relation clients et artisans de confiance avec un suivi structuré.",
    cover: "/projects/sama_ouvrier/page 1.png",
    hero: "/projects/sama_ouvrier/page 1.png",
    images: [
      "/projects/sama_ouvrier/page 1.png",
      "/projects/sama_ouvrier/page 2.png",
      "/projects/sama_ouvrier/page 3.png",
      "/projects/sama_ouvrier/page 4.png",
      "/projects/sama_ouvrier/page 5.png",
      "/projects/sama_ouvrier/page 6.png",
      "/projects/sama_ouvrier/page 7.png",
      "/projects/sama_ouvrier/page 8.png",
      "/projects/sama_ouvrier/page 9.png",
      "/projects/sama_ouvrier/page 10.png",
      "/projects/sama_ouvrier/page 11.png",
      "/projects/sama_ouvrier/page 12.png",
      "/projects/sama_ouvrier/page 13.png",
    ],
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    problem:
      "Difficulté à mettre en relation clients et artisans de confiance faute de place de marché centralisée. Recherche peu structurée (bouche à oreille, petites annonces éparses), manque de visibilité et de professionnalisation pour les artisans (peu d’outils pour présenter un portfolio, se différencier, recueillir des avis) et suivi des échanges très dispersé entre téléphone, WhatsApp et autres canaux, sans tableau de bord ni mécanismes clairs de confiance.",
    solution:
      "Sama Ouvrier est une plateforme web moderne construite avec React et TypeScript, proposant des pages dédiées pour les tableaux de bord artisans et clients, des profils et portfolios d’artisans, la gestion d’annonces, et une mise en relation structurée. La plateforme intègre Supabase pour la gestion des données, des contexts pour l’authentification, les notifications et le thème, ainsi qu’un chatbot IA pour guider les utilisateurs. L’interface s’appuie sur une bibliothèque de composants UI réutilisables pour offrir une expérience cohérente, responsive et professionnelle.",
    results: [
      "Pour les clients : recherche d’artisan plus rapide et plus fiable grâce aux filtres par métier, localisation et aux profils détaillés avec avis",
      "Pour les artisans : gain de visibilité et d’image professionnelle via un profil complet, un portfolio et une gestion d’annonces avec options premium",
      "Pour la plateforme : base technique solide et évolutive (React/TS, Supabase, composants UI, hooks personnalisés) prête à accueillir de nouveaux cas d’usage",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Applications métier",
  },
  {
    id: "pack-branding-conseil",
    slug: "pack-branding-conseil",
    title: "Pack Affiche & Logo pour cabinet de conseil",
    tagline:
      "Création d’un logo, d’une mini charte graphique et d’affiches pour professionnaliser l’image d’un cabinet de conseil.",
    cover: "/projects/Pack_branding_conseil/page-1.png",
    hero: "/projects/Pack_branding_conseil/page-1.png",
    images: [
      "/projects/Pack_branding_conseil/page-1.png",
      "/projects/Pack_branding_conseil/page-2.png",
      "/projects/Pack_branding_conseil/page-3.png",
      "/projects/Pack_branding_conseil/page-4.png",
    ],
    stack: ["Figma", "Illustrator"],
    problem:
      "Un cabinet de conseil manquait de cohérence visuelle : ancien logo, supports hétérogènes, difficile de transmettre un positionnement premium à ses prospects.",
    solution:
      "Création d’un nouveau logo, d’un système de couleurs et de typographies, ainsi que d’affiches et visuels pour les réseaux sociaux alignés avec le positionnement du cabinet. Tous les éléments ont été livrés dans des formats prêts pour le web et l’impression.",
    results: [
      "Image de marque plus professionnelle et cohérente sur tous les supports",
      "Meilleure perception de la valeur par les prospects",
      "Base graphique claire pour les futures campagnes marketing",
    ],
    featured: false,
    badge: "Projet personnel",
    category: "Affiche & Branding",
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getProjectsSortedByFeatured(): ProjectData[] {
  return [...projects].sort((a, b) =>
    a.featured === b.featured ? 0 : a.featured ? -1 : 1,
  );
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

/** Catégories qui ne correspondent plus aux services proposés. */
const HIDDEN_CATEGORIES: ProjectData["category"][] = [
  "Tableaux de bord & Data",
  "Affiche & Branding",
];

export const visibleCategories = categories.filter(
  (c) => !HIDDEN_CATEGORIES.includes(c),
);

/** Projets affichés sur le site : clients avec lien en ligne d'abord. */
export function getVisibleProjects(): ProjectData[] {
  const rank = (p: ProjectData) =>
    (p.badge === "Projet client" ? 0 : p.badge === "Projet pilote" ? 1 : 2) * 2 +
    (p.liveUrl ? 0 : 1);
  return projects
    .filter((p) => !HIDDEN_CATEGORIES.includes(p.category))
    .sort((a, b) => rank(a) - rank(b));
}
