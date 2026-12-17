import type { IconName } from "@/components/ui/Icon";
import { tr, type Lang } from "@/lib/i18n";

export type ProcessStep = {
  id: number;
  title: string;
  icon: IconName;
  what: string;
  clientProvides: string;
  iDeliver: string;
  duration: string;
};

export type ProcessPhase = {
  id: string;
  title: string;
  intro: string;
  /** Les étapes (ProcessStep.id) regroupées dans cette phase. */
  stepIds: number[];
};

export type ProcessCommitment = { icon: IconName; text: string };

export function getProcessSteps(lang: Lang): ProcessStep[] {
  const t = tr(lang);
  return [
    {
      id: 1,
      title: t("Échange découverte", "Discovery call"),
      icon: "message",
      what: t(
        "Un appel ou une rencontre de 30 minutes sur votre activité, vos objectifs et votre budget.",
        "A 30-minute call or meeting about your business, your goals and your budget.",
      ),
      clientProvides: t(
        "Vos besoins, vos exemples, vos contraintes",
        "Your needs, your examples, your constraints",
      ),
      iDeliver: t("Un résumé écrit de votre besoin", "A written summary of your needs"),
      duration: t("1 à 2 jours", "1 to 2 days"),
    },
    {
      id: 2,
      title: t("Proposition et devis", "Proposal and quote"),
      icon: "file-text",
      what: t(
        "Le choix de la solution, du prix et du planning.",
        "Choosing the solution, the price and the schedule.",
      ),
      clientProvides: t("Votre validation", "Your approval"),
      iDeliver: t(
        "Un devis détaillé, le planning et les conditions",
        "A detailed quote, the schedule and the terms",
      ),
      duration: "48 h",
    },
    {
      id: 3,
      title: t("Lancement", "Kick-off"),
      icon: "briefcase",
      what: t(
        "Signature, acompte et collecte du contenu.",
        "Signing, deposit and content gathering.",
      ),
      clientProvides: t(
        "L'acompte de 50 %, vos textes, logo, photos et accès",
        "The 50% deposit, your texts, logo, photos and access",
      ),
      iDeliver: t(
        "Un cahier des charges court, une maquette ou un plan",
        "A short brief, a mockup or an outline",
      ),
      duration: t("2 à 5 jours", "2 to 5 days"),
    },
    {
      id: 4,
      title: t("Conception", "Design"),
      icon: "eye",
      what: t(
        "Validation du design du site ou du scénario de l'assistant.",
        "Approving the website design or the assistant's script.",
      ),
      clientProvides: t("Vos retours (2 tours compris)", "Your feedback (2 rounds included)"),
      iDeliver: t("La maquette validée", "The approved mockup"),
      duration: t("3 à 7 jours", "3 to 7 days"),
    },
    {
      id: 5,
      title: t("Développement", "Development"),
      icon: "code",
      what: t(
        "La construction, avec un point d'avancement chaque semaine.",
        "The build, with a progress update every week.",
      ),
      clientProvides: t(
        "Des réponses rapides à mes questions",
        "Quick answers to my questions",
      ),
      iDeliver: t(
        "Une version de test accessible en ligne",
        "A test version available online",
      ),
      duration: t("1 à 3 semaines", "1 to 3 weeks"),
    },
    {
      id: 6,
      title: t("Tests et mise en ligne", "Testing and launch"),
      icon: "monitor",
      what: t(
        "Tests sur téléphone et ordinateur, corrections, publication.",
        "Testing on phone and computer, fixes, publishing.",
      ),
      clientProvides: t(
        "La validation finale et le solde de 50 %",
        "Final approval and the remaining 50%",
      ),
      iDeliver: t(
        "Le site ou l'outil en ligne, les accès, le nom de domaine à votre nom et un petit guide",
        "The live website or tool, the access details, the domain name in your name and a short guide",
      ),
      duration: t("2 à 5 jours", "2 to 5 days"),
    },
    {
      id: 7,
      title: t("Suivi", "Support"),
      icon: "wrench",
      what: t(
        "Formation, garantie, et maintenance si vous la choisissez.",
        "Training, warranty, and maintenance if you choose it.",
      ),
      clientProvides: t("Vos retours d'usage", "Your feedback from day-to-day use"),
      iDeliver: t(
        "30 jours de corrections offertes, puis un suivi mensuel au choix",
        "30 days of free fixes, then optional monthly support",
      ),
      duration: t("En continu", "Ongoing"),
    },
  ];
}

/** Les 7 étapes regroupées en 3 temps, pour la page Processus. */
export function getProcessPhases(lang: Lang): ProcessPhase[] {
  const t = tr(lang);
  return [
    {
      id: "cadrer",
      title: t("Cadrer", "Scope"),
      intro: t(
        "On définit ensemble le besoin, le prix et le planning.",
        "Together we define the need, the price and the schedule.",
      ),
      stepIds: [1, 2, 3],
    },
    {
      id: "construire",
      title: t("Construire", "Build"),
      intro: t(
        "Je conçois puis je développe ; vous validez à chaque étape.",
        "I design, then I build; you approve every step.",
      ),
      stepIds: [4, 5],
    },
    {
      id: "livrer",
      title: t("Livrer et suivre", "Deliver and support"),
      intro: t(
        "Mise en ligne, remise des accès, puis accompagnement.",
        "Launch, hand-over of access, then ongoing support.",
      ),
      stepIds: [6, 7],
    },
  ];
}

export function getProcessCommitments(lang: Lang): ProcessCommitment[] {
  const t = tr(lang);
  return [
    {
      icon: "check-circle",
      text: t(
        "Vous validez chaque étape avant la suivante.",
        "You approve each step before the next one.",
      ),
    },
    {
      icon: "message",
      text: t(
        "Un point d'avancement chaque semaine sur WhatsApp.",
        "A progress update every week on WhatsApp.",
      ),
    },
    {
      icon: "wrench",
      text: t(
        "30 jours de corrections gratuites après la mise en ligne.",
        "30 days of free fixes after launch.",
      ),
    },
    {
      icon: "shield",
      text: t(
        "À la livraison, tout vous est remis : accès, code, nom de domaine.",
        "On delivery, everything is handed over to you: access, code, domain name.",
      ),
    },
  ];
}

/** Version résumée en 4 étapes pour la page principale. */
export function getProcessSummary(lang: Lang) {
  const t = tr(lang);
  return [
    {
      title: t("Échange", "Talk"),
      text: t(
        "30 minutes pour comprendre votre activité, vos objectifs et votre budget.",
        "30 minutes to understand your business, your goals and your budget.",
      ),
    },
    {
      title: t("Proposition", "Proposal"),
      text: t("Un devis clair et un planning, sous 48 h.", "A clear quote and a schedule, within 48 h."),
    },
    {
      title: t("Réalisation", "Build"),
      text: t(
        "Vous validez chaque étape, avec un point chaque semaine sur WhatsApp.",
        "You approve every step, with a weekly update on WhatsApp.",
      ),
    },
    {
      title: t("Suivi", "Support"),
      text: t(
        "30 jours de corrections offertes, et je reste joignable ensuite.",
        "30 days of free fixes, and I stay reachable afterwards.",
      ),
    },
  ];
}
