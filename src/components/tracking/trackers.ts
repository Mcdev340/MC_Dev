/** Identifiants des outils de mesure. Un outil sans identifiant reste désactivé. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
export const ADS_CONVERSION_ID = process.env.NEXT_PUBLIC_ADS_CONVERSION_ID;

/** Sans outil de mesure, il n'y a rien à demander au visiteur. */
export const HAS_TRACKERS = Boolean(GA_ID || META_PIXEL_ID || ADS_CONVERSION_ID);
