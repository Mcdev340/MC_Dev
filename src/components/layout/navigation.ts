import { tr, type Lang } from "@/lib/i18n";

export type NavItem = { href: string; label: string };

/**
 * Menu principal. Pas de lien « Accueil » : le logo ramène à la page principale.
 * Le bouton « Contact » est ajouté à part, mis en couleur.
 */
export function getNavItems(lang: Lang): NavItem[] {
  const t = tr(lang);
  return [
    { href: "/competences", label: t("Compétences", "Skills") },
    { href: "/portfolio", label: t("Projets", "Projects") },
    { href: "/a-propos", label: t("À propos", "About") },
    { href: "/parcours", label: t("Parcours", "Journey") },
  ];
}
