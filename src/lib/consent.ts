/**
 * Accord du visiteur pour la mesure d'audience (Google Analytics, Google Ads,
 * Meta Pixel). Sans accord, aucun de ces scripts n'est chargé.
 */
export type ConsentChoice = "granted" | "denied";

export const CONSENT_KEY = "analytics-consent";

/** On repose la question au bout de 6 mois. */
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

const TRACKING_COOKIE = /^(_ga|_gid|_gat|_gcl_|_fbp$|_fbc$)/;

export function serializeConsent(choice: ConsentChoice, now: number): string {
  return JSON.stringify({ choice, at: now });
}

/** Choix enregistré, ou null s'il est absent, illisible ou trop ancien. */
export function parseConsent(raw: string | null, now: number): ConsentChoice | null {
  if (!raw) return null;
  try {
    const { choice, at } = JSON.parse(raw) ?? {};
    if (choice !== "granted" && choice !== "denied") return null;
    if (typeof at !== "number" || now - at > CONSENT_MAX_AGE_MS) return null;
    return choice;
  } catch {
    return null;
  }
}

/** Noms des cookies de suivi présents dans document.cookie. */
export function trackingCookieNames(cookieHeader: string): string[] {
  return cookieHeader
    .split(";")
    .map((part) => part.split("=")[0].trim())
    .filter((name) => TRACKING_COOKIE.test(name));
}

/** « www.site.sn » → ["www.site.sn", "site.sn"] : domaines où un cookie a pu être posé. */
export function cookieDomains(hostname: string): string[] {
  const parts = hostname.split(".");
  return parts.slice(0, -1).map((_, index) => parts.slice(index).join("."));
}
