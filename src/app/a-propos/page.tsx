import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { processSteps } from "@/data/process";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "À propos – Moussa Kathieuness Corréa, fondateur de MC Dev",
  description:
    "Développeur web et mobile, spécialiste IA et automatisation à Dakar. Mon principe : partir de votre problème concret, pas de la technologie.",
};

type TimelineItem = {
  period: string;
  role: string;
  company: string;
  text: string;
  /** Poste actuel, mis en avant. */
  current?: boolean;
};

const timeline: TimelineItem[] = [
  {
    period: "Aujourd'hui",
    role: "Développeur freelance",
    company: "ATAABA",
    current: true,
    text: "Conception d'applications métiers sur mesure pour des entreprises : analyse des besoins, développement front-end et back-end, automatisation, intelligence artificielle et tableaux de bord.",
  },
  {
    period: "2025 · 3 mois",
    role: "Stage développeur full-stack",
    company: "Kanate",
    text: "Participation au développement d'une plateforme éducative avec React et Django : intégration front-end et back-end, conception d'API et de la base de données.",
  },
  {
    period: "Stage en ligne · 2 mois",
    role: "Stage développeur full-stack",
    company: "ATAABA",
    text: "Développement d'un logiciel comptable avec automatisation et IA : authentification sécurisée, tableaux de bord et graphiques.",
  },
];

const trainings = [
  {
    title: "Certification en Analyse de Performance Digitale",
    school: "ISEPAT de Diamniadio",
    period: "2024 – 2025",
  },
  {
    title: "Attestation en Intelligence Artificielle",
    school: "Sonatel Academy",
    period: "",
  },
];

type SkillGroup = {
  icon: IconName;
  title: string;
  skills: string[];
  /** Service correspondant sur la page Services. */
  href?: string;
};

const skillGroups: SkillGroup[] = [
  {
    icon: "monitor",
    title: "Web",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "Django REST Framework"],
    href: "/services#web",
  },
  {
    icon: "smartphone",
    title: "Mobile",
    skills: ["Applications installables (PWA)", "Paiement Wave et Orange Money"],
    href: "/services#mobile",
  },
  {
    icon: "bot",
    title: "IA et automatisation",
    skills: ["Agents IA", "Chatbots WhatsApp", "n8n"],
    href: "/services#ia",
  },
  {
    icon: "wrench",
    title: "Outils",
    skills: ["Python", "PostgreSQL", "Git", "Vercel"],
  },
];

const technologyCount = skillGroups
  .flatMap((group) => group.skills)
  .filter((skill) => !skill.startsWith("Paiement")).length;

const keyFigures = [
  { value: 10, prefix: "+", label: "projets réalisés" },
  { value: 3, suffix: " ans", label: "d'expérience" },
  { value: technologyCount, label: "technologies maîtrisées" },
];

const values: { icon: IconName; title: string; text: string; practice: string }[] = [
  {
    icon: "eye",
    title: "Clarté",
    text: "Un devis lisible, des étapes connues d'avance.",
    practice: `Devis détaillé et gratuit sous 48 h, puis ${processSteps.length} étapes que vous validez une à une.`,
  },
  {
    icon: "check-circle",
    title: "Fiabilité",
    text: "Je livre ce que je promets, et je reste joignable.",
    practice:
      "Un point d'avancement chaque semaine sur WhatsApp, et 30 jours de corrections gratuites après la mise en ligne.",
  },
  {
    icon: "shield",
    title: "Transparence",
    text: "Votre site et vos données vous appartiennent.",
    practice: "À la livraison, tout vous est remis : accès, code et nom de domaine.",
  },
];

/* ------------------------------------------------------------------ */

function HeroPhoto() {
  return (
    <div className="relative order-1 mx-auto w-full max-w-[15rem] sm:max-w-xs md:order-2 md:max-w-sm">
      <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2rem] bg-white/10 ring-1 ring-white/25" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100 shadow-card-photo ring-4 ring-white/25">
        <Image
          src="/profile.png"
          alt="Moussa Kathieuness Corréa"
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 768px) 320px, 384px"
        />
      </div>
      <p className="absolute -left-3 bottom-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 shadow-lift">
        <Icon name="map-pin" className="h-4 w-4 text-cta" />
        Dakar, Sénégal
      </p>
      <p className="absolute -right-3 top-6 rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-900 shadow-lift">
        Web · Mobile · IA
      </p>
    </div>
  );
}

function AboutHero() {
  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl motion-safe:animate-glow" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" aria-hidden />

      <div className="container-page relative grid items-center gap-12 pb-24 pt-12 sm:pb-28 sm:pt-20 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-16">
        <div className="order-2 space-y-6 text-center md:order-1 md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20">
            <Icon name="user" className="h-4 w-4 text-gold" />
            À propos
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Moussa Kathieuness Corréa
          </h1>
          <p className="text-lg font-semibold text-gold sm:text-xl">
            Développeur web et mobile, spécialiste IA et automatisation à Dakar.
          </p>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-blue-100 md:mx-0">
            Mon principe : partir de votre problème concret, pas de la technologie.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/contact" className="btn-primary">
              {CTA.discuss}
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.home)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <Icon name="message" className="h-5 w-5" />
              {CTA.whatsapp}
            </a>
          </div>
        </div>
        <HeroPhoto />
      </div>
    </section>
  );
}

