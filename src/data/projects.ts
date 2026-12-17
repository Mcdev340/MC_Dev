/**
 * Données centralisées des projets — structure obligatoire.
 * Ajouter un projet : 1) images dans /public/projects/[id]/ 2) nouvel objet ici.
 * Les textes sont écrits en français et en anglais ({ fr, en }).
 * « badge » et « category » restent des clés françaises (filtres, adresses) :
 * leur libellé affiché passe par badgeLabel() et categoryLabel().
 */

import type { Lang } from "@/lib/i18n";

type Localized<T> = { fr: T; en: T };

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

/** Projet tel qu'il est écrit dans ce fichier, avec ses textes dans les deux langues. */
type ProjectSource = Omit<ProjectData, "tagline" | "problem" | "solution" | "results"> & {
  tagline: Localized<string>;
  problem: Localized<string>;
  solution: Localized<string>;
  results: Localized<string[]>;
};

const CATEGORY_LABELS_EN: Record<ProjectData["category"], string> = {
  "Sites web professionnels": "Business websites",
  "Applications métier": "Business applications",
  "E-commerce": "E-commerce",
  "Tableaux de bord & Data": "Dashboards & Data",
  "Solutions pour entreprises": "Business solutions",
  "Automatisation & IA": "Automation & AI",
  "Affiche & Branding": "Posters & Branding",
};

export function categoryLabel(category: ProjectData["category"], lang: Lang): string {
  return lang === "en" ? CATEGORY_LABELS_EN[category] : category;
}

const BADGE_LABELS_EN: Record<ProjectData["badge"], string> = {
  "Projet client": "Client project",
  "Projet pilote": "Pilot project",
  "Projet personnel": "Personal project",
};

export function badgeLabel(badge: ProjectData["badge"], lang: Lang): string {
  return lang === "en" ? BADGE_LABELS_EN[badge] : badge;
}

export const categories: ProjectData["category"][] = [
  "Sites web professionnels",
  "Applications métier",
  "E-commerce",
  "Tableaux de bord & Data",
  "Solutions pour entreprises",
  "Automatisation & IA",
  "Affiche & Branding",
];

