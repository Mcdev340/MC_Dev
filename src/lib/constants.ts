import { tr, type Lang } from "./i18n";

export const WHATSAPP_NUMBER = "221785874472";

/** Numéro affiché (même ligne que WhatsApp). */
export const PHONE_DISPLAY = "+221 78 587 44 72";

export const EMAIL = "mcdev469@gmail.com";

export const LINKEDIN_URL = "https://www.linkedin.com/in/";

export const GITHUB_URL = "https://github.com/";

export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61577506979882";

export function getLocation(lang: Lang): string {
  return tr(lang)("Dakar, Sénégal", "Dakar, Senegal");
}

/** Libellés des boutons d'action. */
export function getCta(lang: Lang) {
  const t = tr(lang);
  return {
    discuss: t("Discutons de votre projet", "Let's talk about your project"),
    quote: t("Obtenir mon devis gratuit", "Get my free quote"),
    work: t("Voir mes réalisations", "See my work"),
    whatsapp: t("Écrivez-moi sur WhatsApp", "Message me on WhatsApp"),
  };
}

/** Messages WhatsApp pré-remplis par page. */
export function getWhatsappMessages(lang: Lang) {
  const t = tr(lang);
  return {
    home: t(
      "Bonjour Moussa, j'ai vu votre site et j'aimerais discuter d'un projet.",
      "Hello Moussa, I saw your website and would like to discuss a project.",
    ),
    contact: t(
      "Bonjour, je veux lancer mon projet avec MC Dev.",
      "Hello, I'd like to start my project with MC Dev.",
    ),
    service: (serviceName: string) =>
      t(
        `Bonjour, je suis intéressé par le service : ${serviceName}.`,
        `Hello, I'm interested in this service: ${serviceName}.`,
      ),
    offer: (offerName: string) =>
      t(
        `Bonjour, je souhaite un devis pour l'offre : ${offerName}.`,
        `Hello, I'd like a quote for this package: ${offerName}.`,
      ),
    project: (clientName: string) =>
      t(
        `Bonjour, j'aimerais un projet comme celui que vous avez réalisé pour ${clientName}.`,
        `Hello, I'd like a project like the one you built for ${clientName}.`,
      ),
  };
}

/** Lien wa.me avec un message pré-rempli. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
