/**
 * Adresse d'un profil public, seulement si elle mène vraiment à un profil :
 * « https://www.linkedin.com/in/ » (sans identifiant) renvoie null. Le site
 * n'affiche jamais un lien vers une page qui n'est pas celle de Moussa.
 */
export function realProfileUrl(url: string): string | null {
  try {
    const { hostname, pathname, search } = new URL(url);
    const segments = pathname.split("/").filter(Boolean);
    if (hostname.endsWith("linkedin.com")) return segments.length >= 2 ? url : null;
    return segments.length > 0 || search ? url : null;
  } catch {
    return null;
  }
}