/** Bande de chiffres qui chevauche le bas du hero. */
function KeyFigures() {
  return (
    <section aria-label="Chiffres clés" className="relative z-10 -mt-14">
      <div className="container-page">
        <dl className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-white shadow-soft ring-1 ring-slate-200">
          {keyFigures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse items-center justify-end px-2 py-5 text-center sm:py-7">
              <dt className="mt-1 text-xs text-slate-600 sm:text-base">{figure.label}</dt>
              <dd className="font-display text-2xl font-extrabold text-accent sm:text-4xl">
                <CountUp end={figure.value} prefix={figure.prefix} suffix={figure.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="mx-auto max-w-3xl space-y-8">
          <Reveal className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-cta-dark">Mon histoire</p>
            <h2 className="section-title">
              Mettre la technologie au service des entreprises d&apos;ici.
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate-700">
            <p className="font-medium text-slate-900 sm:text-xl">
              Je m&apos;appelle Moussa, je suis technicien supérieur en analyse de performance
              digitale et je vis à Dakar. Passionné par le code, l&apos;intelligence artificielle
              et les données, je n&apos;ai qu&apos;une idée : mettre la technologie au service des
              entreprises d&apos;ici.
            </p>
            <p>
              Aujourd&apos;hui, je conçois des sites, des applications mobiles, des automatisations
              et des outils d&apos;intelligence artificielle pour les PME, les commerçants et les
              entrepreneurs.
            </p>
            <p className="rounded-r-2xl border-l-4 border-gold bg-white p-5 shadow-soft">
              Je travaille avec un petit nombre de clients à la fois. C&apos;est ce qui me permet
              de livrer dans les délais et de rester disponible après la mise en ligne.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="section border-y border-slate-200 bg-white">
      <div className="container-page space-y-10">
        <Reveal className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-cta-dark">Mes valeurs</p>
          <h2 className="section-title">Ma façon de travailler</h2>
          <p className="section-lead mx-auto">
            Trois engagements, et ce qu&apos;ils veulent dire concrètement pour vous.
          </p>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {values.map((value, i) => (
            <li key={value.title}>
              <Reveal delay={i * 100} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-background p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/25 text-accent">
                    <Icon name={value.icon} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">{value.title}</h3>
                  <p className="font-medium leading-relaxed text-slate-700">{value.text}</p>
                  <div className="mt-auto border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                      En pratique
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{value.practice}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <div className="card card-hover flex h-full flex-col gap-4 p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
        <Icon name={group.icon} />
      </span>
      <h3 className="font-display text-lg font-bold text-slate-900">{group.title}</h3>
      <ul className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill} className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-700">
            {skill}
          </li>
        ))}
      </ul>
      {group.href && (
        <Link
          href={group.href}
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent transition-all hover:gap-2"
        >
          Voir le service
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function Skills() {
  return (
    <section className="section">
      <div className="container-page space-y-10">
        <Reveal className="space-y-3">
          <h2 className="section-title">Compétences</h2>
          <p className="section-lead">
            Les {technologyCount} technologies que j&apos;utilise au quotidien pour vos projets.
          </p>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <li key={group.title}>
              <Reveal delay={i * 80} className="h-full">
                <SkillCard group={group} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TimelineCard({ item }: { item: TimelineItem }) {
  const tone = item.current
    ? "border-accent/25 bg-accent/5"
    : "border-slate-200 bg-background";
  return (
    <article className={`flex h-full flex-col gap-3 rounded-2xl border p-6 ${tone}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta-dark">
          <Icon name="clock" className="h-4 w-4" />
          {item.period}
        </p>
        {item.current && (
          <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            En cours
          </span>
        )}
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900">{item.role}</h3>
        <p className="font-semibold text-accent">{item.company}</p>
      </div>
      <p className="leading-relaxed text-slate-600">{item.text}</p>
    </article>
  );
}

function Journey() {
  return (
    <section className="section border-y border-slate-200 bg-white">
      <div className="container-page space-y-12">
        <Reveal>
          <h2 className="section-title">Parcours et formations</h2>
        </Reveal>

        <ol className="grid gap-6 lg:grid-cols-3">
          {timeline.map((item, i) => (
            <li key={`${item.period}-${item.company}`}>
              <Reveal delay={i * 100} className="h-full">
                <TimelineCard item={item} />
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="space-y-5">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
            <Icon name="graduation" className="h-6 w-6 text-accent" />
            Formations
          </h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {trainings.map((training) => (
              <li key={training.title}>
                <Reveal className="h-full">
                  <div className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-background p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon name="graduation" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{training.title}</p>
                      <p className="text-sm text-slate-500">
                        {training.school}
                        {training.period && ` · ${training.period}`}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function AProposPage() {
  return (
    <>
      <AboutHero />
      <KeyFigures />
      <Story />
      <Values />
      <Skills />
      <Journey />

      <CtaBanner
        title="Parlons de votre projet"
        text="Je vous réponds sous 24 h avec une proposition claire, sans engagement."
      >
        <Link href="/contact" className="btn-primary">
          {CTA.discuss}
        </Link>
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-light"
        >
          {CTA.whatsapp}
        </a>
      </CtaBanner>
    </>
  );
}
