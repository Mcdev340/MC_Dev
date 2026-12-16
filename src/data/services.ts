import type { IconName } from "@/components/ui/Icon";

export type Service = {
  id: "web" | "mobile" | "ia";
  /** Nom complet, affiché en titre. */
  name: string;
  /** Nom court, pour le formulaire et le pied de page. */
  shortName: string;
  icon: IconName;
  tagline: string;
  /** Résumé d'une phrase pour la page principale. */
  summary: string;
  forWho: string;
  deliverables: string[];
  included?: string[];
  result: string;
};

export const services: Service[] = [
  {
    id: "web",
    name: "Développement web",
    shortName: "Site web",
    icon: "monitor",
    tagline: "Un site qui travaille pour vous, même quand vous dormez.",
    summary:
      "Sites vitrines, boutiques en ligne et applications web, rapides et adaptés au téléphone.",
    forWho: "PME, commerçants, écoles, cliniques, startups, associations.",
    deliverables: [
      "Site vitrine",
      "Site e-commerce avec paiement Wave et Orange Money",
      "Applications web sur mesure (Next.js, React, Django), installables sur téléphone",
    ],
    included: [
      "Site rapide, même en 3G",
      "Adapté au téléphone",
      "Bouton WhatsApp",
      "Référencement Google de base",
      "Nom de domaine à votre nom",
    ],
    result: "Vos clients vous trouvent sur Google et vous font confiance.",
  },
  {
    id: "mobile",
    name: "Développement mobile",
    shortName: "Application mobile",
    icon: "smartphone",
    tagline: "Votre activité dans la poche de vos clients.",
    summary:
      "Une application installable sur téléphone, pour vos clients ou pour votre équipe.",
    forWho:
      "Commerces, écoles, cliniques, services de livraison, startups qui veulent une application pour leurs clients ou leur équipe.",
    deliverables: [
      "En priorité, une application web installable sur téléphone (PWA) : elle s'ajoute à l'écran d'accueil comme une vraie application, se livre plus vite, coûte moins cher et ne passe pas par les stores.",
      "Une application Android et iOS publiée sur les stores reste possible sur demande, quand le projet le justifie.",
    ],
    included: [
      "Paiement Wave et Orange Money",
      "Notifications",
      "Fonctionnement avec une connexion faible",
      "Espace d'administration",
    ],
    result:
      "Vos clients commandent, réservent ou paient en quelques secondes, depuis leur téléphone.",
  },
  {
    id: "ia",
    name: "Automatisation et intelligence artificielle",
    shortName: "Automatisation et IA",
    icon: "bot",
    tagline:
      "Laissez les tâches répétitives aux machines, gardez le temps pour vos clients.",
    summary:
      "Un assistant WhatsApp qui répond 24 h/24, des devis et des relances qui partent tout seuls.",
    forWho:
      "Les entreprises qui reçoivent beaucoup de messages ou font beaucoup de saisie.",
    deliverables: [
      "Assistant WhatsApp qui répond 24 h/24 (en français, en wolof, et même aux vocaux)",
      "Prise de commandes et de rendez-vous",
      "Devis et relances automatiques",
      "Chatbot pour votre site",
    ],
    result:
      "Plus aucun client sans réponse, et des heures gagnées chaque semaine.",
  },
];
