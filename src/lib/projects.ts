export type SolutionSection = {
  title: string;
  content: string;
};

export type ProjectVideo = {
  url: string;
  title?: string;
  type?: "youtube" | "vimeo" | "direct";
};

export type StackCategory = {
  label: string;
  items: string[];
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  context: string;
  problem: string;
  solution: string;
  solutionSections?: SolutionSection[];
  stack: string[];
  stackByCategory?: StackCategory[];
  resultStats: string[];
  deliverables?: string[];
  duration?: string;
  images?: string[];
  videos?: ProjectVideo[];
  /** Contenu premium pour l'étude de cas (optionnel) */
  caseStudy?: {
    heroTagline: string;
    roleLabel: string;
    highlight: string;
    contextIntro: string;
    contextBullets: string[];
    contextEnjeu: string;
    problemIntro: string;
    problemBullets: string[];
    problemHighlight: string;
    solutionIntro: string;
    whatDemonstrates: string[];
    whatDemonstratesHighlight: string;
    resultsHighlight: string;
    videoTitle?: string;
    videoSubtitle?: string;
    imagesCaption?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "kanate",
    name: "Plateforme éducative Kanate",
    subtitle: "Développement d'une plateforme éducative performante et évolutive",
    context: "Développeur FullStack · 3 mois · 2025",
    problem:
      "Besoin d'une plateforme éducative fiable avec une base de données robuste et des APIs claires pour le front-end, permettant de gérer cours, utilisateurs et contenus pédagogiques.",
    solution:
      "Conception d'une architecture robuste, développement d'API REST et intégration front-back pour garantir une expérience fluide et scalable.",
    solutionSections: [
      {
        title: "Architecture",
        content:
          "Mise en place d'une architecture client-serveur claire : Frontend SPA performant, Backend exposé via API REST, séparation stricte des responsabilités. Résultat : une base technique facile à maintenir et à faire évoluer."
      },
      {
        title: "Backend & API",
        content:
          "Conception des endpoints, authentification sécurisée, gestion des rôles utilisateurs, structuration des ressources pédagogiques. Des APIs documentées permettant une intégration fiable côté front."
      },
      {
        title: "Base de données",
        content:
          "Modélisation complète : cours, chapitres, exercices, profils, inscriptions. Optimisations : migrations versionnées, requêtes performantes, indexation stratégique. Une base robuste pensée pour la croissance."
      },
      {
        title: "Intégration Frontend",
        content:
          "Connexion du front au backend via appels API : gestion des états utilisateurs, affichage dynamique des cours, gestion des erreurs, optimisation du chargement. Objectif : fluidité et confort d'utilisation."
      },
      {
        title: "Qualité & bonnes pratiques",
        content:
          "Code structuré, architecture lisible, séparation des couches, documentation technique, respect des standards. Un projet prêt à être repris par d'autres développeurs sans friction."
      }
    ],
    stack: ["React", "Django", "Django REST Framework", "PostgreSQL", "API REST"],
    stackByCategory: [
      { label: "Frontend", items: ["React"] },
      { label: "Backend", items: ["Django", "Django REST Framework"] },
      { label: "Base de données", items: ["PostgreSQL"] },
      { label: "Architecture", items: ["API REST"] }
    ],
    caseStudy: {
      heroTagline: "Développement d'une plateforme éducative performante et évolutive",
      roleLabel: "Rôle : Développeur FullStack",
      highlight:
        "Conception d'une architecture robuste, développement d'API REST et intégration front-back pour garantir une expérience fluide et scalable.",
      contextIntro:
        "Une structure éducative souhaitait disposer d'une plateforme moderne capable de :",
      contextBullets: [
        "gérer les cours et contenus pédagogiques",
        "administrer les utilisateurs (apprenants, formateurs, administrateurs)",
        "offrir une base technique solide pour évoluer dans le temps",
        "garantir des performances stables"
      ],
      contextEnjeu:
        "Enjeu principal : construire une solution fiable, maintenable et prête à monter en charge.",
      problemIntro: "Les outils existants ne permettaient pas :",
      problemBullets: [
        "une gestion centralisée des contenus",
        "une architecture évolutive",
        "une communication claire entre front-end et back-end",
        "une expérience utilisateur fluide"
      ],
      problemHighlight:
        "Il était nécessaire de concevoir une plateforme structurée reposant sur des standards professionnels.",
      solutionIntro:
        "J'ai participé activement au développement de la plateforme en intervenant sur plusieurs axes clés :",
      whatDemonstrates: [
        "comprendre des enjeux métiers",
        "concevoir des architectures fiables",
        "développer des solutions scalables",
        "respecter les bonnes pratiques",
        "livrer un code maintenable"
      ],
      whatDemonstratesHighlight:
        "Mon objectif : créer des plateformes performantes qui génèrent une réelle valeur.",
      resultsHighlight:
        "Une solution solide capable d'accompagner la croissance du projet.",
      videoTitle: "Voir la plateforme en action",
      videoSubtitle:
        "Cette démonstration présente les principales fonctionnalités ainsi que le parcours utilisateur.",
      imagesCaption:
        "Quelques écrans de la plateforme illustrant l'interface et l'expérience utilisateur."
    },
    resultStats: [
      "APIs REST structurées et documentées",
      "Base de données robuste et évolutive",
      "Intégration front-back fluide",
      "Livrables conformes aux bonnes pratiques",
      "Code maintenable et prêt pour l'évolution"
    ],
    deliverables: [
      "Architecture API REST (endpoints, authentification)",
      "Modèles de données et migrations PostgreSQL",
      "Intégration React ↔ Django (auth, données)",
      "Documentation technique de l'API"
    ],
    duration: "3 mois",
    images: [
      "https://placehold.co/800x500/0f172a/475569?text=Interface+principale",
      "https://placehold.co/800x500/1e293b/64748b?text=Liste+des+cours",
      "https://placehold.co/800x500/0f172a/475569?text=API+%26+Backend",
      "https://placehold.co/800x500/1e293b/64748b?text=Base+de+donn%C3%A9es",
      "https://placehold.co/800x500/0f172a/475569?text=Pages+React"
    ],
    videos: [
      { url: "/portfolio/kanate/demo.mp4", title: "Démo de la plateforme", type: "direct" },
      { url: "/portfolio/kanate/parcours.mp4", title: "Parcours utilisateur", type: "direct" }
    ]
  },
  {
    slug: "ataaba",
    name: "Logiciel comptable ATAABA",
    subtitle: "Logiciel comptable & IA",
    context: "Stage Développeur FullStack · ATAABA · 2 mois · Stage en ligne",
    problem:
      "Besoin d'un logiciel comptable professionnel intégrant automatisation et intelligence artificielle pour simplifier la saisie, le suivi et la visualisation des données comptables.",
    solution:
      "Développement du logiciel (Django + React), automatisation comptable, authentification sécurisée, intégration front/back, UI/UX soignée, tableaux de bord et graphiques pour le suivi des performances.",
    solutionSections: [
      {
        title: "Application web complète",
        content:
          "Application full-stack : backend Django pour la logique métier (comptabilité, règles d'automatisation, calculs) et front React pour l'interface utilisateur. Une seule codebase pour garantir cohérence et déploiement simplifié."
      },
      {
        title: "Automatisation des tâches comptables",
        content:
          "Mise en place de workflows d'automatisation pour les opérations répétitives : saisie automatique à partir de pièces, rapprochements, génération de rapports périodiques. Réduction des erreurs et du temps de traitement pour les équipes."
      },
      {
        title: "Sécurité & authentification",
        content:
          "Système d'authentification sécurisé (connexion, rôles, droits par module). Protection des données sensibles et traçabilité des actions (qui a fait quoi, quand) pour un usage professionnel et conforme."
      },
      {
        title: "Tableaux de bord & visualisations",
        content:
          "Tableaux de bord avec indicateurs clés (chiffre d'affaires, trésorerie, soldes) et graphiques (évolution dans le temps, répartition). Interface claire pour que les décideurs comprennent rapidement la situation financière."
      },
      {
        title: "UI/UX & expérience utilisateur",
        content:
          "Interface pensée pour un usage quotidien : navigation intuitive, formulaires ergonomiques, retours visuels (succès, erreurs), chargements et messages explicites. Design cohérent sur tout le logiciel pour une prise en main rapide."
      }
    ],
    stack: ["Django", "React", "Automatisation", "IA", "UI/UX", "PostgreSQL"],
    stackByCategory: [
      { label: "Frontend", items: ["React"] },
      { label: "Backend", items: ["Django"] },
      { label: "Base de données", items: ["PostgreSQL"] },
      { label: "Fonctionnalités", items: ["Automatisation", "IA", "UI/UX"] }
    ],
    resultStats: [
      "Logiciel comptable opérationnel",
      "Automatisation des processus comptables",
      "Authentification sécurisée",
      "Tableaux de bord et visualisations",
      "Interface utilisateur claire et professionnelle"
    ],
    deliverables: [
      "Application web complète (front + back)",
      "Module d'automatisation des tâches comptables",
      "Tableaux de bord et graphiques",
      "Système d'authentification et de droits"
    ],
    duration: "2 mois",
    images: [
      "https://placehold.co/800x500/0f172a/475569?text=Dashboard",
      "https://placehold.co/800x500/1e293b/64748b?text=Saisie+comptable",
      "https://placehold.co/800x500/0f172a/475569?text=Tableaux+de+bord",
      "https://placehold.co/800x500/1e293b/64748b?text=Authentification",
      "https://placehold.co/800x500/0f172a/475569?text=Rapports",
      "https://placehold.co/800x500/1e293b/64748b?text=Automatisation"
    ],
    videos: [
      { url: "/portfolio/ataaba/demo.mp4", title: "Démo du logiciel", type: "direct" },
      { url: "/portfolio/ataaba/tableaux-bord.mp4", title: "Tableaux de bord en action", type: "direct" },
      { url: "/portfolio/ataaba/automatisation.mp4", title: "Workflows d'automatisation", type: "direct" }
    ]
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
