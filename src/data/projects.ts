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
  "Solutions pour entreprises",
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
