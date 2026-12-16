export const WHATSAPP_NUMBER = "221785874472";

/** Numéro affiché (même ligne que WhatsApp). */
export const PHONE_DISPLAY = "+221 78 587 44 72";

export const EMAIL = "mcdev469@gmail.com";

export const LINKEDIN_URL = "https://www.linkedin.com/in/";

export const GITHUB_URL = "https://github.com/";

export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61577506979882";

export const LOCATION = "Dakar, Sénégal";

/** Libellés des boutons d'action. */
export const CTA = {
  discuss: "Discutons de votre projet",
  quote: "Obtenir mon devis gratuit",
  work: "Voir mes réalisations",
  whatsapp: "Écrivez-moi sur WhatsApp",
} as const;

/** Conservé pour compatibilité avec les anciens imports. */
export const CTA_PRIMARY_LABEL = CTA.discuss;

/** Messages WhatsApp pré-remplis par page. */
export const WHATSAPP_MESSAGES = {
  home: "Bonjour Moussa, j'ai vu votre site et j'aimerais discuter d'un projet.",
  contact: "Bonjour, je veux lancer mon projet avec MC Dev.",
  service: (serviceName: string) =>
    `Bonjour, je suis intéressé par le service : ${serviceName}.`,
  offer: (offerName: string) =>
    `Bonjour, je souhaite un devis pour l'offre : ${offerName}.`,
  project: (clientName: string) =>
    `Bonjour, j'aimerais un projet comme celui que vous avez réalisé pour ${clientName}.`,
} as const;

/** Lien wa.me avec un message pré-rempli. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
