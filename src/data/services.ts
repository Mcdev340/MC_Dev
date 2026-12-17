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
  /** Le problème de départ, en une ou deux phrases (page Services). */
  context: string;
  forWho: string;
  /** Cas concrets d'utilisation, par métier (page Services). */
  examples: string[];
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
    context:
      "Avant d'acheter ou de prendre rendez-vous, vos futurs clients vous cherchent sur Google. S'ils ne trouvent rien de clair, ils appellent un concurrent.",
    forWho: "PME, commerçants, écoles, cliniques, startups, associations.",
    examples: [
      "Une clinique qui affiche ses spécialités, ses horaires et la prise de rendez-vous.",
      "Une boutique qui montre son catalogue et reçoit les commandes sur WhatsApp.",
      "Une école qui publie ses inscriptions et les informations pour les parents.",
      "Une association qui présente ses actions et donne envie de la rejoindre.",
    ],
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
    context:
      "Vos clients ont leur téléphone en main toute la journée. Avec votre application sur leur écran d'accueil, ils commandent sans chercher votre numéro.",
    forWho:
      "Commerces, écoles, cliniques, services de livraison, startups qui veulent une application pour leurs clients ou leur équipe.",
    examples: [
      "Un restaurant où l'on commande et paie avec Wave, sans appeler.",
      "Un service de livraison dont les livreurs suivent leurs courses en direct.",
      "Une école où les parents suivent les notes et les annonces.",
    ],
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
    context:
      "Répondre aux mêmes questions, recopier les commandes, relancer les clients : ces tâches prennent des heures chaque semaine, et des messages restent sans réponse.",
    forWho:
      "Les entreprises qui reçoivent beaucoup de messages ou font beaucoup de saisie.",
    examples: [
      "Une boutique dont l'assistant donne les prix, même à 23 h.",
      "Un cabinet dont les rappels de rendez-vous partent seuls.",
      "Une PME dont les devis partent dès la demande du client.",
    ],
    deliverables: [
      "Assistant WhatsApp qui répond 24 h/24 (en français, en wolof, et même aux vocaux)",
      "Prise de commandes et de rendez-vous",
      "Devis et relances automatiques",
      "Chatbot pour votre site",
    ],
    included: [
      "Passage à un humain quand il le faut",
      "Saisie des données automatisée",
      "Rapports générés automatiquement",
    ],
    result:
      "Plus aucun client sans réponse, et des heures gagnées chaque semaine.",
  },
];
