/**
 * Contenu du portfolio (parcours, compétences, chiffres, valeurs), en
 * français et en anglais. Utilisé par l'accueil, la page À propos et le footer.
 */

import type { IconName } from "@/components/ui/Icon";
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
  number: string;
  icon: IconName;
  title: string;
  text: string;
  skills: string[];
};

export type Formation = { title: string; school: string; period?: string };

export type Figure = { value: number; prefix?: string; suffix?: string; label: string };

export type Value = { icon: IconName; title: string; text: string; detail: string };

export function getProfile(lang: Lang) {
  const t = tr(lang);

  /** Les trois métiers, affichés tour à tour dans le haut de l'accueil. */
  const roles = ["Full Stack", "Mobile", t("IA & Automatisation", "AI & Automation")];

  /** Technologies du bandeau qui défile. */
  const stack = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Python",
    "Django",
    "Flutter",
    "Dart",
    "PostgreSQL",
    "n8n",
    t("Agents IA", "AI agents"),
    "API REST",
    "Git",
    "Vercel",
  ];

  const timeline: TimelineItem[] = [
    {
      period: t("Aujourd'hui", "Today"),
      role: t("Développeur full stack & mobile", "Full stack & mobile developer"),
      company: "Tounka Express",
      current: true,
      text: t(
        "Développement d'applications web et mobiles, intégration d'API et conception de solutions d'automatisation.",
        "Web and mobile application development, API integration and automation solutions.",
      ),
    },
    {
      period: t("2025 · Stage de 3 mois", "2025 · 3-month internship"),
      role: t("Développeur full stack", "Full stack developer"),
      company: "Kanate",
      text: t(
        "Participation au développement d'une plateforme éducative avec React et Django, intégration front-end, back-end et base de données.",
        "Contributed to an educational platform with React and Django, including front-end, back-end and database integration.",
      ),
    },
    {
      period: t("Stage en ligne · 2 mois", "Remote internship · 2 months"),
      role: t("Développeur full stack", "Full stack developer"),
      company: "ATAABA",
      text: t(
        "Réalisation d'un logiciel comptable professionnel intégrant des fonctionnalités d'automatisation et d'intelligence artificielle.",
        "Built professional accounting software with automation and artificial intelligence features.",
      ),
    },
    {
      role: t("Développeur frontend", "Frontend developer"),
      company: "La Poste Sénégal",
      text: t(
        "Conception d'une plateforme numérique de contrôle interne pour moderniser les outils de la Direction de l'Inspection et de l'Audit.",
        "Designed a digital internal audit platform to modernize the tools of the Inspection and Audit Directorate.",
      ),
    },
  ];

  const expertise: Expertise[] = [
    {
      number: "01",
      icon: "monitor",
      title: t("Développement Web & Full Stack", "Web & Full Stack Development"),
      text: t(
        "Applications web modernes, plateformes métiers et solutions digitales conçues sur mesure.",
        "Modern web applications, business platforms and tailored digital solutions.",
      ),
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Python", "Django"],
    },
    {
      number: "02",
      icon: "smartphone",
      title: t("Développement Mobile", "Mobile Development"),
      text: t(
        "Expériences mobiles utiles, connectées à vos services backend et pensées pour vos utilisateurs.",
        "Useful mobile experiences connected to your backend services and designed around your users.",
      ),
      skills: ["Flutter", "Dart", "PWA", "API REST", "Wave", "Orange Money"],
    },
    {
      number: "03",
      icon: "bot",
      title: t("IA & Automatisation", "AI & Automation"),
      text: t(
        "Agents intelligents et automatisations qui simplifient les opérations et font gagner du temps.",
        "Intelligent agents and automations that simplify operations and save valuable time.",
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
      icon: "eye",
      title: t("Clarté", "Clarity"),
      text: t("Des objectifs définis et un périmètre compris dès le départ.", "Clear objectives and a well-defined scope from the start."),
      detail: t("Objectifs, devis détaillé et étapes compréhensibles.", "Objectives, a detailed quote and understandable milestones."),
    },
    {
      icon: "check-circle",
      title: t("Fiabilité", "Reliability"),
      text: t("Des solutions bien construites, testées et pensées pour durer.", "Well-built, tested solutions designed to last."),
      detail: t("Suivi régulier et attention constante à la qualité.", "Regular updates and constant attention to quality."),
    },
    {
      icon: "shield",
      title: t("Transparence", "Transparency"),
      text: t("Une communication honnête à chaque décision importante.", "Honest communication at every important decision."),
      detail: t("Vous gardez la maîtrise de vos accès et de vos livrables.", "You retain control of your access and deliverables."),
    },
  ];

  return { roles, stack, timeline, expertise, formations, figures, values };
}

export type Profile = ReturnType<typeof getProfile>;
