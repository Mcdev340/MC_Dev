/**
 * Adresse publique du site : URL canoniques, sitemap, aperçus de partage et
 * données structurées. À n'utiliser que côté serveur.
 *
 * 1. NEXT_PUBLIC_SITE_URL, si elle est définie (le vrai domaine, à mettre dans
 *    Vercel > Settings > Environment Variables) ;
 * 2. sinon le domaine de production donné automatiquement par Vercel ;
 * 3. sinon l'adresse locale de développement.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    // Échoue tout de suite si l'adresse est mal écrite, plutôt que de publier de faux liens
    return new URL(explicit).origin;
  }
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelDomain) return `https://${vercelDomain}`;
  if (process.env.NODE_ENV === "production") {
    // Visible dans les journaux de build : sans adresse publique, Google recevrait des liens « localhost »
    console.warn(
      "[site] Ni NEXT_PUBLIC_SITE_URL ni VERCEL_PROJECT_PRODUCTION_URL ne sont définies : " +
        "URL canoniques, sitemap et aperçus pointeront vers http://localhost:3000. " +
        "Ajoutez NEXT_PUBLIC_SITE_URL dans Vercel > Settings > Environment Variables.",
    );
  }
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "MC Dev";

/** Adresse complète d'une page ou d'un fichier du site (ex. « /portfolio »). */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
