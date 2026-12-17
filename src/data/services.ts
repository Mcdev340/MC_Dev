import type { IconName } from "@/components/ui/Icon";
import { tr, type Lang } from "@/lib/i18n";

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

export function getServices(lang: Lang): Service[] {
  const t = tr(lang);
  return [
    {
      id: "web",
      name: t("Développement web", "Web development"),
      shortName: t("Site web", "Website"),
      icon: "monitor",
      tagline: t(
        "Un site qui travaille pour vous, même quand vous dormez.",
        "A website that works for you, even while you sleep.",
      ),
      summary: t(
        "Sites vitrines, boutiques en ligne et applications web, rapides et adaptés au téléphone.",
        "Business websites, online stores and web apps: fast and mobile-friendly.",
      ),
      context: t(
        "Avant d'acheter ou de prendre rendez-vous, vos futurs clients vous cherchent sur Google. S'ils ne trouvent rien de clair, ils appellent un concurrent.",
        "Before buying or booking, your future customers look you up on Google. If they can't find anything clear, they call a competitor.",
      ),
      forWho: t(
        "PME, commerçants, écoles, cliniques, startups, associations.",
        "Small businesses, shops, schools, clinics, startups, non-profits.",
      ),
      examples: t(
        [
          "Une clinique qui affiche ses spécialités, ses horaires et la prise de rendez-vous.",
          "Une boutique qui montre son catalogue et reçoit les commandes sur WhatsApp.",
          "Une école qui publie ses inscriptions et les informations pour les parents.",
          "Une association qui présente ses actions et donne envie de la rejoindre.",
        ],
        [
          "A clinic showing its specialties, opening hours and online booking.",
          "A shop showing its catalog and receiving orders on WhatsApp.",
          "A school publishing its enrollment details and information for parents.",
          "A non-profit presenting its work and making people want to join.",
        ],
      ),
      deliverables: t(
        [
          "Site vitrine",
          "Site e-commerce avec paiement Wave et Orange Money",
          "Applications web sur mesure (Next.js, React, Django), installables sur téléphone",
        ],
        [
          "Business website",
          "E-commerce website with Wave and Orange Money payments",
          "Custom web apps (Next.js, React, Django), installable on a phone",
        ],
      ),
      included: t(
        [
          "Site rapide, même en 3G",
          "Adapté au téléphone",
          "Bouton WhatsApp",
          "Référencement Google de base",
          "Nom de domaine à votre nom",
        ],
        [
          "Fast website, even on 3G",
          "Mobile-friendly",
          "WhatsApp button",
          "Basic Google SEO",
          "Domain name in your name",
        ],
      ),
      result: t(
        "Vos clients vous trouvent sur Google et vous font confiance.",
        "Your customers find you on Google and trust you.",
      ),
    },
    {
      id: "mobile",
      name: t("Développement mobile", "Mobile development"),
      shortName: t("Application mobile", "Mobile app"),
      icon: "smartphone",
      tagline: t(
        "Votre activité dans la poche de vos clients.",
        "Your business in your customers' pockets.",
      ),
      summary: t(
        "Une application installable sur téléphone, pour vos clients ou pour votre équipe.",
        "An app installed on the phone, for your customers or your team.",
      ),
      context: t(
        "Vos clients ont leur téléphone en main toute la journée. Avec votre application sur leur écran d'accueil, ils commandent sans chercher votre numéro.",
        "Your customers have their phone in hand all day long. With your app on their home screen, they order without looking for your number.",
      ),
      forWho: t(
        "Commerces, écoles, cliniques, services de livraison, startups qui veulent une application pour leurs clients ou leur équipe.",
        "Shops, schools, clinics, delivery services and startups that want an app for their customers or their team.",
      ),
      examples: t(
        [
          "Un restaurant où l'on commande et paie avec Wave, sans appeler.",
          "Un service de livraison dont les livreurs suivent leurs courses en direct.",
          "Une école où les parents suivent les notes et les annonces.",
        ],
        [
          "A restaurant where people order and pay with Wave, without calling.",
          "A delivery service whose riders track their runs live.",
          "A school where parents follow grades and announcements.",
        ],
      ),
      deliverables: t(
        [
          "En priorité, une application web installable sur téléphone (PWA) : elle s'ajoute à l'écran d'accueil comme une vraie application, se livre plus vite, coûte moins cher et ne passe pas par les stores.",
          "Une application Android et iOS publiée sur les stores reste possible sur demande, quand le projet le justifie.",
        ],
        [
          "First choice: an installable web app (PWA). It sits on the home screen like a real app, ships faster, costs less and doesn't go through the app stores.",
          "An Android and iOS app published on the stores is still possible on request, when the project calls for it.",
        ],
      ),
      included: t(
        [
          "Paiement Wave et Orange Money",
          "Notifications",
          "Fonctionnement avec une connexion faible",
          "Espace d'administration",
        ],
        [
          "Wave and Orange Money payments",
          "Notifications",
          "Works on a weak connection",
          "Admin dashboard",
        ],
      ),
      result: t(
        "Vos clients commandent, réservent ou paient en quelques secondes, depuis leur téléphone.",
        "Your customers order, book or pay in seconds, from their phone.",
      ),
    },
    {
      id: "ia",
      name: t("Automatisation et intelligence artificielle", "Automation and artificial intelligence"),
      shortName: t("Automatisation et IA", "Automation and AI"),
      icon: "bot",
      tagline: t(
        "Laissez les tâches répétitives aux machines, gardez le temps pour vos clients.",
        "Leave repetitive tasks to machines and keep your time for your customers.",
      ),
      summary: t(
        "Un assistant WhatsApp qui répond 24 h/24, des devis et des relances qui partent tout seuls.",
        "A WhatsApp assistant that replies 24/7, and quotes and reminders that go out on their own.",
      ),
      context: t(
        "Répondre aux mêmes questions, recopier les commandes, relancer les clients : ces tâches prennent des heures chaque semaine, et des messages restent sans réponse.",
        "Answering the same questions, copying orders, chasing customers: these tasks take hours every week, and messages go unanswered.",
      ),
      forWho: t(
        "Les entreprises qui reçoivent beaucoup de messages ou font beaucoup de saisie.",
        "Businesses that receive lots of messages or do lots of data entry.",
      ),
      examples: t(
        [
          "Une boutique dont l'assistant donne les prix, même à 23 h.",
          "Un cabinet dont les rappels de rendez-vous partent seuls.",
          "Une PME dont les devis partent dès la demande du client.",
        ],
        [
          "A shop whose assistant gives prices, even at 11 pm.",
          "A practice whose appointment reminders go out on their own.",
          "A small business whose quotes go out as soon as the customer asks.",
        ],
      ),
      deliverables: t(
        [
          "Assistant WhatsApp qui répond 24 h/24 (en français, en wolof, et même aux vocaux)",
          "Prise de commandes et de rendez-vous",
          "Devis et relances automatiques",
          "Chatbot pour votre site",
        ],
        [
          "WhatsApp assistant that replies 24/7 (in French, in Wolof, and even to voice notes)",
          "Order and appointment taking",
          "Automatic quotes and reminders",
          "Chatbot for your website",
        ],
      ),
      included: t(
        [
          "Passage à un humain quand il le faut",
          "Saisie des données automatisée",
          "Rapports générés automatiquement",
        ],
        [
          "Hand-off to a human when needed",
          "Automated data entry",
          "Automatically generated reports",
        ],
      ),
      result: t(
        "Plus aucun client sans réponse, et des heures gagnées chaque semaine.",
        "No customer left without a reply, and hours saved every week.",
      ),
    },
  ];
}
