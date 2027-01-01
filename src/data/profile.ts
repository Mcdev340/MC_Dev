/**
 * Contenu du portfolio (parcours, compétences, chiffres, valeurs), en
 * français et en anglais. Utilisé par l'accueil, la page À propos et le footer.
 */

import type { IconName } from "@/components/ui/Icon";
import type { ToolLogoName } from "@/components/ui/ToolLogo";
import { tr, type Lang } from "@/lib/i18n";

export type TimelineItem = {
  /** Période affichée en sur-titre ; absente si elle n'est pas connue. */
  period?: string;
  role: string;
  company: string;
  text: string;
  current?: boolean;
};

export type Expertise = {
  /** Choisit aussi la démo animée de la carte (voir ExpertiseCards). */
  id: "web" | "mobile" | "ai";
  title: string;
  /** Ce que le client y gagne, en une phrase. */
  promise: string;
  text: string;
  skills: string[];
};

export type Step = { title: string; text: string };

export type Formation = { title: string; school: string; period?: string };

export type Figure = { value: number; prefix?: string; suffix?: string; label: string };

export type Value = { title: string; text: string; detail: string };

/** Une technologie, avec son logo ou, si elle n'en a pas, une icône du site. */
export type Tool = { name: string } & ({ logo: ToolLogoName } | { icon: IconName });

export type ToolGroup = { title: string; text: string; tools: Tool[] };

