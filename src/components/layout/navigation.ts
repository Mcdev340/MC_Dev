import { tr, type Lang } from "@/lib/i18n";

export type NavItem = { href: string; label: string };

/**
 * Menu principal. Pas de lien « Accueil » : le logo ramène à la page principale.
 * Le bouton « Contact » est ajouté à part, mis en couleur.
 */
export function getNavItems(lang: Lang): NavItem[] {
  const t = tr(lang);
  return [
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: t("Réalisations", "Work") },
    { href: "/tarifs", label: t("Tarifs", "Pricing") },
    { href: "/processus", label: t("Processus", "Process") },
    { href: "/a-propos", label: t("À propos", "About") },
    { href: "/faq", label: "FAQ" },
  ];
}
