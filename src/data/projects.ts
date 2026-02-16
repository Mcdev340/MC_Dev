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
    id: "optima-ia",
    slug: "optima-ia",
    title: "Optima IA",
    tagline: "Site vitrine pour une startup spécialisée en solutions d'intelligence artificielle.",
    cover: "/projects/optima-ia/cover.png",
    hero: "/projects/optima-ia/hero.png",
    images: [
      "/projects/optima-ia/screen1.png",
      "/projects/optima-ia/screen2.png",
      "/projects/optima-ia/screen3.png",
      "/projects/optima-ia/screen4.png"
    ],
    video: "",
    stack: ["React", "Next.js", "Tailwind CSS", "IA"],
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