export function getProfile(lang: Lang) {
  const t = tr(lang);

  /** Les trois métiers (étiquettes de la scène 3D, sur grand écran). */
  const trades = ["Web", "Mobile", t("IA", "AI")];

  /** Technologies, rangées par rôle (page Compétences). */
  const toolGroups: ToolGroup[] = [
    {
      title: t("Interface", "Interface"),
      text: t("Ce que vos clients voient et touchent.", "What your customers see and touch."),
      tools: [
        { name: "React", logo: "react" },
        { name: "Next.js", logo: "nextjs" },
        { name: "TypeScript", logo: "typescript" },
        { name: "Tailwind CSS", logo: "tailwind" },
      ],
    },
    {
      title: t("Serveur et données", "Server and data"),
      text: t("Ce qui calcule, enregistre et relie.", "What computes, stores and connects."),
      tools: [
        { name: "Python", logo: "python" },
        { name: "Django", logo: "django" },
        { name: "PostgreSQL", logo: "postgresql" },
        { name: "API REST", icon: "code" },
      ],
    },
    {
      title: t("Mobile", "Mobile"),
      text: t("Votre service sur le téléphone.", "Your service on the phone."),
      tools: [
        { name: "Flutter", logo: "flutter" },
        { name: "Dart", logo: "dart" },
      ],
    },
    {
      title: t("IA et automatisation", "AI and automation"),
      text: t("Les tâches répétitives, faites sans vous.", "Repetitive tasks, done without you."),
      tools: [
        { name: t("Agents IA", "AI agents"), icon: "bot" },
        { name: "n8n", logo: "n8n" },
      ],
    },
    {
      title: t("Mise en ligne", "Going live"),
      text: t("Chaque version suivie, puis publiée.", "Every version tracked, then published."),
      tools: [
        { name: "Git", logo: "git" },
        { name: "Vercel", logo: "vercel" },
      ],
    },
  ];

  /** Les mêmes, à la suite, pour le bandeau qui défile sur l'accueil. */
  const stack = toolGroups.flatMap((group) => group.tools.map((tool) => tool.name));

  const timeline: TimelineItem[] = [
    {
      period: t("Aujourd'hui", "Today"),
      role: t("Développeur full stack & mobile", "Full stack & mobile developer"),
      company: "Tounka Express",
      current: true,
      text: t(
        "Je développe les applications web et mobiles, j'intègre les API et je conçois les solutions d'automatisation.",
        "I build the web and mobile applications, integrate the APIs and design the automation solutions.",
      ),
    },
    {
      period: t("2025 · Stage de 3 mois", "2025 · 3-month internship"),
      role: t("Développeur full stack", "Full stack developer"),
      company: "Kanate",
      text: t(
        "Une plateforme éducative en React et Django, sur laquelle j'ai relié le front-end, le back-end et la base de données.",
        "An educational platform in React and Django, where I connected the front end, the back end and the database.",
      ),
    },
    {
      period: t("Stage en ligne · 2 mois", "Remote internship · 2 months"),
      role: t("Développeur full stack", "Full stack developer"),
      company: "ATAABA",
      text: t(
        "Un logiciel comptable professionnel, doté de fonctions d'automatisation et d'intelligence artificielle.",
        "Professional accounting software with built-in automation and artificial intelligence features.",
      ),
    },
    {
      role: t("Développeur frontend", "Frontend developer"),
      company: "La Poste Sénégal",
      text: t(
        "Une plateforme de contrôle interne, pour moderniser les outils de la Direction de l'Inspection et de l'Audit.",
        "An internal control platform to modernize the tools of the Inspection and Audit Directorate.",
      ),
    },
  ];

  const expertise: Expertise[] = [
    {
      id: "web",
      title: t("Web full stack", "Full stack web"),
      promise: t("Du premier écran à la base de données.", "From the first screen to the database."),
      text: t(
        "Sites, plateformes métiers et API conçus sur mesure, rapides à charger et simples à faire évoluer.",
        "Tailored websites, business platforms and APIs, quick to load and easy to grow.",
      ),
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Python", "Django"],
    },
    {
      id: "mobile",
      title: t("Applications mobiles", "Mobile apps"),
      promise: t("Votre service, dans la poche de vos clients.", "Your service, in your customers' pocket."),
      text: t(
        "Des applications Flutter et des PWA reliées à votre back-end, avec paiement Wave et Orange Money.",
        "Flutter apps and PWAs connected to your back end, with Wave and Orange Money payments.",
      ),
      skills: ["Flutter", "Dart", "PWA", "API REST", "Wave", "Orange Money"],
    },
    {
      id: "ai",
      title: t("IA & automatisation", "AI & automation"),
      promise: t("Vos tâches répétitives, en pilote automatique.", "Your repetitive tasks, on autopilot."),
      text: t(
        "Des agents, des chatbots et des scénarios n8n qui répondent, trient et transmettent à votre place.",
        "Agents, chatbots and n8n workflows that reply, sort and forward on your behalf.",
      ),
      skills: [t("Agents IA", "AI agents"), "Chatbots", "n8n", t("API IA générative", "Generative AI APIs")],
    },
  ];

  const formations: Formation[] = [
    {
      title: t("Analyse de Performance Digitale", "Digital Performance Analysis"),
      school: "ISEPAT de Diamniadio",
      period: "2024 – 2025",
    },
    {
      title: t("Intelligence Artificielle", "Artificial Intelligence"),
      school: "Sonatel Academy",
    },
  ];

  const figures: Figure[] = [
    { value: 10, prefix: "+", label: t("projets réalisés", "projects delivered") },
    { value: 3, suffix: t(" ans", " years"), label: t("d'expérience", "of experience") },
    { value: 14, label: t("technologies maîtrisées", "technologies mastered") },
  ];

  const values: Value[] = [
    {
      title: t("Clarté", "Clarity"),
      text: t("Un objectif et un périmètre fixés avant la première ligne de code.", "An objective and a scope set before the first line of code."),
      detail: t("Des étapes compréhensibles, sans jargon.", "Understandable milestones, without jargon."),
    },
    {
      title: t("Fiabilité", "Reliability"),
      text: t("Des solutions bien construites, testées et pensées pour durer.", "Well-built, tested solutions designed to last."),
      detail: t("Suivi régulier et attention constante à la qualité.", "Regular updates and constant attention to quality."),
    },
    {
      title: t("Transparence", "Transparency"),
      text: t("Une réponse honnête à chaque décision importante.", "An honest answer at every important decision."),
      detail: t("Vous gardez la maîtrise de vos accès et de vos livrables.", "You retain control of your access and deliverables."),
    },
  ];

  /** La méthode, dans l'ordre où elle se déroule vraiment. */
  const method: Step[] = [
    {
      title: t("Comprendre", "Understand"),
      text: t(
        "Quel problème cherche-t-on à résoudre, et pour qui ? Tout part de là.",
        "What problem are we solving, and for whom? Everything starts there.",
      ),
    },
    {
      title: t("Concevoir", "Design"),
      text: t(
        "Le parcours, les écrans et la technologie adaptée au besoin.",
        "The user journey, the screens and the technology that fits the need.",
      ),
    },
    {
      title: t("Développer", "Build"),
      text: t(
        "L'interface, l'API et la base de données, construites et testées ensemble.",
        "The interface, the API and the database, built and tested together.",
      ),
    },
    {
      title: t("Mettre en ligne", "Launch"),
      text: t(
        "La mise en production, puis les évolutions quand le besoin grandit.",
        "Going live, then improving as the need grows.",
      ),
    },
  ];

  return { trades, toolGroups, stack, timeline, expertise, formations, figures, values, method };
}

export type Profile = ReturnType<typeof getProfile>;
