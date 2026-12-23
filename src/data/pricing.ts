/**
 * Tarifs « à partir de ». Propositions à ajuster après les premiers clients.
 */

import type { IconName } from "@/components/ui/Icon";
import { tr, type Lang } from "@/lib/i18n";

export type Price = {
  /** Montant affiché (« 250 000 FCFA ») ou « Sur devis ». */
  amount: string;
  /** Affiche « À partir de » devant le montant. */
  from?: boolean;
  /** Période, ex. « / mois ». */
  period?: string;
};

/** Économie d'un pack par rapport aux offres prises séparément. */
export type Saving = {
  /** « Économisez 50 000 FCFA ». */
  label: string;
  /** Par rapport à quoi l'économie est calculée. */
  note: string;
};

export type PricingItem = {
  id: string;
  title: string;
  /** Ce qui est compris, un élément par ligne. */
  features: string[];
  price: Price;
  delay: string;
  /** Mise en avant visuelle (offre conseillée). */
  highlight?: boolean;
  saving?: Saving;
};

/** Prix de départ en FCFA. L'économie du pack se calcule à partir d'eux. */
const PRICE_FCFA = {
  siteEssentiel: 250_000,
  siteBusiness: 500_000,
  packPresence: 450_000,
  assistantWhatsapp: 250_000,
  automatisation: 150_000,
  suiviMensuel: 25_000,
} as const;

const PACK_SAVING_FCFA =
  PRICE_FCFA.siteEssentiel + PRICE_FCFA.assistantWhatsapp - PRICE_FCFA.packPresence;

/** 250000 → « 250 000 FCFA » (espaces insécables : le montant ne se coupe pas). */
export function formatFcfa(amount: number): string {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return `${grouped}\u00a0FCFA`;
}

export function getPricingItems(lang: Lang): PricingItem[] {
  const t = tr(lang);
  const onQuote = t("Sur devis", "On quote");
  const byProject = t("Selon le projet", "Depends on the project");
  const packSaving = formatFcfa(PACK_SAVING_FCFA);

  return [
    {
      id: "site-essentiel",
      title: t("Site Essentiel", "Essential Website"),
      features: t(
        [
          "Site vitrine jusqu'à 5 pages",
          "Adapté au téléphone",
          "Bouton WhatsApp",
          "Formulaire de contact",
          "Référencement Google de base",
        ],
        [
          "Business website up to 5 pages",
          "Mobile-friendly",
          "WhatsApp button",
          "Contact form",
          "Basic Google SEO",
        ],
      ),
      price: { from: true, amount: formatFcfa(PRICE_FCFA.siteEssentiel) },
      delay: t("2 à 3 semaines", "2 to 3 weeks"),
    },
    {
      id: "site-business",
      title: t("Site Business", "Business Website"),
      features: t(
        [
          "Jusqu'à 10 pages",
          "Blog ou catalogue",
          "Fiche Google Business",
          "Statistiques de visites",
        ],
        [
          "Up to 10 pages",
          "Blog or catalog",
          "Google Business profile",
          "Visitor statistics",
        ],
      ),
      price: { from: true, amount: formatFcfa(PRICE_FCFA.siteBusiness) },
      delay: t("3 à 5 semaines", "3 to 5 weeks"),
    },
    {
      id: "pack-presence",
      title: t("Pack Présence digitale", "Digital Presence Pack"),
      features: t(
        ["Site Essentiel", "Assistant WhatsApp IA", "Fiche Google Business"],
        ["Essential Website", "AI WhatsApp assistant", "Google Business profile"],
      ),
      price: { from: true, amount: formatFcfa(PRICE_FCFA.packPresence) },
      delay: t("4 à 6 semaines", "4 to 6 weeks"),
      highlight: true,
      saving: {
        label: t(`Économisez ${packSaving}`, `Save ${packSaving}`),
        note: t(
          "par rapport au site et à l'assistant pris séparément",
          "compared with buying the website and the assistant separately",
        ),
      },
    },
    {
      id: "assistant-whatsapp",
      title: t("Assistant WhatsApp IA", "AI WhatsApp Assistant"),
      features: t(
        [
          "Réponses 24 h/24",
          "Comprend les messages vocaux",
          "Prise de commandes ou de rendez-vous",
          "Passage à un humain quand il le faut",
        ],
        [
          "Replies 24/7",
          "Understands voice notes",
          "Takes orders or appointments",
          "Hands off to a human when needed",
        ],
      ),
      price: { from: true, amount: formatFcfa(PRICE_FCFA.assistantWhatsapp) },
      delay: t("2 à 4 semaines", "2 to 4 weeks"),
    },
    {
      id: "automatisation",
      title: t("Automatisation", "Automation"),
      features: t(
        [
          "Devis et relances automatiques",
          "Saisie des données automatisée",
          "Rapports générés automatiquement",
        ],
        [
          "Automatic quotes and reminders",
          "Automated data entry",
          "Automatically generated reports",
        ],
      ),
      price: { from: true, amount: formatFcfa(PRICE_FCFA.automatisation) },
      delay: t("1 à 3 semaines", "1 to 3 weeks"),
    },
    {
      id: "ecommerce",
      title: "E-commerce",
      features: t(
        ["Boutique en ligne", "Paiement Wave et Orange Money", "Gestion des commandes"],
        ["Online store", "Wave and Orange Money payments", "Order management"],
      ),
      price: { amount: onQuote },
      delay: byProject,
    },
    {
      id: "application-web",
      title: t("Application web sur mesure", "Custom web application"),
      features: t(
        ["Outil de gestion", "Plateforme", "Espace client"],
        ["Management tool", "Platform", "Customer portal"],
      ),
      price: { amount: onQuote },
      delay: byProject,
    },
    {
      id: "application-mobile",
      title: t("Application mobile", "Mobile app"),
      features: t(
        ["Application web installable (PWA) en priorité", "Android et iOS sur demande"],
        ["Installable web app (PWA) first", "Android and iOS on request"],
      ),
      price: { amount: onQuote },
      delay: byProject,
    },
    {
      id: "suivi-mensuel",
      title: t("Suivi mensuel", "Monthly support"),
      features: t(
        ["Hébergement", "Mises à jour", "Sécurité", "Ajustements de l'assistant"],
        ["Hosting", "Updates", "Security", "Assistant tweaks"],
      ),
      price: { from: true, amount: formatFcfa(PRICE_FCFA.suiviMensuel), period: t("/ mois", "/ month") },
      delay: t("Sans engagement long", "No long-term commitment"),
    },
  ];
}

export type PricingNote = { icon: IconName; text: string };

export function getPricingNotes(lang: Lang): PricingNote[] {
  const t = tr(lang);
  return [
    { icon: "file-text", text: t("Devis gratuit sous 48 h.", "Free quote within 48 h.") },
    {
      icon: "wallet",
      text: t(
        "Paiement en 2 fois : 50 % au démarrage, 50 % à la livraison, par Wave, Orange Money ou virement.",
        "Pay in 2 installments: 50% at the start, 50% on delivery, by Wave, Orange Money or bank transfer.",
      ),
    },
    {
      icon: "shield",
      text: t(
        "Le nom de domaine, le site et le code vous appartiennent à la livraison.",
        "The domain name, the website and the code are yours on delivery.",
      ),
    },
    {
      icon: "eye",
      text: t(
        "Les abonnements aux outils (hébergement, API WhatsApp, IA) sont détaillés dans le devis.",
        "Tool subscriptions (hosting, WhatsApp API, AI) are detailed in the quote.",
      ),
    },
  ];
}