const projectSources: ProjectSource[] = [
  {
    id: "bigitalis",
    slug: "bigitalis",
    title: "Bigitalis",
    tagline: {
      fr: "Site vitrine premium pour une agence digitale B2B, conçu pour rassurer les prospects et générer des prises de contact qualifiées.",
      en: "A premium website for a B2B digital agency, built to reassure prospects and generate qualified inquiries.",
    },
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
    problem: {
      fr: "Bigitalis est une agence spécialisée en solutions digitales et business qui disposait d’un site ancien, peu clair sur ses offres et peu adapté au mobile. Les prospects ne comprenaient pas rapidement la valeur ajoutée de l’agence, et le site générait très peu de demandes de contact. Il fallait une vitrine à la hauteur de leur positionnement premium.",
      en: "Bigitalis is an agency specializing in digital and business solutions. Its old website was unclear about its services and poorly suited to mobile. Prospects didn't quickly grasp the agency's added value, and the site generated very few inquiries. It needed a showcase that matched its premium positioning.",
    },
    solution: {
      fr: "Nous avons repensé entièrement le site vitrine pour structurer l’offre autour des besoins réels des clients : conseil, développement, data. Le nouveau site met en avant les services clés, les cas clients et les preuves sociales, avec une page d’accueil orientée conversion. Le design, moderne et épuré, est optimisé pour le mobile et les performances. Un parcours de contact simple a été mis en place (CTA clairs, formulaires courts) afin de faciliter la prise de rendez-vous et renforcer la crédibilité auprès des décideurs.",
      en: "We completely redesigned the website to organize the offer around customers' real needs: consulting, development, data. The new site highlights the key services, client cases and social proof, with a conversion-focused home page. The clean, modern design is optimized for mobile and performance. A simple contact path (clear calls to action, short forms) makes booking a meeting easy and builds credibility with decision-makers.",
    },
    results: {
      fr: [
        "Compréhension immédiate des services grâce à une navigation claire",
        "Image de marque renforcée et alignée avec le positionnement premium de l’agence",
        "Hausse du nombre de demandes de contact via le site après mise en ligne",
        "Base solide pour lancer des campagnes de prospection et de trafic ciblé",
      ],
      en: [
        "Services understood at a glance thanks to clear navigation",
        "A stronger brand image, aligned with the agency's premium positioning",
        "More inquiries through the website after launch",
        "A solid base for prospecting and targeted traffic campaigns",
      ],
    },
    featured: true,
    badge: "Projet client",
    liveUrl: "https://bigitalis.com/",
    category: "Sites web professionnels",
  },
  {
    id: "optima-ia",
    slug: "optima-ia",
    title: "Optima IA",
    tagline: {
      fr: "Site vitrine stratégique pour une startup IA, pensé pour expliquer clairement l’offre et générer des prises de contact qualifiées.",
      en: "A strategic website for an AI startup, designed to explain the offer clearly and generate qualified inquiries.",
    },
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
    problem: {
      fr: "Optima IA est une startup spécialisée en solutions d'intelligence artificielle pour les entreprises. Leur ancien site était très basique, expliquait mal la valeur de leurs offres et ne donnait pas confiance à des décideurs non techniques. Ils avaient besoin d'une vitrine claire, professionnelle et orientée génération de leads B2B.",
      en: "Optima IA is a startup specializing in artificial intelligence solutions for businesses. Their old website was very basic, did a poor job of explaining the value of their offers and didn't inspire confidence in non-technical decision-makers. They needed a clear, professional showcase focused on B2B lead generation.",
    },
    solution: {
      fr: "Nous avons conçu et développé un site vitrine complet structuré autour des enjeux de leurs clients : cas d’usage concrets, bénéfices métiers et démonstration d’expertise. Le site comprend des pages dédiées aux solutions, à l’équipe et aux ressources (articles, contenus pédagogiques) pour rassurer les prospects à chaque étape. Le design, moderne et épuré, met en avant la marque, tandis que les formulaires de contact stratégiquement placés facilitent la prise de rendez-vous avec les équipes commerciales.",
      en: "We designed and built a complete website organized around their customers' challenges: concrete use cases, business benefits and proof of expertise. The site includes pages dedicated to the solutions, the team and resources (articles, educational content) to reassure prospects at every step. The clean, modern design puts the brand forward, while well-placed contact forms make it easy to book a meeting with the sales team.",
    },
    results: {
      fr: [
        "Image d’expert renforcée auprès d’un public non technique",
        "Meilleure compréhension des offres et cas d’usage IA",
        "Augmentation des demandes de contact qualifiées via le site",
        "Base solide pour lancer des campagnes marketing et LinkedIn",
      ],
      en: [
        "A stronger expert image with a non-technical audience",
        "Better understanding of the AI offers and use cases",
        "More qualified inquiries through the website",
        "A solid base for marketing and LinkedIn campaigns",
      ],
    },
    featured: true,
    badge: "Projet client",
    liveUrl: "https://www.optimaia.sn/",
    category: "Sites web professionnels",
  },
  {
    id: "cabinet-expertise",
    slug: "cabinet-expertise",
    title: "Cabinet Expertise",
    tagline: {
      fr: "Site vitrine professionnel pour un cabinet de conseil, conçu pour valoriser l’expertise et faciliter la prise de contact avec les décideurs.",
      en: "A professional website for a consulting firm, built to showcase its expertise and make it easy for decision-makers to get in touch.",
    },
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
    problem: {
      fr: "Un cabinet de conseil en stratégie avait besoin d’une vitrine en ligne à la hauteur de son positionnement. L’ancien site était obsolète et ne reflétait pas la qualité des services proposés. Il fallait une présence digitale claire, rassurante et orientée conversion pour attirer des clients qualifiés.",
      en: "A strategy consulting firm needed an online showcase that matched its positioning. The old website was outdated and didn't reflect the quality of its services. It needed a clear, reassuring, conversion-focused online presence to attract qualified clients.",
    },
    solution: {
      fr: "Nous avons conçu un site vitrine moderne et épuré mettant en avant l’expertise du cabinet, ses domaines d’intervention et ses références. La navigation est intuitive, le design professionnel renforce la crédibilité, et les appels à l’action stratégiquement placés facilitent les prises de contact. Le site est responsive, performant et optimisé pour le référencement.",
      en: "We designed a clean, modern website highlighting the firm's expertise, its areas of work and its references. Navigation is intuitive, the professional design builds credibility, and well-placed calls to action make it easy to get in touch. The site is responsive, fast and optimized for search engines.",
    },
    results: {
      fr: [
        "Image de marque renforcée et alignée avec le positionnement premium",
        "Augmentation des demandes de contact via le site",
        "Présence digitale professionnelle et rassurante pour les prospects",
        "Base solide pour les campagnes de prospection et de notoriété",
      ],
      en: [
        "A stronger brand image, aligned with the premium positioning",
        "More inquiries through the website",
        "A professional, reassuring online presence for prospects",
        "A solid base for prospecting and awareness campaigns",
      ],
    },
    featured: false,
    badge: "Projet personnel",
    category: "Sites web professionnels",
  },
];

/** Les projets avec leurs textes dans la langue demandée. */
function getProjects(lang: Lang): ProjectData[] {
  return projectSources.map((p) => ({
    ...p,
    tagline: p.tagline[lang],
    problem: p.problem[lang],
    solution: p.solution[lang],
    results: p.results[lang],
  }));
}

export function getProjectBySlug(slug: string, lang: Lang): ProjectData | undefined {
  return getProjects(lang).find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projectSources.map((p) => p.slug);
}

export function getProjectsSortedByFeatured(lang: Lang): ProjectData[] {
  return getProjects(lang).sort((a, b) =>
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
export function getVisibleProjects(lang: Lang): ProjectData[] {
  const rank = (p: ProjectData) =>
    (p.badge === "Projet client" ? 0 : p.badge === "Projet pilote" ? 1 : 2) * 2 +
    (p.liveUrl ? 0 : 1);
  return getProjects(lang)
    .filter((p) => !HIDDEN_CATEGORIES.includes(p.category))
    .sort((a, b) => rank(a) - rank(b));
}
