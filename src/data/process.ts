import type { IconName } from "@/components/ui/Icon";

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

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Échange découverte",
    icon: "message",
    what: "Un appel ou une rencontre de 30 minutes sur votre activité, vos objectifs et votre budget.",
    clientProvides: "Vos besoins, vos exemples, vos contraintes",
    iDeliver: "Un résumé écrit de votre besoin",
    duration: "1 à 2 jours",
  },
  {
    id: 2,
    title: "Proposition et devis",
    icon: "file-text",
    what: "Le choix de la solution, du prix et du planning.",
    clientProvides: "Votre validation",
    iDeliver: "Un devis détaillé, le planning et les conditions",
    duration: "48 h",
  },
  {
    id: 3,
    title: "Lancement",
    icon: "briefcase",
    what: "Signature, acompte et collecte du contenu.",
    clientProvides: "L'acompte de 50 %, vos textes, logo, photos et accès",
    iDeliver: "Un cahier des charges court, une maquette ou un plan",
    duration: "2 à 5 jours",
  },
  {
    id: 4,
    title: "Conception",
    icon: "eye",
    what: "Validation du design du site ou du scénario de l'assistant.",
    clientProvides: "Vos retours (2 tours compris)",
    iDeliver: "La maquette validée",
    duration: "3 à 7 jours",
  },
  {
    id: 5,
    title: "Développement",
    icon: "code",
    what: "La construction, avec un point d'avancement chaque semaine.",
    clientProvides: "Des réponses rapides à mes questions",
    iDeliver: "Une version de test accessible en ligne",
    duration: "1 à 3 semaines",
  },
  {
    id: 6,
    title: "Tests et mise en ligne",
    icon: "monitor",
    what: "Tests sur téléphone et ordinateur, corrections, publication.",
    clientProvides: "La validation finale et le solde de 50 %",
    iDeliver:
      "Le site ou l'outil en ligne, les accès, le nom de domaine à votre nom et un petit guide",
    duration: "2 à 5 jours",
  },
  {
    id: 7,
    title: "Suivi",
    icon: "wrench",
    what: "Formation, garantie, et maintenance si vous la choisissez.",
    clientProvides: "Vos retours d'usage",
    iDeliver: "30 jours de corrections offertes, puis un suivi mensuel au choix",
    duration: "En continu",
  },
];

/** Les 7 étapes regroupées en 3 temps, pour la page Processus. */
export const processPhases: ProcessPhase[] = [
  {
    id: "cadrer",
    title: "Cadrer",
    intro: "On définit ensemble le besoin, le prix et le planning.",
    stepIds: [1, 2, 3],
  },
  {
    id: "construire",
    title: "Construire",
    intro: "Je conçois puis je développe ; vous validez à chaque étape.",
    stepIds: [4, 5],
  },
  {
    id: "livrer",
    title: "Livrer et suivre",
    intro: "Mise en ligne, remise des accès, puis accompagnement.",
    stepIds: [6, 7],
  },
];

export const processCommitments: ProcessCommitment[] = [
  { icon: "check-circle", text: "Vous validez chaque étape avant la suivante." },
  { icon: "message", text: "Un point d'avancement chaque semaine sur WhatsApp." },
  { icon: "wrench", text: "30 jours de corrections gratuites après la mise en ligne." },
  { icon: "shield", text: "À la livraison, tout vous est remis : accès, code, nom de domaine." },
];

/** Version résumée en 4 étapes pour la page principale. */
export const processSummary = [
  {
    title: "Échange",
    text: "30 minutes pour comprendre votre activité, vos objectifs et votre budget.",
  },
  {
    title: "Proposition",
    text: "Un devis clair et un planning, sous 48 h.",
  },
  {
    title: "Réalisation",
    text: "Vous validez chaque étape, avec un point chaque semaine sur WhatsApp.",
  },
  {
    title: "Suivi",
    text: "30 jours de corrections offertes, et je reste joignable ensuite.",
  },
];
