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
    | "Automatisation & IA";
};

export const categories: ProjectData["category"][] = [
  "Sites web professionnels",
  "Applications métier",
  "E-commerce",
  "Tableaux de bord & Data",
  "Solutions pour entreprises",
  "Automatisation & IA"
];

const projects: ProjectData[] = [
  {
    id: "kanate",
    slug: "plateforme-educative-kanate",
    title: "Plateforme éducative Kanate",
    tagline: "Développement FullStack d'une plateforme e-learning robuste.",
    cover: "/projects/kanate/cover.jpg",
    hero: "/projects/kanate/hero.jpg",
    images: [
      "/projects/kanate/screen1.jpg",
      "/projects/kanate/screen2.jpg",
      "/projects/kanate/screen3.jpg"
    ],
    video: "", // ex: "https://www.youtube.com/embed/VIDEO_ID"
    stack: ["React", "Django", "PostgreSQL", "API REST"],
    problem:
      "Créer une plateforme éducative fiable capable de gérer utilisateurs, cours et contenus pédagogiques.",
    solution:
      "Mise en place d'une architecture client-serveur avec API REST, base de données optimisée et intégration front-back.",
    results: [
      "APIs structurées et documentées",
      "Base de données évolutive",
      "Architecture maintenable",
      "Intégration fluide"
    ],
    featured: true,
    category: "Applications métier"
  },
  {
    id: "ataaba",
    slug: "logiciel-comptable-ataaba",
    title: "Logiciel comptable ATAABA",
    tagline: "Logiciel comptable professionnel avec automatisation et IA.",
    cover: "/projects/ataaba/cover.jpg",
    hero: "/projects/ataaba/hero.jpg",
    images: [
      "/projects/ataaba/screen1.jpg",
      "/projects/ataaba/screen2.jpg",
      "/projects/ataaba/screen3.jpg"
    ],
    video: "",
    stack: ["Django", "React", "PostgreSQL", "Automatisation", "IA", "UI/UX"],
    problem:
      "Besoin d'un logiciel comptable professionnel intégrant automatisation et intelligence artificielle pour simplifier la saisie, le suivi et la visualisation des données comptables.",
    solution:
      "Développement du logiciel (Django + React), automatisation comptable, authentification sécurisée, intégration front/back, UI/UX soignée, tableaux de bord et graphiques pour le suivi des performances.",
    results: [
      "Logiciel comptable opérationnel",
      "Automatisation des processus comptables",
      "Authentification sécurisée",
      "Tableaux de bord et visualisations",
      "Interface utilisateur claire et professionnelle"
    ],
    featured: true,
    category: "Tableaux de bord & Data"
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
