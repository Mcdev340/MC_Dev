import { tr, type Lang } from "@/lib/i18n";
import type { IconName } from "@/components/ui/Icon";

export type NavItem = { href: string; label: string };

export type LegalLink = NavItem & { icon: IconName };

/** Les deux pages légales : bas du footer et sélecteur en haut de ces pages. */
export function getLegalLinks(lang: Lang): LegalLink[] {
  const t = tr(lang);
  return [
    { href: "/mentions-legales", label: t("Mentions légales", "Legal notice"), icon: "file-text" },
    {
      href: "/politique-de-confidentialite",
      label: t("Politique de confidentialité", "Privacy policy"),
      icon: "shield",
    },
  ];
}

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
