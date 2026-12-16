export type NavItem = { href: string; label: string };

/**
 * Menu principal. Pas de lien « Accueil » : le logo ramène à la page principale.
 * Le bouton « Contact » est ajouté à part, mis en couleur.
 */
export const NAV_ITEMS: NavItem[] = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Réalisations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/processus", label: "Processus" },
  { href: "/a-propos", label: "À propos" },
  { href: "/faq", label: "FAQ" },
];
